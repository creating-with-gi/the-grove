# Claude build log: progress schema v3, gates, tracker, dashboard

Date: 2026-12-04 (UTC). Brief: task #1, Spark's build brief in the revision thread. Input: `grove-revision-pack.zip` as attached.

## Scope

I changed only `js/grove.js`, `js/tracker.js`, `tracker.html` and `index.html`, and added `tests/progress-test.html` plus this log. I did not touch `module-*.html`, `lessons.html`, `homework.html`, `templates/`, `data/`, `css/` or `CURRICULUM.md`. Running `diff -rq` against the untouched copy from the pack confirms that only those four files differ and that `tests/` is the only addition.

## Files changed

### js/grove.js (10.7 KB to 25.1 KB)

- **Schema v3.** The state key is now `aeo-grove-v3`. Notes, time, place, timer and legend keep their `aeo-grove-*-v2` keys, so module pages and saved notes carry on unchanged. The v3 shape is `{schema:3, done, priorWork, hours, phases, week, pilot, gates:{g1..g6}}`. Each gate holds `{status, scores:{evidence,reasoning,commercial,feasibility,communication}, feedback, retry, evidence, updated}`.
- **Boot order.** If v1 data exists, it moves to v2 first, using the same mapping as before. The v1 keys stay in place. If a v2 state with real content exists and v3 does not, the page does **not** migrate. It enters a "pending" state and waits.
- **Pending state.** While the upgrade waits, `state()` and `saveState()` keep reading and writing the v2 key exactly as v2 did. Timer minutes and notes keep landing during that window, and none are lost or skipped. Empty storage, or a v2 state with no content, starts v3 directly because there is nothing to back up.
- **Migration (`migrateV2`).** Migration is a pure function. It preserves page ticks, hours, week, pilot and phase records, including the old competency, keep and fix fields. A tick on `p01` becomes `priorWork.p01 = true`. It is removed from `done` and never becomes a phase completion or a mastery status. All six gate records start empty. The v2 key is never rewritten once v3 exists, which keeps a rollback possible.
- **Backup gating.** `v2Export()` builds the v2 file. `markBackup()` records that the export ran, using the key `aeo-grove-v2-backup-at`. `upgrade()` refuses until that record exists.
- **Import (`parseImport`, `applyImport`).** Import accepts `version: 2` and `version: 3`. A v2 file goes through the same migration. The validator rejects non-JSON, non-objects, a missing tracker, unknown versions, wrongly shaped tracker fields, non-string notes and non-numeric times, each with a plain message. Nothing is written unless the whole file is valid.
- **Export.** `exportData()` is lossless: it writes `version: 3` with tracker, notes, time and place.
- **Gate rule (`gateResult`).** A gate passes only when all five criteria are scored, an evidence reference is present, the total is at least 8, no criterion is zero and evidence integrity is 2. The function reads only the gate record. Page ticks, phase statuses and checklists are never consulted.
- **Current phase.** The current phase is now the first phase **whose gate has not passed**. A phase marked "done" without a passing gate stays current.
- **New `nextAction(s)`.** It returns one action: the next unread lesson in the current phase, then a pending retry, then the gate artifact. Each comes with its link and a time estimate. `weekLeft()` gives the hours remaining in the 10-hour week. `homePlace()` holds the index "your place" logic; I moved it out of the inline script in index.html.
- **Lesson estimates.** Each page entry now carries `est` (minutes), and each phase carries `work`, `artifact` and `files`, its evidence-artifact links to the templates.
- **Test hook.** A `?testprefix=aeo-grove-test-…` URL parameter, or `window.GROVE_PREFIX`, switches every storage key to that prefix. Only values that start with `aeo-grove-test-` are accepted, so real keys cannot be redirected by accident.
- **Timer and notes.** The code for these is byte-identical to v2 except that two `write(K.state, s)` calls became `saveState(s)`, which routes to the v2 key while an upgrade is pending and to v3 afterwards. A `diff` of the `modulePage` function confirms these are the only two changed lines.

### js/tracker.js (10.4 KB to 16.2 KB)

- **Upgrade panel.** The button "save my old progress to a file" downloads `grove-progress-v2-backup.json` and records it. "Upgrade my progress" stays `disabled` until then. After the upgrade, focus moves to the page heading and a status line says what carried over, including the prior-work label.
- **Six gate rows.** Each row has:
  - the working status, labelled "your own note … not a pass"
  - where the artifact is
  - competency (Introduced / Guided / Independent / Demonstrated, chosen by hand and never awarded automatically)
  - the evidence checked for the score
  - five 0/1/2 selects in a labelled fieldset
  - a live result line, for example "✓ Passed · 9 / 10" or "○ Not passed yet · 8 / 10 — evidence integrity must be 2". Status uses a symbol and words as well as the left-border colour, so it never depends on colour alone.
  - a feedback field ("the error, and why it matters") and a retry field ("a different small scenario")
- **Old feedback.** Old v2 competency, keep and fix notes appear under the gate as "Earlier notes, before gates … Kept, not scored."
- **Gate 1 label.** Gate 1 shows "Old Module 01: prior work — not a gate pass" when `priorWork.p01` is set. The page list shows the same tag beside 01.
- **Gate 6.** Gate 6 states that it scores the simulated delivery only, and that real validation lives in the private pilot log and is never scored as success.
- **Above the fold.** The top card shows the current phase, the one next action with its link, the time for the next step, the hours left in this week's 10, competency and gate status, the latest feedback and retry (newest by `updated`), and the six evidence-artifact links.
- **Pilot log.** The pilot log now sits after the export and import buttons, behind a double-rule divider. It is headed "private · not part of the audit" and carries the sentence "Buyer signals are not the audit…". I added a "real validation status · reported, not scored" select, stored as `pilot.validation`. No gate code reads `pilot`.
- **Import and reset.** Import messages show in an `aria-live` status line instead of `alert()`. Reset clears v3, notes, time and place, and says that the pre-upgrade copy is not touched.

### tracker.html (5.1 KB to 9.7 KB)

- The page now runs in this order: the upgrade panel (hidden unless pending), "Where you are", "How your work is checked" (`#gates`), six gate rows (`#gate-1` … `#gate-6`), 17 pages, the week, export and import, the divider, then the private pilot log.
- A small `<style>` block holds the tracker-only rules, so the shared `css/site.css` is untouched. The header, nav, footer and voice are unchanged.

### index.html (7.4 KB to 6.5 KB)

- The hero, ticker, sticker map, roadmap, Learn/Earn/Own/Give section, notes wall and footer are byte-identical to the pack version.
- Only the "your place" block changed. I added a `#place-time` line ("Next step: about N min · left this week: X h of 10") and a "how your work is checked" link to `tracker.html#gates`. The inline script became `Grove.homePlace();`.
- While an upgrade is pending, the button reads "save and upgrade my progress" and links to `tracker.html#upgrade`.

### tests/progress-test.html (new, 29 KB)

This page is dependency-free and has no network calls. Every scenario uses its own `aeo-grove-test-<timestamp>-sN-` prefix. Before the run, the page snapshots all real `aeo-grove-*` keys; at the end it asserts they are unchanged and that every test key has been removed.

There are two loaders:

- Where the browser allows frame access (http://, or a browser that permits file-to-file access), it loads the **real** `tracker.html` and `index.html` in fresh frames. Each load is a real page reload.
- Over plain `file://`, Chrome blocks access into frames. There the same `grove.js` and `tracker.js` are re-run in-page against a copy of the tracker `<main>` and the index "your place" block, kept in `<template>`s. The last result line names the loader that was used.

The fixtures cover:

- a v1 state
- a v2 state with notes, time, pilot, week and a p01 tick
- the export-first gating and the backup file contents
- migration to v3
- reload persistence, including a gate score entered in the UI and read back after reload
- the gate rule edge cases
- the v3 export round-trip
- a v2 import through the real file input
- ten malformed files
- writes while the upgrade is pending
- the module timer and notes after the upgrade
- the index place block
- isolation of real learner data

## Tests actually run

All runs used headless Google Chrome 156 on Linux in this sandbox.

| # | What | How | Result |
|---|---|---|---|
| 1 | `node --check` on js/grove.js and js/tracker.js | node 22 | both OK |
| 2 | tests/progress-test.html over `file://` | `google-chrome --headless=new --dump-dom` | **ALL PASSED · 118 passed · 0 failed**. Loader: in-page, because Chrome blocked frames on file:// |
| 3 | tests/progress-test.html over `http://127.0.0.1` (python http.server) | same | **ALL PASSED · 118 passed · 0 failed**. Loader: real pages in frames |
| 4 | Diff of `modulePage` (timer and notes) between the old and new grove.js | `diff` | only the two `write(K.state)` → `saveState()` lines differ |
| 5 | Console errors on index, tracker, lessons, homework, module-01 and module-13, each with a seeded v3 state and a seeded pending-v2 state | Chrome `--enable-logging`, after first confirming that a deliberate error does get captured | no console errors on any of the 12 loads |
| 6 | Control labelling, positive tabindex and duplicate IDs on tracker (v3 and pending) and index | an injected audit script | tracker v3: 104 controls, 0 unlabelled. Tracker pending: 38 controls, 0 unlabelled. Index: 0 unlabelled. No positive tabindex and no duplicate IDs on any of them |
| 7 | Visual check at 390 px and 1280 px wide, seeded v3 and pending v2 | Chrome screenshots, viewed | layout holds at both widths. The upgrade panel shows above the fold on mobile with the second button visibly disabled. The index hero is unchanged and the place block shows phase, next action, estimate and budget |
| 8 | Diff of index.html against the pack | `diff` | only the place block and its script differ |

## Not tested

- **Keyboard walk-through.** I did not press Tab through the pages in a real browser. Visible focus comes from the existing `:focus-visible` rule in site.css, which I did not change. All controls are native buttons, selects, inputs and textareas, with no positive tabindex (test 6), but nobody has made a manual Tab pass.
- **Real downloads.** I did not save an actual downloaded file to disk and re-import it by hand. The backup test captures the exported blob and checks its contents, and the import test feeds a real `File` through the real `<input type=file>`. The browser's save dialog itself was not exercised.
- **Other browsers.** I did not test Safari, Firefox or a real phone.

## Notes for Spark's merge

1. **lessons.html depends on the new current-phase rule.** It uses `G.currentPhase`, `G.resumePage` and `s.done`, and all three still work. Two behaviours change with them: "current" now follows gate passes rather than phase status, and old Module 01 shows as not read because it moved to `priorWork`. If you want lessons.html to show the prior-work tag, `s.priorWork.p01` is the flag, and `G.nextAction(s)` gives the same next action as the tracker.
2. **I renamed page 02.** Its title in `PAGES` is now "Reading a business before testing", to match the plan. Revert it if your module-02 title differs.
3. **Estimates are provisional.** The lesson `est` minutes and the phase `work` estimates are my reading of the current module copy and the brief's 23–29 hour core. Please align them with the rewritten lessons; they live in the PAGES and PHASES tables at the top of grove.js.
4. **The Gate 6 link is a placeholder.** It points to `module-13.html` because no simulated-delivery template exists in templates/. Swap in a template if you add one.
5. **Changed the backup file name.** PLAN.md mentioned `grove-progress.json` for the pre-migration export; I followed the brief's `grove-progress-v2-backup.json`. Normal v3 exports are still `grove-progress.json`.
6. **The tracker copy in the test page can drift.** If you edit tracker.html's `<main>`, the `<template id="tpl-tracker">` copy only matters for the file:// run. Over http the test uses the real page.
