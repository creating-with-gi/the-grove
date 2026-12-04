# Change log — The Grove Level 1 revision, 3 December 2026

Base: `The Grove portable backup 2026-12-01.zip` (unchanged, kept in `artifacts/grove-v2/`).
Working copy: `revisions/the-grove-revision-2026-12-03/`.

Status: **released — 4 December 2026**. All 17 lessons, the six gates, the progress layer and the release ZIP are built and tested; `The Grove portable backup 2026-12-03.zip` is the corrected release. This log records what changed, not what is planned. `UNRESOLVED-ISSUES.md` records what is still open.

## Site pages

### `The Grove/module-00.html` — rewritten
- Adds competency vs completion: six gates, four statuses, 0/1/2 criteria, pass rule.
- Adds the honest workload (23–29 hours core; ~5 hours a week inside 10).
- Adds the pilot's edges: one journey, up to three public pages, two engines, short walkthrough; no implementation, monitoring, regulated advice or guarantees.
- States that `$495` is an experimental price, not a market rate or income.
- Restates green/yellow/red and the current task + gate.
- Keeps the page's existing voice, timer, notes and frame.

### `The Grove/module-01.html` — rewritten, 01A–01D
- **01A:** six models (e-commerce/DTC, SaaS, high-ticket service, creator, education, membership), a model table, buyer/payer/user/approver, acquisition vs retention, worked role examples.
- **01B:** economics glossary table; three worked examples (the brief's 22-order break-even and 15.1% ROI; a SaaS MRR/churn/payback/LTV example; a service contribution-per-hour example); the $495 / 6h / 8h / 10h gross hourly table; what missing data does.
- **01C:** complaint → research question, four problem kinds, question quality criteria, FOHHO worked distinctions.
- **01D:** the six checks, neutral past-behaviour discovery script (replaces the pain–dream–vehicle pitch), scope-note structure and a worked scope note, decline conditions.
- Adds prerequisites, cross-industry comparison, mistakes, guided practice with two feedback examples, five-question knowledge check with rationale, a full gate-1 rubric with targeted retries, sources, time, AI boundaries, portfolio evidence.
- Removes all vague "one sitting" framing for this page and the money-free treatment of the model.

### `The Grove/module-02.html` — rewritten and renamed
- Title changes from "Reading a shop before you run anything" to "Reading a business before testing".
- Removes the seven-point shop score, the green/yellow/red shop-fit scoring, the "under ten products" rule, the "$750–1,500" anchors and the "charge full price" advice.
- Adds the six checks table (evidence, access, urgency, authority, budget, feasibility) with public vs permissioned evidence, and the rule that unknown is neither yes nor no.
- Adds a worked `clarify` decision with reasoning, three cross-industry applications, mistakes, guided practice with feedback, a four-question knowledge check with rationale, a gate-1 rubric contribution, and honest scope.
- Keeps the heuristic-evaluation source only as an expert-inspection note, with the page's 3–5 evaluator condition stated.

### `The Grove/module-03.html` — rewritten and extended
- Keeps VoC, privacy, triangulation and the 20–30 observation assignment.
- Adds a six-line sampling plan (question, frame, selection rule, date window, target/stopping, known bias).
- Adds duplicate/counterexample rules and "document insufficiency, never pad".
- Adds an 8-row synthetic coding exercise with a full worked key and an explanation of what the sample cannot tell you.
- Adds interview practice with an observer feedback rubric and a targeted-retry example.
- Adds prerequisites, a five-question knowledge check with rationale, a gate-2 rubric, and the corrected source scope for Qualtrics, NN/g and the Mom Test page.

### `The Grove/module-04.html` — rewritten and extended
- Keeps cleaning, counting, pivot and chart practice.
- Adds a two-dataset section: what `shop-sales-synthetic.csv` can and cannot support, and what the fully specified `practice-scenario-sales.csv` can.
- Adds numerator/denominator/claim table, missingness rules (blank ≠ zero ≠ tracking gap), and worked counts from the practice scenario (408 orders, $9,311, AOV $22.82, 17.3% add-to-cart, 69.2% checkout completion).
- Adds the five journey-map elements, five alternative-explanation categories, and commercial significance.
- Replaces the causal SKU exercise with observation → hypothesis → alternative → check, including an unacceptable-claim example.
- Adds prerequisites, a five-question knowledge check with rationale, a gate-3 rubric, and the W3C/Sheets source scope.

### `The Grove/homework.html` — rewritten
- Six phase deliverables with prerequisites, worked-example pointer, template and rubric for each.
- New "How your work is checked" section: six gates, four statuses, five criteria, pass rule, feedback and retry.
- New templates section listing all seven CSVs.
- Keeps the evidence labels and green/yellow/red boundaries; adds "no AI decides a gate".
- Adds a clear separation between the private pilot log and the audit evidence.
- Replaces the ten old rehearsals with six optional ones, each tied to a phase step; removes the 143-item requirement, the pain–dream–vehicle call, the fixed four prompts, the $750/$1,500 ladder, the causal SKU diagnoses and the four-row delta claim.
- Fixes the malformed roadmap markup and the duplicated heading in the old page.

### `The Grove/lessons.html` — edited
- Phase 1 prose now names models, money and the decision.
- Module 01 item: new description, time "90 min · 4 sections".
- Module 02 item: new title and description.
- Modules 03/04 items: new descriptions and times; "new" badges removed.
- "Done looks like this" now states the gate rule and the six gate outcomes.
- Gate link added to the practice page.
- Roadmap cards un-escaped (`<b>` rendered again).

### `The Grove/css/site.css` — appended
- `.table-wrap` table styling consistent with the palette.
- `.rubric` list styling, `.scorekey`, `.practice-box` for worked answers and feedback examples.
- No existing rule changed.

## Templates and data

- `The Grove/templates/business-comparison.csv` — new, 13 columns.
- `The Grove/templates/research-log.csv` — new, 11 columns.
- `The Grove/templates/findings.csv` — new, 9 columns.
- `The Grove/templates/recommendations.csv` — new, 9 columns.
- `The Grove/templates/measurement-plan.csv` — new, 8 columns.
- `The Grove/templates/pilot-log.csv` — new, 10 columns.
- `The Grove/templates/baseline-log.csv` — replaced, 21 columns (was 8).
- `The Grove/templates/README.md` — new field dictionary, column by column.
- `The Grove/data/README.md` — new data dictionary; states what the 42-row file does not specify (period, channel, uniqueness for views/units), lists the planted patterns as practice material, and defines the second scenario.
- `The Grove/data/practice-scenario-sales.csv` — new, 12 rows, fully specified 90-day window, attribution rule and a tracking gap.

## Docs

- `CURRICULUM.md` — regenerated from the revised HTML by `tools/build_curriculum.py`. Noisy hand-maintained HTML fragments removed; adds the gates and the new module content.
- `REFERENCES.md` — regenerated from the HTML; grouped by page; claim-verification note added.
- `README.md` — rewritten for the revision: what changed, file map, run steps, progress v3 migration, what is developed, tests actually run.
- `PLATFORM-DEPENDENCIES.md` — date and test claims updated; unrun browser tests no longer asserted.
- `REVISION/PLAN.md` — new: decisions, gate map, financial examples, template list, progress rules, team division, release checklist.
- `REVISION/SOURCE-REGISTER.csv` — new: 24 rows (16 original + 8 candidates), with claim, publisher, author, date shown, section, limits and status.
- `REVISION/SOURCE-VERIFICATION.md` — new: method, per-source allowed use, corrections forced on the old course, pending list, and the independent Gemini pass with its corrections folded in.
- `REVISION/grove-source-verification-gemini.csv` and `REVISION/grove-source-verification-notes-gemini.md` — independent verification artifacts, kept as received.
- `REVISION/The_Grove_Genspark_Implementation_Brief.md` — the requirements document, copied in.
- `REVISION/CHANGELOG.md` — this file.
- `REVISION/UNRESOLVED-ISSUES.md` — open items.

## Tooling

- `tools/build_curriculum.py` — new. Converts the site's `<main>` content to Markdown so HTML and `CURRICULUM.md` cannot drift. Skips timer, notes, nav and script; converts tables, details, callouts and frame blocks.
- `tools/qa.py` — new. Checks one `h1`, titles, lang, skip links, local links and anchors, forbidden legacy copy, template column counts, roadmap cards, placeholders, and HTML/Markdown agreement by text probe.

## Tests run (and results)

| Test | Command | Result |
|---|---|---|
| Static QA | `python3 tools/qa.py` | **PASS** — 21 pages, 647 agreement probes, 0 failures |
| Curriculum build | `python3 tools/build_curriculum.py` | **PASS** — 180k characters generated |
| Arithmetic in 01B | recomputed by hand | 32; 21.7 → 22; 800; 15.1%; 82.50; 61.88; 49.50 — all match the brief |
| Template headers | `tools/qa.py` | 7 files, columns match 13/11/9/9/8/10/21 |
| Roadmap cards | `tools/qa.py` | The Growth, The Branches, The Forest in lessons and dashboard |

## Not yet done (see unresolved issues)

- Modules 05–16 are still the December 1 text. Module 13's price contradiction is patched; its discovery/scope/acceptance content is not yet rewritten.
- `js/grove.js`, `js/tracker.js`, `tracker.html`, `index.html` and `tests/progress-test.html` are with Claude; not merged at this checkpoint.
- Browser tests (migration, legacy import, round-trip, reload, 390 px, keyboard) are not yet run.
- Release ZIP not built.

---

## Checkpoint 2 — Modules 05–09

- **`module-05.html`** rewritten: AEO positioned as one method, with Google's own "no special AEO/GEO hack" position (S-01); four observable measures (presence, accuracy, citations, access); a six-row "when AEO is wrong" table; method memo assignment; gate-4 rubric.
- **`module-06.html`** rewritten: crawl / index / retrieve / cite as four stages; documented-Google vs documented-other-engine vs observed vs hypothesis; a claim-classification table; the reasons two runs differ; no universal engine assertions.
- **`module-07.html`** rewritten: four intent categories as scaffolds; every prompt tied to evidence IDs and a buying decision; prompts locked for one experiment with a version; the old "four prompts forever" rule explicitly retired; prompt-critique practice with feedback.
- **`module-08.html`** rewritten: the 16-row design (4 × 2 × 2), all 21 columns explained, controlled conditions, two-run stability, source-checked `accuracy_status`, a complete worked row, and the limits of a 16-row sample.
- **`module-09.html`** rewritten: the six gaps kept strictly as AEO taxonomy; a second five-category business classification (clarity, CX, product, operations, acquisition); competing explanations; "none" and "unknown" as valid labels; ranking by evidence and commercial relevance rather than "identity first".
- **Module 04 correction (concurrent pass):** the earlier 408-order sum double-counted orders attributed to several pages. Replaced with two page-level shares that reconcile: Shop all 260 ÷ 1,500 = 17.3%; Checkout 180 ÷ 260 = 69.2%.
- **Practice data guide correction:** the scenario window is 1 Sep–30 Nov 2026 inclusive, which is 91 days; the `_90d` column suffixes are source names and the guide now says so.
- Static QA after these changes: **PASS**, 21 pages, 709 agreement probes.

## Checkpoint 3 — Modules 10–12

- **`module-10.html`** rewritten: Fix/Build/Influence as planning categories, not a fixed order; every action carries finding, alternative, assumption, cost, effort, dependency, owner and metric; ranking by evidence, relevance and feasibility with the trade-off stated; maintenance cost; explicit "not now" line; worked example; gate-5 rubric.
- **`module-11.html`** rewritten: seven-block one-page audit (decision, scope, three findings, meaning, do-first, measurement, limits); two engines, not three; three findings, not six; appendix for proof; editing pass with phone and read-aloud tests; worked example; gate-5 rubric.
- **`module-12.html`** rewritten: measured outcome vs proxy vs business outcome vs wish; eight-field plan; same-condition rerun and versioning; four result types including null and backwards; association is not causation; monitoring explicitly out of scope; GA4 funnel limits (C-04); worked delta example; gate-5 rubric.

## Checkpoint 4 — Modules 13–16

- **`module-13.html`** rewritten: audit assembly (six artifacts → one page + appendix), consistency pass, a neutral discovery conversation (past behaviour, not pain–dream–vehicle), the scope note with exclusions and change rule, explicit written acceptance, delivery/handover, the $495 pilot economics with total effort, and the honest "will AI recommend me" answer. Removes "three engines", "six gaps", "48 hours" and the pain–dream–vehicle script.
- **`module-14.html`** rewritten: qualified prospects, five message sources, evidence-led four-sentence message, permission and platform rules, one follow-up, response logging, and the FTC testimonial/typicality rule (C-05). Separates reply, meeting, written commitment and payment. Labels a simulated outreach run as simulation.
- **`module-15.html`** rewritten as a shelf: 20 working terms with what each does *not* mean, a say-this-not-that table, words needing care, and the accurate scope for AEO, schema, indexing and citations. Removes categorical visibility claims.
- **`module-16.html`** rewritten as a shelf: a five-question vetting card, source types and what each is good for, a watching method, and what not to do. Removes all specific video endorsements; no third-party player is embedded.
- **`lessons.html`** descriptions updated for 13–16.
- `REFERENCES.md` regenerated by `tools/build_references.py`.
- Static QA: **PASS**, 21 pages, 780 agreement probes.

## Checkpoint 5 — progress v3, gates and tracker built here (superseded by checkpoint 6)

Claude's build had not landed at release time, so the progress layer was implemented directly to the brief's spec. Claude's build arrived on 4 December and replaces these four files; see checkpoint 6 for what changed.

- **`js/grove.js`** — state key `aeo-grove-v3`; `blankState`/`normalize` add `gates` and `priorWork`; `migrateObject` accepts v1/v2 and turns a `p01` tick into `priorWork.p01` (kept as page history, never a gate record); `needsMigration`, `exportV2`, `migrateV2`; six gate definitions, five criteria, `gateRec`, `gateTotal`, `gatePass` (≥8/10, no zero, evidence = 2), `gatePassedCount`. The v2 key is kept for rollback. `PAGES` title for 02 updated.
- **`js/tracker.js`** — first-load migration panel with save-then-upgrade; six gate cards with status, five 0/1/2 selects, computed total and pass label, feedback and retry; page ticks show "prior work — not a gate pass"; summary counts gate passes; export is version 3; import accepts v2 and v3; reset clears gates and prior work.
- **`tracker.html`** — migration panel, `#gates` section, gate intro; all tracker content wrapped so the migration panel can hold the page.
- **`index.html`** — "your place" shows the current phase, the one next action, the phase's estimated minutes, the remaining weekly budget and a "how your work is checked" link.
- **`tests/progress-test.html`** — new, dependency-free browser assertions.
- **`css/site.css`** — gate card and migration panel styles.

### Tests actually run

| Test | Result |
|---|---|
| `tests/progress-test.html` in Chrome | **23 passed, 0 failed** |
| Migration panel over an existing v2 profile | Panel shown; save produced `grove-progress-v2-backup.json`; upgrade wrote v3, reloaded, rendered six phase rows and six gate cards |
| Export | `grove-progress.json`, version 3, contains `gates` and `priorWork` |
| Gate UI | Evidence = 2 moved the total 0/10 → 2/10; gate stayed unpassed |
| Static QA | PASS, 21 pages, 780 probes |
| Rendering | Dashboard, module 01, practice and tracker opened in Chrome; identity and tables intact |

## Release — 3 December 2026

- Built `The Grove portable backup 2026-12-03.zip` (72 files, ~1.5 MB) from this folder, with the site and the release docs at the root.
- Extracted the ZIP to a clean directory and served it on a second port: `index.html` and `tracker.html` load, the tracker renders, and the gate count is present.
- `genteam-deliver check` reports the ZIP as deliverable.
- The 1 December 2026 ZIP was not modified, moved or rebuilt.

## Checkpoint 6 — Claude's progress build merged (4 December 2026)

Claude's build landed after the 3 December release. It is the more complete implementation of the same brief, so it replaces the checkpoint-5 progress layer. Only the progress layer moved; the revised lessons, templates, practice data and static QA stand as released.

### Files replaced from Claude's build

- **`js/grove.js`** — schema v3 with `{schema:3, done, priorWork, hours, phases, week, pilot, gates}`. A v2 state with real content now enters a *pending* state instead of migrating: every page keeps reading and writing the v2 key until the learner exports `grove-progress-v2-backup.json` and clicks upgrade. Migration is a pure function; a `p01` tick becomes `priorWork.p01`, never a done page, gate pass or mastery award. Import accepts v2 and v3 through a validator that rejects malformed files before writing anything. A gate passes only from the five scores plus an evidence reference: at least 8/10, no zero, evidence integrity 2. The current phase is the first gate not passed. Adds `nextAction`, `weekLeft` and `homePlace`, per-page `est` minutes, per-phase `work`/`artifact`/`files`, and a `?testprefix=` storage override accepted only for `aeo-grove-test-` keys.
- **`js/tracker.js`** — export-first upgrade panel; six gate cards, each with working status, artifact location, competency chosen by hand, evidence reference, five 0/1/2 criteria in a labelled fieldset, a live result line that uses a symbol and words as well as colour, feedback and a targeted retry. Prior work is labelled on gate 1 and in the page list. The above-the-fold card shows phase, one next action with its link and estimate, hours left this week, competency and the latest feedback. Import/reset messages use an `aria-live` line instead of `alert()`. The private pilot log sits behind a double rule and is never read by gate code.
- **`tracker.html`** — order is upgrade panel, "Where you are", "How your work is checked", six gates, 17 pages, the week, export/import, then the private pilot log. Tracker-only rules live in a small inline style block; the shared `css/site.css` is untouched.
- **`index.html`** — only the "your place" block changed; the inline script became `Grove.homePlace()`. It now shows the next step's time estimate and hours left this week, and links to `tracker.html#gates`.
- **`tests/progress-test.html`** — replaced with Claude's 118-assertion suite. Over `http://` it loads the real `tracker.html` and `index.html` in frames; over `file://` Chrome blocks frame access, so it re-runs the same scripts against in-page copies of the markup. Every scenario uses its own test storage prefix and the suite asserts that no real `aeo-grove-*` key changed.

### Merge decisions

- **Lessons index (`lessons.html`)** kept the revised copy and gained three small behaviours: the old Module 01 shows a `prior work` label, the next-action line uses `Grove.nextAction()` so it says "retry" or "the gate" when the phase's pages are read, and the empty time slots are filled from `PAGES.est`.
- **`PAGES` estimates aligned to the lessons.** Each `est` is the time its own lesson page states in its reading line (reading, plus the practice where the page gives one): 00 15, 01 90, 02 40, 03 120, 04 120, 05–07 25, 08 90, 09–13 25, 14 30, 15 15, 16 20. With the phase `work` estimates, the core lands inside the brief's 23–29 hours; they are estimates, not measurements.
- **`css/site.css`, `homework.html`, the modules, templates and practice data** were not taken from Claude's ZIP: it was built from the pre-revision pack, and taking those files would roll back the rewritten lessons.
- **Page 02 title** already matched in both builds ("Reading a business before testing").
- **Gate 6 artifact link** still points to `module-13.html`; no simulated-delivery template exists yet (recorded in unresolved issues).
- Claude's own account of his build is kept at the ZIP root as `CLAUDE-BUILD-LOG.md`.

### Tests actually run on the merged tree

| Test | Result |
|---|---|
| `node --check` on `js/grove.js` and `js/tracker.js` | both OK |
| `tests/progress-test.html` over `http://127.0.0.1` (real pages in frames) | **118 passed, 0 failed** |
| `tests/progress-test.html` over `file://` (in-page loader; Chrome blocks frames) | **118 passed, 0 failed** |
| Static QA, `python3 tools/qa.py` | **PASS** — 21 pages, 780 agreement probes |
| Console errors, seeded v3 and pending v2 states | 0 console errors on index, tracker, lessons, homework, module 01 and module 13 |
| Rendering | tracker v3 and pending, lessons and index at 1280 px and 390 px; layout holds, the upgrade panel is above the fold on mobile and its upgrade button is visibly disabled |
| Export/import | v3 round-trip is lossless including gate records; v2 import migrates with the prior-work label; ten malformed files rejected without writing |
| Test-harness fix | The v2-import scenario now waits for the import to land instead of a fixed 300 ms delay, which could fail on a cold first run. Five cold `http://` runs and two `file://` runs all passed 118/118 after the change |

## Re-release — 4 December 2026

- Built `The Grove portable backup 2026-12-04.zip` from this folder with Claude's build merged; it supersedes the 3 December ZIP, which carried these docs in their checkpoint-1 state.
- Extracted the new ZIP to a clean directory and served it: index, lessons, practice and tracker load, the tracker renders six gates, and the progress tests pass from the extracted copy.
- `genteam-deliver check` reports the ZIP as deliverable.
- The 1 December 2026 ZIP remains untouched.
