# The Grove — portable revision

**Course:** The Grove — Customer Intelligence, Growth, AI & Ownership
**Level 1:** Customer & Content Intelligence
**Base backup:** 1 December 2026 (unchanged)
**Revision:** 3 December 2026

A learning path and portfolio that starts with customer clarity and grows toward business ownership. Level 1 is the full course in this backup; Levels 2–4 are the later parts of the same grove.

This is a static website. It does not need Genspark, a login, a subscription, a database, an API key, or a build step. It runs from a folder with a browser and a simple static file server.

## What this revision changes

The revision keeps the same visual identity, the 17 pages 00–16, the six phases, the evidence legend, the timers, the lesson notes, the one cumulative audit and offline portability. It rewrites the instructional spine:

- **Module 01** splits inside the same page into 01A models and roles, 01B economics, 01C problems and research questions, 01D qualification, discovery and scope.
- **Module 02** is renamed *Reading a business before testing*. The old shop score, shop-fit colours and price anchors are removed, not disclaimed. Six checks replace them: evidence, access, urgency, authority, budget, feasibility.
- **Module 03** adds a sampling plan, an 8-row coding exercise with a worked key, duplicate and counterexample handling, and interview practice with a feedback rubric.
- **Module 04** adds denominators, missingness, alternative explanations and commercial significance, and replaces the causal sales exercise with observations, hypotheses and checks.
- **Assessment** is now six gates with four statuses and a 0/1/2 rubric per criterion. Pass = at least 8/10, no zero, and evidence integrity at 2. Detailed rubrics are in modules 01–04 and on the practice page.
- **Templates** are seven blank CSVs with a field dictionary, plus a data dictionary for the synthetic sales files and a fully specified practice scenario.
- **Sources** are checked claim by claim. `REVISION/SOURCE-REGISTER.csv` holds the exact claim, publisher, date shown, section, limits and status. Unverifiable claims are marked or cut.

Modules 05–16, the dashboard, tracker and Markdown sync are revised in the same release; see `REVISION/CHANGELOG.md` for the file-by-file record and `REVISION/UNRESOLVED-ISSUES.md` for what is still open.

## What is in this backup

```
README.md                     this file
CURRICULUM.md                 the full lesson text in Markdown, generated from the HTML
REFERENCES.md                 every external resource link, grouped by page
PLATFORM-DEPENDENCIES.md      what it does and does not need to run
CHANGELOG.md                  file-by-file change log for this revision
SOURCE-REGISTER.csv           claim-level source verification
SOURCE-VERIFICATION.md        the reading version of the register
ASSIGNMENT-AUDIT.md           six phases checked against prerequisites, examples and rubrics
UNRESOLVED-ISSUES.md          what is still open, and why
The Grove/                    the complete site
  index.html                  dashboard
  lessons.html                six phases, 17 lessons, Levels 2–4 roadmap
  module-00.html … module-16.html
  homework.html               one audit, six pieces, six gates
  tracker.html                progress, hours, gates, private pilot log
  css/                        site styles and local fonts
  js/                         course data, notes, timer, tracker
  assets/                     local images and WOFF2 fonts
  data/                       synthetic sales files and their dictionary
  templates/                  seven CSV templates and the field dictionary
  tests/                      browser test page for progress migration
tools/                        build and QA scripts (not needed to use the course)
REVISION/                     implementation brief, plan, source register, change log
```

## Run it locally

1. Unzip the backup.
2. Open a terminal in the `The Grove` folder.
3. Start a static server:

   ```bash
   python3 -m http.server 8000
   ```

4. Open <http://localhost:8000/>.

Python 3 is only used as a local file server. Any static server works — `npx serve`, VS Code Live Server, or a web host. There is no install, no build command, and no package manager.

Do not open `index.html` by double-clicking it if you want the tracker to save. Some browsers restrict browser storage on `file://` pages. Use a local server, or host it, for reliable progress saving.

## Host it independently

Upload the **`The Grove`** folder to any static host — Netlify Drop, Cloudflare Pages, GitHub Pages, Amazon S3, or ordinary web hosting. There is no build step; the publish directory is the folder itself, and `index.html` is the entry page. All fonts and images are inside the folder, so it works without a CDN.

If you move the site to a new address, export your progress first (below). Browser storage belongs to the address it was saved on.

## Progress tracking — export, migrate, restore

The tracker stores progress in the browser's `localStorage`, not in a database. It has a built-in backup:

1. Open `tracker.html`.
2. Click **save my progress to a file**. The browser downloads `grove-progress.json`.
3. Keep that JSON with this backup.
4. On the new site or browser, open `tracker.html`, click **load my progress from a file**, and choose the JSON.

This build uses a new state key (`aeo-grove-v3`). If the browser already holds progress from the previous build, the tracker does not migrate silently: it shows a **Save your old progress first** panel with an export button, and enables **Upgrade my progress** only after that export has run. The migration keeps page ticks, notes, time records, weekly hours, phase statuses and pilot records.

Old Module 01 completion becomes **prior work — not a gate pass**. It never auto-awards Independent or Demonstrated. The old export is kept so a rollback is possible.

Storage keys, if you need them for manual recovery:

- `aeo-grove-v3` — phase statuses, page ticks, hours, week, pilot log, gate records, prior work
- `aeo-grove-notes-v2` — lesson notes
- `aeo-grove-time-v2` — minutes per page
- `aeo-grove-place-v2` — last page
- `aeo-grove-timer-v2` — timer display
- `aeo-grove-legend-v2` — legend open/closed

The internal storage keys keep their old `aeo-grove-` prefix for compatibility; they are not the course name, and you do not need to touch them. Progress is per browser profile and per address. Private browsing may discard it when the window closes. Clearing site data removes it. Export before changing browsers, computers, or addresses.

## What is fully developed

Level 1 is the full course: six phases (Understand, Investigate, Analyze, Test, Solve, Validate), 17 lesson pages, one portfolio audit, six gates, and a paid-pilot validation that is reported separately from a simulation. Levels 2–4 — Audience & Growth Intelligence, AI & Business Automation, and Business Intelligence & Ownership — appear only as roadmap cards in the lessons index. They are not full courses in this backup.

The end-of-lesson **Quick check** is the knowledge check. Where the answer is a reveal, open the summary line. The completion rubrics are in the lessons and on the practice page.

## Tests run on this revision

Every test below was actually executed against this folder.

- **Static QA** (`python3 tools/qa.py`): 21 pages, one `h1` and one title each; every local link, anchor, stylesheet, script and image resolves; seven template headers have the declared column counts; four roadmap cards present in the lessons index and dashboard; no placeholder markers; no removed legacy copy (`$750`, `$1,500`, "143 items", the old pre-read score, the old fixed prompts, the causal SKU exercise) anywhere in the site.
- **HTML/Markdown agreement**: 780 text probes taken from the module HTML are present in `CURRICULUM.md`, which is generated by `tools/build_curriculum.py`.
- **Content arithmetic**: the brief's financial examples were recomputed — 80 × 0.40 = 32; 695 ÷ 32 = 21.7 → 22 orders; 25 × 32 = 800; (800 − 695) ÷ 695 = 15.1%; 495 ÷ 6 = 82.50, ÷ 8 = 61.88, ÷ 10 = 49.50.
- **Source register**: 24 rows (16 original + 8 candidate sources). Every `[F]` claim in the lessons maps to a row whose status is verified or verified (scope), or is an explicit teaching example.
- **Assignment audit**: each of the six phase assignments was checked for prerequisite instruction, worked example and rubric before assessment (`REVISION/ASSIGNMENT-AUDIT.md`).
- **Progress tests in Chrome** (`The Grove/tests/progress-test.html`): **118 passed, 0 failed**, over both `http://` (the real tracker and dashboard in frames) and `file://` (the same scripts against an in-page copy of the markup, because Chrome blocks frame access on `file://`). Covers v1 and v2 boot, no silent migration, export-before-upgrade, p01 → prior work, page ticks/notes/time/week/pilot/phase preservation, empty gates, gate pass and fail edge cases, gate-driven current phase, v3 round-trip including gate records, v2 import, ten malformed files rejected without writing, pending-state writes, timer and notes after upgrade, the dashboard block, and isolation from real learner data.
- **Migration panel**: the panel appears over a real v2 profile, "Upgrade my progress" stays disabled until the export record exists, and the upgrade writes v3 and reloads into six gate cards. The exported backup's contents are asserted by the test page; the browser's save dialog itself is not driven (see unresolved issues).
- **Export**: the v3 export is lossless — tracker, notes, time and place come back identical on import, including gate records.
- **Gate UI**: gate scores typed into the real selects are saved, survive a reload, and the result line names the total and the failing rule; page ticks and phase statuses never pass a gate.
- **Rendering and console**: tracker (v3 and pending), lessons, dashboard, practice, module 01 and module 13 opened in headless Chrome 156 with no console errors. Layout checked at 1280 px and 390 px; the upgrade panel sits above the fold on mobile with its upgrade button visibly disabled.
- **Release ZIP**: extracted to a clean directory and served; index, lessons, practice and tracker load, the tracker renders six gates, and the progress tests pass from the extracted copy. `genteam-deliver check` passes.

External sites can change after the verification date. They are reading references, not runtime dependencies; the course itself works without them.

## Content notes

- The practice numbers and price examples are teaching assumptions, not benchmarks or promises.
- The course distinguishes verified facts, observed evidence, hypotheses and hypothetical outcomes with the `[F]`, `[O]`, `[H]` and `[HO]` labels.
- `$495` is an experimental pilot price with tracked hours and costs. It is not a market rate and not personal income.
- External links belong to their publishers; the course only cites them.
- The course is educational material, not legal, financial or tax advice.
