"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

type Story = {
  id: string;
  title: string;
  link: string;
  description: string;
  publishedAt: string | null;
  source: string;
  category: "AI" | "Cybersecurity" | "Technology";
  sourceType: "official" | "publisher";
};

type FeedResponse = {
  generatedAt: string;
  stories: Story[];
  sources: { name: string; status: "available" | "unavailable"; note?: string }[];
  notice: string;
};

const FILTERS = ["All", "AI", "Cybersecurity", "Technology"] as const;

function timeLabel(value: string | null) {
  if (!value) return "Date not supplied";
  const date = new Date(value);
  return new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(date);
}

export default function NewsDashboard() {
  const [data, setData] = useState<FeedResponse | null>(null);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [savedReady, setSavedReady] = useState(false);
  const [showSaved, setShowSaved] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("aih-saved-stories");
      if (saved) setSavedIds(JSON.parse(saved) as string[]);
    } catch { /* Storage may be unavailable; the dashboard remains usable. */ }
    setSavedReady(true);
  }, []);

  useEffect(() => {
    if (!savedReady) return;
    try { window.localStorage.setItem("aih-saved-stories", JSON.stringify(savedIds)); }
    catch { /* Saving is optional; news reading remains available. */ }
  }, [savedIds, savedReady]);

  const toggleSaved = (id: string) => setSavedIds((current) =>
    current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
  );

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/feed", { cache: "no-store" });
      if (!response.ok) throw new Error("News service returned " + response.status);
      setData(await response.json());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load news right now.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const stories = useMemo(() => {
    const all = data?.stories ?? [];
    return all.filter((story) => {
      const matchesCategory = filter === "All" || story.category === filter;
      const haystack = (story.title + " " + story.description + " " + story.source).toLowerCase();
      const matchesSaved = !showSaved || savedIds.includes(story.id);
      return matchesCategory && matchesSaved && haystack.includes(query.toLowerCase());
    });
  }, [data, filter, query, showSaved, savedIds]);

  return (
    <section className="news-section" id="latest">
      <div className="news-heading">
        <div>
          <div className="eyebrow">LIVE SOURCE MONITOR / 002</div>
          <h2>Latest <em>signals.</em></h2>
          <p className="news-subtitle">Headlines collected from public publisher and advisory feeds. Open the original source before drawing conclusions.</p>
        </div>
        <button className="refresh-button" onClick={() => void load()} disabled={loading}>
          {loading ? "Checking…" : "↻ Refresh feeds"}
        </button>
      </div>

      <div className="news-controls">
        <div className="filters" role="group" aria-label="Filter news category">
          {FILTERS.map((item) => (
            <button key={item} className={filter === item ? "filter active" : "filter"} onClick={() => setFilter(item)}>{item}</button>
          ))}
        </div>
        <button className={showSaved ? "filter active" : "filter"} onClick={() => setShowSaved((value) => !value)}>Saved ({savedIds.length})</button>
        <input className="search-input" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search headlines…" aria-label="Search headlines" />
      </div>

      {error && <div className="status-message error">{error} <button onClick={() => void load()}>Try again</button></div>}
      {loading && !data && <div className="empty-state">Connecting to public intelligence sources…</div>}
      {!loading && !error && stories.length === 0 && <div className="empty-state">No matching stories returned. Try another category or refresh the feeds.</div>}

      <div className="story-grid">
        {stories.map((story) => (
          <article className="story-card" key={story.id}>
            <div className="story-meta"><span className="story-category">{story.category}</span><span className={story.sourceType === "official" ? "source-label official" : "source-label"}>{story.sourceType === "official" ? "Official source" : "Publisher report"}</span><span>{timeLabel(story.publishedAt)}</span></div>
            <button className="save-story" onClick={() => toggleSaved(story.id)} aria-label={savedIds.includes(story.id) ? "Remove saved story" : "Save story"}>{savedIds.includes(story.id) ? "★ Saved" : "☆ Save"}</button>
            <h3><a href={story.link} target="_blank" rel="noopener noreferrer">{story.title}</a></h3>
            {story.description && <p>{story.description}</p>}
            <div className="story-footer"><span>{story.source}</span><a href={story.link} target="_blank" rel="noopener noreferrer">Original report ↗</a></div>
          </article>
        ))}
      </div>

      {data && <div className="feed-foot">
        <p>{stories.length} of {data.stories.length} collected headlines · Updated {timeLabel(data.generatedAt)}</p>
        <details>
          <summary>Feed health ({data.sources.filter((source) => source.status === "available").length}/{data.sources.length} available)</summary>
          <ul>{data.sources.map((source) => <li key={source.name}><span className={source.status === "available" ? "health-dot good" : "health-dot bad"} />{source.name}: {source.status}{source.note ? " — " + source.note : ""}</li>)}</ul>
        </details>
        <p className="editorial-notice">{data.notice}</p>
      </div>}
    </section>
  );
}
