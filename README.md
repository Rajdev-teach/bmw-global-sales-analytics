# BMW Global Sales Analytics

A recruiter-friendly, responsive web adaptation of **Team 18’s Power BI academic project**, built from the actual embedded report data. Explore sales trends, regional performance and model share across 2010–2024 without a Power BI account.

[Live dashboard](https://bmw-global-sales-analytics.vercel.app) · [LinkedIn announcement](https://www.linkedin.com/feed/update/urn:li:activity:7533111636992106496/)

**Academic dataset — not official BMW corporate sales.** The final report describes the source as publicly available or simulated. No verifiable original dataset URL or license was embedded. This independent project has no affiliation with BMW.

## What this demonstrates

- Power Query data type standardization and an auditable DAX sales measure.
- Translation of an existing business report into accessible, responsive web visuals.
- Cross-filtering by region, fuel, year and model; reset, exact-value table and filtered CSV export.
- Multi-select every filter: years, regions, fuel types and models, with no three-item limit. Choose Compare by and Break down by independently to study intersections. Cards, grouped charts, exact-value tables and both CSV exports share the same filter scope. Empty selections mean all values. Sales share retains other filters while removing the comparison dimension filter. Compare sales volume, academic revenue or source-record counts.
- Source comparison, metric reconciliation and correction of unsupported narrative claims.
- Privacy-conscious publication: aggregate data only, no PBIX binaries or personal source paths.

## Sources and verified results

`Final_Deliverable_FP_Team18.pbix` is canonical. `Second_deliverable_FP_Team[18].pbix` was inspected for data/model and presentation comparison. Both contain the same 50,000 records in one `Worksheet` table, 13 columns, and no relationships. The public dataset has 3,960 aggregates by Year × Region × Fuel_Type × Model.

| Measure | Verified full-dataset result |
|---|---:|
| Total Sales | 253,375,734 |
| Source records | 50,000 |
| Highest annual sales | 2022: 17,920,946 |
| Leading region | Asia: 42,974,277 |
| Leading model | 7 Series: 23,786,466 |
| Combined 7 Series + X1 share | 18.63% |

```dax
Total Sales = SUM('Worksheet'[Sales_Volume])
Total Revenue = SUM('Worksheet'[Revenue])
```

The revenue column equals Price_USD × Sales_Volume on every source row; its full sum is 19,012,242,534,459. Revenue is retained in the aggregate export but is not promoted as a canonical dashboard KPI. These magnitudes are properties of the academic dataset, not corporate performance claims.

The top five are **7 Series, i8, X1, 3 Series, i3**. Model shares use the current filtered sales total, not a sum of the stored `Model_Share` column. The `Is Top5 Model` measure had no extractable expression; the report’s explicit Top N filter supplies the intended ranking.

## Presentation fidelity

The final source has four pages: Project & Research Questions; BMW Sales Dashboard; Conclusion Page; More INFO. The web navigation preserves that sequence as Project brief, Dashboard, Insights and Methodology. The redesigned presentation retains the source measures and core charts, with compact multi-select filters, a performance overview and a separate comparison studio. Ranked regional bars replace the geographic locator. Mobile stacks panels vertically. Comparison summaries, exact-value tables and CSV exports are web additions; this is an adapted portfolio interface, not a pixel-identical Power BI reproduction.

The earlier deliverable instead contains Content; BMW Revenue and Powertrain Insights; BMW Global Sales Overview; Sales Drivers — Price, Fuel, and Transmission. Its raw layouts were inspected, including chart bindings, filters and positions. See [sanitized inventory](docs/report-inventory.json). No native Power BI screenshot is claimed: layouts were inspected from the report package.

The earlier “almost 40%” claim for 7 Series and X1 is contradicted by the data (18.63%). Claims about seasonal patterns, causal price effects, fastest regional growth, and automatic-transmission preference are not carried forward as established findings. Annual observations alone do not establish seasonality or validate a forecast.

## Team and attribution

Saint Louis University · AA5200 — Applied Analytics & Methods · **Team 18**.

- Rajdev Kumar Pulivarthi
- Rohini Priya Pogula
- Sudharshan Reddy Pokala

These are the final deliverable’s credits. The earlier deliverable also lists **Hitesh Kumar Pokala**. Individual contributions were not specified; this portfolio does not claim sole authorship of the team analysis.

## Run and test

Requires Node.js 20 or newer; there are no runtime package dependencies.

```sh
npm test
npm start
```

Open `http://127.0.0.1:4173`. Deploy on Vercel as an Other/static project with output directory `public`, no build or install command. `vercel.json` supplies response security headers.

The initial production release was deployed directly from reviewed files. Vercel could not link the new repository because its GitHub integration was unavailable; automatic deployment on GitHub pushes is not configured.

## Privacy and security

See [publication review](docs/SECURITY-REVIEW.md). Raw PBIX files contain personal filesystem paths and opaque model metadata, so they are intentionally excluded. The decorative third-party car image is omitted because redistribution rights were not established. No source credentials, analytics trackers, cookies, backend, or external script dependencies are required.

## Repository structure

- `public/`: static application and verified aggregate dataset.
- `docs/`: sanitized model/layout inventory and publication review.
- `tests/`: numeric reconciliation, filters, ranking and public-bundle checks.
- `scripts/`: reproducible extraction using the original files supplied separately.

No dataset or BMW asset license is asserted by this repository. Source attribution and limitations remain visible in the application.
