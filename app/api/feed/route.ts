import { NextResponse } from "next/server";

export const revalidate = 900;

type FeedSource = {
  name: string;
  url: string;
  category: "AI" | "Cybersecurity" | "Technology";
  kind: "official" | "publisher";
  format?: "rss" | "kev";
};

type Story = {
  id: string;
  title: string;
  link: string;
  description: string;
  publishedAt: string | null;
  source: string;
  category: FeedSource["category"];
  sourceType: FeedSource["kind"];
};

const SOURCES: FeedSource[] = [
  { name: "The Hacker News", url: "https://feeds.feedburner.com/TheHackersNews", category: "Cybersecurity", kind: "publisher" },
  { name: "BleepingComputer", url: "https://www.bleepingcomputer.com/feed/", category: "Cybersecurity", kind: "publisher" },
  { name: "CISA Advisories", url: "https://www.cisa.gov/cybersecurity-advisories/all.xml", category: "Cybersecurity", kind: "official" },
  { name: "CISA Known Exploited Vulnerabilities", url: "https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json", category: "Cybersecurity", kind: "official", format: "kev" },
  { name: "Krebs on Security", url: "https://krebsonsecurity.com/feed/", category: "Cybersecurity", kind: "publisher" },
  { name: "TechCrunch AI", url: "https://techcrunch.com/category/artificial-intelligence/feed/", category: "AI", kind: "publisher" },
  { name: "Google AI Blog", url: "https://blog.research.google/feeds/posts/default?alt=rss", category: "AI", kind: "official" },
  { name: "Ars Technica AI", url: "https://arstechnica.com/ai/feed/", category: "AI", kind: "publisher" },
  { name: "Ars Technica", url: "https://feeds.arstechnica.com/arstechnica/index", category: "Technology", kind: "publisher" },
  { name: "The Verge", url: "https://www.theverge.com/rss/index.xml", category: "Technology", kind: "publisher" }
];

function decodeXml(value: string): string {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCodePoint(Number(code)))
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tagValue(block: string, tag: string): string {
  const match = block.match(new RegExp("<" + tag + "(?:\\s[^>]*)?>([\\s\\S]*?)</" + tag + ">", "i"));
  return match ? decodeXml(match[1]) : "";
}

function parseFeed(xml: string, source: FeedSource): Story[] {
  const items = xml.match(/<(item|entry)(?:\s[^>]*)?>[\s\S]*?<\/(?:item|entry)>/gi) ?? [];
  return items.slice(0, 20).map((item, index) => {
    const title = tagValue(item, "title") || "Untitled report";
    const description = tagValue(item, "description") || tagValue(item, "summary") || tagValue(item, "content:encoded") || "";
    const rawLink = tagValue(item, "link");
    const href = item.match(/<link[^>]+href=["']([^"']+)["']/i)?.[1];
    const link = rawLink.startsWith("http") ? rawLink : href || "";
    const date = tagValue(item, "pubDate") || tagValue(item, "published") || tagValue(item, "updated");
    return {
      id: source.name + "-" + index + "-" + link,
      title,
      link,
      description: description.slice(0, 360),
      publishedAt: date ? (Number.isNaN(Date.parse(date)) ? null : new Date(date).toISOString()) : null,
      source: source.name,
      category: source.category,
      sourceType: source.kind
    };
  }).filter((story) => story.title && story.link.startsWith("http"));
}


function parseKev(payload: unknown, source: FeedSource): Story[] {
  if (!payload || typeof payload !== "object" || !("vulnerabilities" in payload)) return [];
  const vulnerabilities = (payload as { vulnerabilities?: Array<Record<string, unknown>> }).vulnerabilities ?? [];
  return vulnerabilities.slice(0, 30).map((item, index) => {
    const cve = String(item.cveID ?? "Unknown CVE");
    const description = String(item.shortDescription ?? "");
    const vendor = String(item.vendorProject ?? "");
    const product = String(item.product ?? "");
    const date = String(item.dateAdded ?? "");
    const dueDate = String(item.dueDate ?? "");
    const ransomware = String(item.knownRansomwareCampaignUse ?? "Unknown");
    return {
      id: "cisa-kev-" + cve,
      title: cve + ": " + (description || "Known exploited vulnerability"),
      link: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
      description: [vendor && product ? vendor + " / " + product : vendor || product, description, dueDate ? "CISA remediation due: " + dueDate : "", "Known ransomware campaign use: " + ransomware].filter(Boolean).join(" · ").slice(0, 360),
      publishedAt: date && !Number.isNaN(Date.parse(date)) ? new Date(date).toISOString() : null,
      source: source.name,
      category: source.category,
      sourceType: source.kind
    };
  });
}

export async function GET() {
  const results = await Promise.all(SOURCES.map(async (source) => {
    try {
      const response = await fetch(source.url, {
        headers: { "User-Agent": "AI-Intelligence-Hub/0.1 (+public news reader)" },
        signal: AbortSignal.timeout(8000),
        next: { revalidate: 900 }
      });
      if (!response.ok) throw new Error("Feed returned HTTP " + response.status);
      if (source.format === "kev") {
        const payload: unknown = await response.json();
        return { source: source.name, ok: true, stories: parseKev(payload, source) };
      }
      const xml = await response.text();
      return { source: source.name, ok: true, stories: parseFeed(xml, source) };
    } catch (error) {
      return {
        source: source.name,
        ok: false,
        error: error instanceof Error ? error.message : "Feed unavailable",
        stories: [] as Story[]
      };
    }
  }));

  const stories = results.flatMap((result) => result.stories)
    .sort((a, b) => (b.publishedAt ? Date.parse(b.publishedAt) : 0) - (a.publishedAt ? Date.parse(a.publishedAt) : 0))
    .slice(0, 60);

  return NextResponse.json({
    generatedAt: new Date().toISOString(),
    stories,
    sources: results.map(({ source, ok, ...rest }) => ({
      name: source,
      status: ok ? "available" : "unavailable",
      ...(ok ? {} : { note: rest.error })
    })),
    notice: "Publisher feeds are leads, not independent verification. Confirm incident claims against official advisories and affected organisations before treating them as established facts."
  }, {
    headers: { "Cache-Control": "public, s-maxage=900, stale-while-revalidate=3600" }
  });
}
