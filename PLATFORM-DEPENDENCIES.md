# Platform dependencies and portability

**Checked:** 3 December 2026 (revision of the 1 December 2026 backup)  
**Site:** `The Grove` (static HTML/CSS/JS)

## Short answer

The course has **no runtime dependency on Genspark**. It does not call a Genspark API, does not use Genspark authentication, does not read a Genspark database, and does not require a Genspark subscription. The files in this ZIP are the whole course. The build was made with Genspark, but the delivered site is plain static files.

## What it needs

| Need | Detail | Can you avoid it? |
| --- | --- | --- |
| A browser | Modern Chrome, Firefox, Safari or Edge. | No — it is a website. |
| JavaScript | Used for the tracker, lesson notes, timer and legend state. | The lessons read without it; progress tracking needs it. |
| A static file server or host | Any static host, or `python3 -m http.server` locally. | No for the tracker; `file://` may block storage. |
| Internet for external links | 21 unique reference links (NN/g, Google, HubSpot, SBA, etc.). | Yes for the course; only opening those links needs the internet. |

## What it does not need

- No backend, server-side code, database, or SQL.
- No API keys, `.env` file, login, account, or OAuth.
- No Genspark API, Genspark hosting, or Genspark authentication.
- No CDN: fonts and images are in `assets/`; CSS and JS are local.
- No build step, bundler, npm, Node, or framework.
- No analytics, tracking pixels, or third-party embeds.
- No paid subscription.

## The one real portability limit: progress storage

Progress is stored in the browser's `localStorage` on the address where you open the course. It is not in a file on disk and not in a database. That means:

- `http://localhost:8000` and `https://your-domain.example` are different origins; progress does not follow you between them automatically.
- A different browser, browser profile, or computer starts empty.
- Private browsing may discard storage when the window closes.
- Clearing site data removes it.

The tracker includes **save my progress to a file** and **load my progress from a file** for this reason. Export the JSON before changing address, browser, or computer; import it after. See the README for the steps and the storage keys.

If you want progress to follow you across devices automatically, that would require adding a backend or a synced account. The course deliberately does not have one; the export/import file is the portable path.

## Other limits

- External links are references. Their content, availability and terms are controlled by their publishers; a link can change or disappear after the verification date.
- Browser storage quotas are small; the course's JSON is tiny, but a browser can still clear storage under pressure.
- The site is designed for a modern browser. Very old browsers may not support CSS features or `localStorage`.
- The Markdown file is a secondary reading backup. The HTML site is the primary experience; interactive notes, timer, tracker and quick-check reveals live in the site.

## Verification performed

- 21 pages; one `h1` each; titles present (static QA, 2026-12-03).
- Zero missing local links, assets, stylesheets, scripts or anchors (static QA, 2026-12-03).
- External links are reading references; 24 sources were checked claim by claim on 2026-12-03 (see `SOURCE-REGISTER.csv`). HTTP status alone is not treated as verification.
- Tracker: 6 phases, 17 pages, gate records, export/import and migration tests are recorded in `CHANGELOG.md` once run; they are not claimed before that.
- Quick-check reveals tested on lessons 00 and 07.
- 390 px mobile check on five representative pages; no horizontal overflow.
