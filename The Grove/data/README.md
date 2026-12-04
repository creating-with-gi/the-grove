# Practice data — what it is and what it can't tell you

Two synthetic files. Neither is a client, a benchmark or a real shop. They exist so you can practise cleaning, counting and refusing to over-claim without touching anyone's business.

## shop-sales-synthetic.csv

A made-up skincare studio, **Thistle & Sage**. 42 products. One row per product.

| Column | What it holds | What the original file does **not** specify |
|---|---|---|
| `sku` | Product code. Unique. | — |
| `name` | Product name as listed. | — |
| `price` | Listed price in US dollars, two decimals. | Currency confirmation, tax treatment, whether sale prices are included. |
| `listed` | Where the product appears, separated by `; ` (`website`, `etsy`, `market stall`, `none`). | Whether every channel was tracked, and for what period. |
| `photos` | Number of photos on the listing. | Whether that counts lifestyle images, whether it changed over time. |
| `views` | A count labelled "views". | **The period, the channel, whether unique visitors or page views, and whether marketplace views are included.** |
| `units_sold` | A count labelled "units sold". | **The period, returns/refunds, and whether all channels are included.** |

**Because `views` and `units_sold` have no stated period or channel, you cannot compute a real conversion rate, revenue, or "what this shop earns" from this file.** You can compare products to each other on the same column, with that limit stated. That is the honest use.

Known planted patterns (for the exercises, not a diagnosis):

- **Premium versions:** TS-016 to TS-020 are priced 2–4× the base product with very low sales.
- **Never listed:** TS-021 to TS-025 have `listed=none` and zero views.
- **Unclear names:** TS-027 to TS-032 have names a buyer cannot decode ("Blend No. 7", "Soft", "The Green One").
- **No photos:** TS-033 to TS-037 have zero photos but real traffic and a few sales.
- **Judgment cases:** TS-026 (market stall only, 23 sold, zero recorded views — the view column is clearly incomplete for that channel), TS-038 (one photo, 7 sold), TS-042 (refill pouch priced above the full-size balm).

Run the exercises in module 04 as **observations about this file**, not diagnoses of the business. "TS-033 has no photos and 3 sales" is an observation. "No photos caused the low sales" is a hypothesis you cannot test from this file.

## practice-scenario-sales.csv

A second, fully specified synthetic shop — a page-level view of one window. Use this one when an exercise needs a denominator you can trust.

**Scenario definition, invented for practice:** a made-up homeware and body-care shop, one storefront plus one marketplace, 1 September to 30 November 2026 inclusive — 91 calendar days. The columns keep the `_90d` suffix as their source names; the window itself is the explicit date range, and 91 days is what that range actually spans. "Sessions" means sessions in the shop's own analytics. "Product views" means sessions that viewed a product detail module. Orders and revenue are attributed to the **last product page viewed in the session** — a stated rule, not a universal truth.

| Column | Definition |
|---|---|
| `page` | The page in the path. |
| `page_type` | `home`, `collection`, `product`, `checkout`, `support`. |
| `sessions_90d` | Sessions in the window that included this page. |
| `product_views_90d` | Sessions that viewed a product module on this page. Blank where the page has no product module. |
| `add_to_cart_90d` | Sessions with at least one add-to-cart from this page. |
| `checkout_started_90d` | Sessions that started checkout after this page. |
| `orders_90d` | Orders attributed by the last-product-page rule. |
| `revenue_usd_90d` | Revenue on those orders, before tax and shipping. |
| `note` | A known measurement problem. |

**Missingness is the lesson.** The `Face masks` row has a 14-day tracking gap; the `Checkout` row has no add-to-cart value because the action doesn't exist there; the `Home` and `Shipping & returns` rows leave the columns that don't apply to them blank. `Shop all` is fully populated — use it as a complete row, not as an example of a blank. A blank is not a zero. Say which one it is.

**What this file can support:** counts and shares within the stated window and attribution rule, comparisons between pages, and a funnel view with the gaps named.

**What it cannot support:** any claim about the market, the shop's profit, causation, or another shop. And it is still synthetic — label it `[O, simulated]` in your work.
