# Unresolved issues — The Grove Level 1 revision (4 December 2026)

Nothing here is hidden from the release. Each item says what is not covered, what was covered instead, and what a reader should not assume.

## 1. No manual keyboard walk-through

**What:** Focus visibility comes from the existing `:focus-visible` rule, which this revision did not change. The tracker and dashboard were audited programmatically: every control has a label (tracker v3: 104 controls, 0 unlabelled; pending tracker: 38 controls, 0 unlabelled; dashboard: 0 unlabelled), there is no positive `tabindex` and no duplicate id. Nobody has pressed Tab through the pages in a real browser.

**Do not assume:** a full keyboard navigation pass is verified. The structural checks are done; the walk is not.

## 2. A real save-dialog download was not exercised

**What:** The backup and export path is tested by capturing the exported file and checking its contents, and import is tested with a real `File` through the real file input. The browser's own save dialog — choosing a folder and writing the file to disk — was not driven.

**Do not assume:** a downloaded file has been opened from a real Downloads folder. The bytes are correct; the save dialog is untested.

## 3. Browsers and devices

**What:** Every browser test above ran in headless Google Chrome 156 on Linux. Layout was checked at 1280 px and 390 px. Safari, Firefox and a real phone were not tested.

**Also:** over `file://` Chrome blocks access into frames, and some browsers restrict `localStorage` there. That is why the tests use an in-page copy of the markup on `file://`, and why the README tells a learner to use a local server or a hosted address for reliable progress saving.

## 4. Gate 6's artifact link is a placeholder

**What:** Gate 6 points at `module-13.html` because `templates/` has no simulated-delivery template. The gate still scores the simulated delivery and reports real validation separately; only the artifact link is generic.

**Next:** add a simulated-delivery template, then point the gate's `files` entry at it.

## 5. Time estimates are estimates, not measurements

**What:** Each per-lesson `est` is the time its own page states in the reading line — reading, plus the practice where the page gives one. Phase `work` estimates are the assignment effort. Together they land inside the brief's 23–29 hour core, but no learner has been timed.

**Also:** Module 01 is a 90-minute chapter (01A–01D). The brief asked for the split; the page warns and offers a first-pass route, but it may still deserve a built-in pause rather than one long estimate.

## 6. Editorial decisions that need a human read

- **The 8-row coding key sits in a `<details>`.** It is hidden until the learner codes first, by design; some will open it immediately.
- **The optional rehearsals are six, not ten.** Removed pieces were either harmful or duplicated a phase deliverable. If one mattered to Giselle, it can return with a corrected frame.
- **`CURRICULUM.md` front matter is generated from the dashboard.** It carries some static dashboard default copy ("Phase 1 · Understand", "Haven't started?"), which is accurate for a fresh learner and reads oddly in an archive.

## 7. Technical notes

- `CURRICULUM.md` is generated. Editing it by hand will be overwritten by the next `tools/build_curriculum.py` run; edit the HTML.
- The test page keeps an in-page copy of the tracker and dashboard markup for the `file://` run. Over `http://` it drives the real pages. If you edit `tracker.html`'s `<main>`, refresh that copy or the `file://` run drifts.
- The site still uses the `aeo-grove-` storage prefix for compatibility. Renaming it would orphan saved progress.
- Progress is per browser profile and per address. Private browsing may discard it; clearing site data removes it.
- No backend, no analytics, no third-party embeds. The only network use is a learner opening a reference link.
- `tools/` is included for reproducibility but is not needed to use the course.
