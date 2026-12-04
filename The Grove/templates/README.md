# Templates — what each column is for

Seven blank files. They are the same shapes the lessons ask you to fill: one comparison, one research log, one findings table, one recommendations table, one measurement plan, one private pilot log, one experiment log.

Open them in Google Sheets, Excel, Numbers or any spreadsheet app. Keep the header row. Delete the blank rows you don't use. Every column allows `unknown` — write it rather than guessing.

A row is only as good as its ID. Use the ID everywhere you refer to that row later: findings cite `evidence_ids`, recommendations cite `finding_id`, the audit cites both. If you can't trace a sentence back to a row, it isn't evidence yet.

---

## business-comparison.csv — Phase 1

One row per business. Three businesses, three different industries.

| Column | What goes in it |
|---|---|
| `business` | Name and a one-line description. A real business you can read about in public. |
| `offer` | The one thing they sell that you are studying. Not the whole catalogue. |
| `buyer` | The person with the problem. Their role, not a demographic guess. |
| `payer` | Who actually pays. Often not the buyer. |
| `user` | Who uses what is bought. |
| `approver` | Who can say yes to the spend. `unknown` is a real answer. |
| `model` | How money comes in: one-off order, subscription, project fee, retainer, ad/sponsorship, membership, course, marketplace. |
| `journey` | The buying path you will study: e.g. search → product page → checkout. |
| `metric` | The number the business would watch on that path, if you could see it. Name it; don't invent a value. |
| `evidence_id` | Your source ID from `research-log.csv`, or the URL and date if you haven't logged it yet. |
| `fit` | One of `proceed`, `clarify`, `decline`, plus a phrase of why. Use module 02's six checks. |
| `unknowns` | What you could not establish, in plain words. |
| `scope` | What an audit of this one decision would cover — and what it would leave out. |

## research-log.csv — Phase 2

One row per meaningful observation. One customer, one statement, one source.

| Column | What goes in it |
|---|---|
| `ID` | `R-001`, `R-002`, … Stable. Never renumber later. |
| `source` | Where it came from: review site, forum, interview, support page, public post. |
| `URL` | The exact page. For an interview, write `interview — 2026-12-05 — no recording`. |
| `date_published` | If the source shows one. `unknown` otherwise. |
| `date_collected` | The day you captured it. Always filled. |
| `selection_rule` | How you chose this source: e.g. "all 1–3 star reviews, newest 90 days, first 20". |
| `paraphrase` | The observation in your words, close to theirs. Quote only with permission. |
| `stage` | Buying stage: discover, compare, decide, buy, use, after. |
| `code` | Your topic tag. Keep a small key. One primary code per row. |
| `FOHHO` | `F`, `O`, `H` or `HO`, with a one-word qualifier if needed (`O-simulated`). |
| `limitation` | What this row cannot tell you. One clause is enough. |

## findings.csv — Phase 3

One row per finding. Three findings is the target for the audit.

| Column | What goes in it |
|---|---|
| `ID` | `F-01`, `F-02`, `F-03`. |
| `evidence_ids` | The research-log IDs behind it, comma-separated. |
| `count` | How many included rows support it. A number, not a feeling. |
| `denominator` | What the count is out of: included rows for that stage, or all included rows. Name it. |
| `observation` | What the evidence shows. No cause, no fix. |
| `hypothesis` | Your explanation. One sentence. |
| `alternatives` | At least one other explanation you have not ruled out. |
| `confidence_rationale` | Why this confidence: sample size, independence, consistency, contradictions. |
| `next_check` | The smallest thing that would weaken or strengthen it. |

## recommendations.csv — Phase 5

One row per recommended action. Ranked by evidence and commercial relevance.

| Column | What goes in it |
|---|---|
| `finding_id` | Which finding this action answers. |
| `action` | The concrete change, written as a verb and a thing. |
| `alternatives` | What else could address the same finding, and why you didn't pick it. |
| `impact_assumption` | The outcome you expect **if** the finding holds. Label it `HO`. No guaranteed numbers. |
| `cost` | Money, if any. `unknown` is allowed. |
| `effort` | Rough hours, or S/M/L with your definition. |
| `dependency` | What must be true first: access, approval, content, a developer. |
| `owner` | Who would do it in the client's business. A role, not a name, in a public version. |
| `metric` | The number that would show whether it worked. |

## measurement-plan.csv — Phase 5

One row per metric you propose to watch. This is how a recommendation stops being an opinion.

| Column | What goes in it |
|---|---|
| `metric` | The number: e.g. "share of scoped pages where the answer states the price". |
| `definition` | Exactly how it is counted, including the denominator and what counts as a pass. |
| `baseline` | The value today, with its date and source. `not measured` if you couldn't. |
| `window` | The period before and after. Two weeks is not a trend; say what you chose and why. |
| `source` | Where the number comes from: your own experiment log, the client's analytics, a public page. |
| `target_hypothesis` | `HO`: the direction or range you expect, marked as a hypothesis. |
| `owner` | Who can actually produce that number. |
| `confounders` | What else could move it in the same window: seasonality, a launch, a price change, tracking changes. |

## pilot-log.csv — Phase 6, private

One row per prospect. This file never goes in a public case study.

| Column | What goes in it |
|---|---|
| `prospect` | A code or initials. Not a client's personal data. |
| `qualification` | The six checks from module 02, briefly: evidence / access / urgency / authority / budget / feasibility. |
| `stage` | `researched`, `first contact`, `conversation`, `proposal`, `decision`, `no`. |
| `response` | What they actually did: replied, asked a question, asked for scope, said no, went quiet. Silence is data. |
| `agreed_scope` | The written scope, or `none`. |
| `hours_by_activity` | Your hours: research, writing, call, admin, rework. |
| `direct_cost` | Money you spent to deliver: tools, travel, printing. |
| `fee` | What was invoiced and what was collected. Keep them separate. |
| `feedback` | What they said about the work, in their words or a paraphrase. |
| `next_decision` | `continue`, `narrow`, `pause`, or `stop`, and why. |

## baseline-log.csv — Phase 4

Sixteen rows: 4 prompts × 2 engines × 2 runs. One row per run. Do not average two runs into one row; that hides disagreement, which is the finding.

| Column | What goes in it |
|---|---|
| `experiment_id` | `EXP-01` for your audit. Lets you keep a second experiment separate. |
| `date_time_timezone` | ISO date and time plus zone, e.g. `2026-12-05T14:20-05:00`. |
| `business` | The one business in scope. |
| `journey` | The buying path this prompt belongs to. |
| `question_type` | `situation`, `product`, `comparison`, `brand` — a scaffold, not a law. |
| `evidence_ids` | The research rows that justify this exact prompt. |
| `prompt_text` | Verbatim, including punctuation. Same text on every run. |
| `engine` | The product you used, as named on screen. |
| `model_if_visible` | The model or mode label if the interface shows one. `unknown` otherwise. |
| `mode` | Chat, search-grounded, shopping, voice, etc. Whatever the interface calls it. |
| `locale_if_relevant` | Region/language setting, if you changed or can see it. |
| `personalization_state` | Signed in / signed out / unknown. It changes answers. |
| `run` | `1` or `2`. |
| `capture_path` | Where the screenshot or saved page lives. |
| `answer_excerpt` | A short verbatim excerpt that supports your accuracy note. |
| `citations` | The sources the answer cited, comma-separated, or `none shown`. |
| `presence` | `named`, `mentioned among others`, `absent`, `not applicable`. |
| `accuracy_status` | `supported`, `partly supported`, `contradicted`, `uncheckable`. |
| `verified_source` | The source you checked to decide accuracy. |
| `gap_tag` | One tentative tag from module 09, or `unknown`. |
| `limitation` | What this row cannot establish. |

---

## What these files are not

They are not a score, a certificate or a promise. A filled table is a record of work, not proof of mastery. The gate rubric in `homework.html#gates` is what decides whether the work is independent and defensible.
