# Assignment audit — every phase checked against prerequisites, worked example and rubric

**Date:** 3 December 2026
**Rule being tested:** every assignment has its prerequisite instruction, a worked example and an acceptance rubric **before** it is assessed; no concept is tested before it is taught; older rehearsals are optional or embedded; there is exactly one audit.

Status words: **Built** = the material exists in the revision. **Verified (static)** = checked by `tools/qa.py` or by reading the rendered source. **Browser-tested** = not yet; the tracker build is pending.

## The one audit

Six phase deliverables, one business, one journey. No second full audit exists. The optional rehearsals on `homework.html` are steps inside these six, not extra assignments.

## Phase 1 · Understand

| Requirement | Where it is | Status |
|---|---|---|
| Assignment | `homework.html#phase-1`: compare three businesses, pick one, six checks, scope note | Built |
| Prerequisite instruction | 01A models/roles, 01B economics, 01C questions, 01D qualification; module 02 six checks and the `clarify` worked decision | Built |
| Worked example | 01D hypothetical scope note; module 02 worked `clarify` case; 01B three financial examples | Built |
| Rubric | `module-01.html` gate 1 table; `homework.html#gates` | Built |
| Template | `templates/business-comparison.csv` with field dictionary | Built, 13 columns verified |
| Assessed after taught? | Roles, margin, research question and scope are each taught before the comparison asks for them | Verified (static) |
| Gap | No browser test yet; the comparison is a learner file, so the tracker can only link it | Pending |

## Phase 2 · Investigate

| Requirement | Where it is | Status |
|---|---|---|
| Assignment | `homework.html#phase-2`: sampling plan + 20–30 coded observations | Built |
| Prerequisite instruction | Module 03 sections on VoC, triangulation, reported vs observed behaviour, sampling, duplicates and counterexamples | Built |
| Worked example | The 8-row synthetic coding table with a worked key, and the telecom observation example | Built |
| Practice with feedback | Interview observer rubric and a targeted-retry example | Built |
| Rubric | `module-03.html` gate 2 table | Built |
| Template | `templates/research-log.csv`, 11 columns | Built, verified |
| Assessed after taught? | Sampling and coding are taught before the 20–30 row assignment; the 8-row exercise comes first | Verified (static) |
| Gap | Interview practice needs a partner or synthetic persona; not automatable | Documented |

## Phase 3 · Analyze

| Requirement | Where it is | Status |
|---|---|---|
| Assignment | `homework.html#phase-3`: question map + three findings | Built |
| Prerequisite instruction | Module 04 cleaning, denominators, missingness, pivot, journey map, alternatives, commercial significance | Built |
| Worked example | 408-order correction replaced by two page-level shares (17.3%, 69.2%); the observation/hypothesis/alternative/check example on the 42-row file | Built |
| Rubric | `module-04.html` gate 3 table | Built |
| Template | `templates/findings.csv`, 9 columns | Built, verified |
| Assessed after taught? | Counts and denominators are taught before the findings table asks for a denominator | Verified (static) |
| Gap | The worked count uses the practice scenario, not the learner's data; that is intentional | Documented |

## Phase 4 · Test

| Requirement | Where it is | Status |
|---|---|---|
| Assignment | `homework.html#phase-4`: 4 prompts × 2 engines × 2 runs, 16 rows | Built |
| Prerequisite instruction | 05 method choice; 06 four stages and claim types; 07 prompt derivation; 08 log fields, conditions and accuracy; 09 tagging | Built |
| Worked example | 06's crawl/index/retrieve/cite trace; 07's evidence-linked prompt set; 08's complete 16-row worked row; 09's four-row finding | Built |
| Rubric | Gate 4 tables in 05–09 | Built |
| Template | `templates/baseline-log.csv`, 21 columns | Built, verified |
| Assessed after taught? | Prompt derivation and the log fields are taught before the 16-row assignment | Verified (static) |
| Gap | The learner must run a real engine; the course cannot simulate that offline | Documented |

## Phase 5 · Solve

| Requirement | Where it is | Status |
|---|---|---|
| Assignment | `homework.html#phase-5`: one-page audit, appendix, ranked actions, measurement plan | Built |
| Prerequisite instruction | 10 Fix/Build/Influence and ranking; 11 one-page anatomy and editing; 12 measurement and confounders | Built |
| Worked example | 10's three-action recommendation with trade-off; 11's full one-page example; 12's 4/16 → 9/16 delta with limits | Built |
| Rubric | Gate 5 tables in 10–12 | Built |
| Template | `templates/recommendations.csv`, `measurement-plan.csv` | Built, verified (9, 8 columns) |
| Assessed after taught? | Ranking and the seven blocks are taught before the audit is assembled | Verified (static) |
| Gap | No separate full audit exists, by design; the six phase artifacts are the audit | Documented |

## Phase 6 · Validate

| Requirement | Where it is | Status |
|---|---|---|
| Assignment | `homework.html#phase-6`: assemble, scope, discovery, test the pilot | Built |
| Prerequisite instruction | 13 assembly/scope/conversation/pricing; 14 qualification, message, permissions, testimonials | Built |
| Worked example | 13's scope note and discovery rewrite; 14's message rewrite and FTC scope | Built |
| Rubric | Gate 6 tables in 13–14 | Built |
| Template | `templates/pilot-log.csv`, 10 columns | Built, verified |
| Assessed after taught? | Scope and acceptance are taught before the assignment asks for a buyer test | Verified (static) |
| Gap | Real validation depends on the learner contacting real people; a simulated run is labelled as simulation and cannot pass as demand | Documented |

## Cross-checks

- **No assignment without a rubric:** six gates, six rubrics, all present.
- **No rubric criterion untaught:** evidence integrity, reasoning, commercial relevance, feasibility and communication are each explained in the lesson that owns the gate.
- **No second audit:** optional rehearsals are all sub-steps (six on `homework.html`); none requires a new business or a full report.
- **No AI decision in independent work:** every rubric and every lesson restates green/yellow/red; the gate UI must not auto-pass from ticks (pending Claude's build).
- **No checklist-as-mastery:** stated on the practice page, module 00 and every gate.
- **No simulated sale as demand:** stated in module 13, module 14, the practice page and the pilot log field notes.

## Not yet tested

- Browser interaction: progress migration, gate scoring UI, import/export, reload, 390 px, keyboard order.
- The tracker's gate UI does not exist in this folder until Claude's build is merged.

Nothing in this table claims a browser test that has not run.
