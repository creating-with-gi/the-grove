# Source verification register — The Grove, Level 1 revision

**Verification date:** 3 December 2026
**Method:** every claim was checked against the page it is cited from — the exact statement, the publisher, the author where shown, the date where shown, and the section that supports it. A link returning HTTP 200 is *not* a pass. `SOURCE-REGISTER.csv` is the machine-readable version of this file.

Status words used:

- **verified** — the page states the claim, and the scope in the register matches the page.
- **verified (scope)** — the page states it, but the page is vendor or documentation material and is cited only for that narrow point.
- **verified (page) / claim not on page** — the page is real and about the right subject, but the specific claim is *not* in it. Do not attribute the claim to that URL.
- **unverifiable** — no authoritative page supports the exact claim. The claim stays out, or is labelled as opinion/hypothesis.
- **pending** — not yet checked. The claim must not ship as `[F]` until it is.

## What was checked, and what each source is allowed to support

| ID | Source | What it supports | What it must not be used for |
|---|---|---|---|
| S-01 | Google Search Central, *AI optimization guide* (last updated 2026-12-02) | AI Overviews and AI Mode use RAG and query fan-out over the core Search index; Google's position is that foundational SEO is the work and there is no special AEO/GEO hack, `llms.txt`, chunking or schema requirement for Google Search. | Any claim about ChatGPT, Bing, Perplexity or other engines. Any claim that Google guarantees citation. |
| S-02 | NN/g, *Triangulation* (recorded 2021-02-21; no byline/date on page) | Multiple methods/sources strengthen credibility; a small sample is a real limitation; triangulation does not make a small sample representative. | Market sizing, statistical significance, or "two reviews prove a pattern". |
| S-03 | US SBA, *Plan your business* | Business planning and market-analysis sections exist in a business plan. | Price validation, demand evidence, customer research method. |
| S-04 | Schema.org, *Getting started* | A shared vocabulary for describing page content so search engines can understand it. | Ranking, rich-result guarantees, or AI placement. The page makes no such claim. |
| S-05 | Strategyzer, *Business Model Canvas* | Nine-block canvas for describing value creation/delivery/capture; the page says "A filled-in canvas isn't a decision" and "Treat it as a claim, not a plan". | Financial validation or proof of demand. Commercial product page. |
| S-06 | Shopify, *Ecommerce business models* | DTC and B2B definitions; profitability depends on margins, costs, acquisition and scale. | "DTC is most profitable" or any benchmark. |
| S-07 | YouTube Creators, *Video monetization* | Earning options and eligibility categories; no individual earnings promise. | Expected creator income or a reason to pick a creator business. |
| S-08 | HubSpot Academy, *Inbound Sales* | An exploratory buyer-conversation lesson exists, taught with the CGP/TCI/BA framework. | Proof that the framework predicts a sale. |
| S-09 | Qualtrics, *Voice of the Customer* | VoC definition and the channel list (surveys, reviews, digital analytics, omnichannel, NLP). | Representative sampling or market share. |
| S-10 | NN/g, *User Interviews 101* | Interviews are attitudinal; recollection, missing detail and social-desirability bias; leading questions reduce validity. | "Interviews reveal what people do." They reveal what people report. |
| S-11 | Mom Test homepage | The book exists and is about customer conversations. | The specific "ask about the past, not for opinions" rule — that is in the book, not on the page. |
| S-12 | NN/g, *Journey Mapping 101* | Five common elements: actor, scenario/expectations, phases, actions/mindsets/emotions, opportunities. | That every map must have exactly these, or that a map proves causation. |
| S-13 | Google Sheets Help, *Pivot tables* | Creating a pivot from headered data; rows/columns/values. | A guarantee that the UI path is unchanged. |
| S-14 | W3C WAI, *Accessibility intro* | Definition of accessibility; no tool alone determines conformance, human evaluation required. | Legal compliance advice or a certification. |
| S-15 | NN/g, *Heuristic evaluation* | Three-step expert inspection; explicitly cannot replace user research. | Presenting an expert walkthrough as customer evidence. |
| S-16 | Google Workspace, *Sheets training* | A hub of guides for cleaning, analysis and collaboration. | That a learner must complete a course, or that the hub is a lesson. |

## Corrections this register forces on the existing course

1. **Module 05's "AEO" framing.** Google's own guide (S-01) explicitly says many AEO/GEO "hacks" are not effective for Google Search. The lesson must present AEO as *one method* of making a business's answers clear and checkable, not as a trick that makes AI name a business. Where the course says "AI will find you", it must say what the evidence actually supports.
2. **Module 03's Mom Test citation.** The current link is to a promotional homepage. The lesson may keep the book as a reading pointer but must not claim the page states the past-behaviour rule. That rule is taught in the lesson as a method, with its own reasoning — not as a sourced fact.
3. **Module 02's price anchors.** The old "$750–1,500" lines are gone. No source supports them as market rates; they were internal guesses. The revision teaches a *decision* (proceed / clarify / decline) and the $495 pilot as an experimental price, with cost tracked.
4. **NN/g dates.** Several NN/g pages show no byline or date in their rendered content. The register marks the date as "not shown" and records the previously checked date where one existed. The course must not print a precise date it cannot see.
5. **Schema.org.** The course may say structured data helps machines understand visible content. It may not say markup improves ranking or AI placement — the page makes no such claim (S-04).

## Still pending — must be verified before those pages ship

| Claim area | Candidate source | Status |
|---|---|---|
| Baymard checkout/cart research figures | baymard.com research articles | pending — verify the exact figure, date and sample before any number |
| FTC endorsement/testimonial rules for outreach | ftc.gov business guidance | pending — module 14 must not paraphrase a rule without the section |
| US business formation/self-employment basics | sba.gov, irs.gov | pending — only if module 13 or 14 makes a legal/tax statement |
| Census/Federal Reserve small-business data | census.gov, federalreserve.gov | pending — no statistic ships without a table and date |
| GA4 funnel documentation | support.google.com/analytics | pending — module 12 |
| OpenAI crawler documentation | platform.openai.com docs | pending — module 06 |
| NIST / OWASP security pointers | nist.gov, owasp.org | later-level pointer only; not a Level 1 claim |

## Rule for the revision

A statement goes into a lesson in one of four forms:

- `[F]` with a register row whose status is **verified** or **verified (scope)**.
- `[O]` for something observed in a named place under stated conditions.
- `[H]` for an interpretation, with a next check.
- `[HO]` for a conditional outcome, with a measure.

Anything else is cut. No invented dates, statistics, citations or client outcomes.


## Independent verification pass (Gemini, 2026-12-03)

A second pass checked all sixteen rows and nine candidate sources claim by claim. `grove-source-verification-gemini.csv` holds the 26 rows with the exact quote, publisher, author, date shown and section. The corrections below are folded into `SOURCE-REGISTER.csv`.

### Corrections applied

1. **S-02 Triangulation.** The page does not use the word "representative". The claim now says triangulation mitigates one method's limits but does not remove the small-sample limitation. `date_shown` is "No date shown on page"; the 2021 date is not printed in lessons.
2. **S-05 Strategyzer.** The page splits the warning into two lines: "A filled-in canvas isn't a decision" and "Treat it as a claim, not a plan". Status downgraded to verified (scope): it is a commercial page selling $299/yr templates.
3. **S-08 HubSpot.** The page promotes a free certification course and exam. "No certification needed" is a course instruction, not a page claim, and is no longer attributed to the source.
4. **S-15 Heuristic evaluation.** The page calls for three to five independent evaluators, not a solo walkthrough. Module 02 now says so.
5. **C-02 duplicate.** `appearance/ai-features` serves the same content as S-01 (`ai-optimization-guide`, last updated 2026-12-02). It is one source, cited once.
6. **S-11 Mom Test.** Confirmed: the homepage never states the past-behaviour rule. The URL stays a reading pointer only; the rule is taught as a method.
7. **Baymard.** Only the 70.22% cart-abandonment figure is usable, as an unweighted average of 50 studies from 2006–2025 (range 55–84%, last updated 2026-10-28). The 35.26% lift and $260B figures are cut as client expectations.
8. **OpenAI.** `OAI-SearchBot` eligibility is not a citation or ranking claim. Module 06 must say eligibility only.
9. **IRS.** A neutral US federal pointer only; no tax advice.

### New verified sources (scope-limited)

| ID | Source | Supports | Limit |
|---|---|---|---|
| C-01 | Google Search Central, *Creating helpful content* | People-first content; E-E-A-T described as not a specific ranking factor; who/how/why. | Google-specific; no date shown. |
| C-03 | OpenAI, *Bots* | OAI-SearchBot, OAI-AdsBot, GPTBot, ChatGPT-User and robots.txt controls; eligibility only. | No ranking or citation claim. |
| C-04 | Google Analytics Help, *Funnel exploration* | Sequential step counts, open/closed entry, elapsed time; cannot explain why users dropped. | Needs analytics access; first-sequence only. |
| C-05 | FTC, *Endorsement Guides FAQ* | Atypical testimonials: "results not typical" does not cure them; prove typicality or disclose expected performance. | US federal guidance, not legal advice. |
| C-06 | Baymard, *Cart abandonment* | 70.22% unweighted average of 50 studies (2006–2025, range 55–84%). | Not a benchmark for any one shop. |
| C-07 | IRS, *Self-Employed Tax Center* | Annual return and quarterly estimates; $400 net-earnings filing threshold. | Pointer only, not tax advice. |
| C-08 | Federal Reserve, *2026 Report on Employer Firms* | Fielded Sep 3–Nov 14 2025, n=6,525, convenience sample; 46% using AI; reaching customers a top challenge. | Convenience sample; US employer firms only. |
| C-09 | NIST CSF 2.0; OWASP Top 10 | Later-level security pointers. | Not Level 1 claims. |

### Weakest sources (use for definitions only)

Qualtrics (sales page), Shopify blog (secondhand stats), Mom Test homepage (book landing page). None should carry a methodology claim or a market number.
