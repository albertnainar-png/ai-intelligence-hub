# AI Intelligence Hub

A mobile-first technology intelligence platform covering artificial intelligence, cybersecurity incidents, data breaches, exploited vulnerabilities, and global technology developments.

## Live MVP

- Live RSS ingestion from public AI and cybersecurity publishers.
- Official CISA cybersecurity advisories and Known Exploited Vulnerabilities (KEV) catalog.
- Category filters, headline search, manual refresh, and a browser-local saved-story list.
- Source attribution, publication dates, feed-health reporting, and original-source links.
- Clear distinction between official sources and publisher reporting.
- Editorial policy, health endpoint, sitemap, and robots directives.
- GitHub Actions workflow for TypeScript checks and production builds.
- Render deployment configuration in `render.yaml`.

## Editorial rules

- Publisher headlines are leads, not proof. Verify major breach claims against affected organisations, regulators, official advisories, or multiple credible independent reports.
- Never present an allegation as confirmed.
- Do not claim an incident is AI-related without reliable evidence.
- Keep original links and publication dates visible.
- Explain what is known, what is not known, and practical mitigation guidance where available.

Read the full [Editorial Policy](/editorial-policy).

## Run locally

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## API

- `GET /api/feed` — fetches configured public feeds and returns normalized stories, source health, and a generated timestamp. Feed results are cached for 15 minutes.
- `GET /api/health` — lightweight service health response.

## Deployment

A Render Blueprint is included in `render.yaml`. It defines a Node web service in Singapore on the free plan, with `/api/health` as its health check. Review the current plan and availability in Render before applying the Blueprint.

## Current limitations

- Feed coverage depends on third-party publishers and their availability; a failed feed is shown as unavailable rather than silently replaced with invented content.
- The current dashboard aggregates and labels sources; it does not independently fact-check every publisher story.
- No AI-generated summaries, push/email alerts, user accounts, or automated social publishing are enabled yet.
- Saved stories are stored only in the current browser on the current device.
- The app needs a successful deployment and live feed test before it can be called production-ready.

## Planned next

1. Expand official sources, including CERT-In and major vendor advisories.
2. Add structured incident records, status labels, and correction/update history.
3. Add AI-assisted briefings with explicit source citations and human review.
4. Add opt-in alerts and controlled social publishing.
