# Verification — November 30, 2026

## Source and metric checks

Both Power BI packages decoded successfully; layouts, visual bindings, filters, measures, column types, source query and relationships inspected. Both 50,000-row tables are identical. Six automated tests pass: baseline totals; dimension reconciliation; corrected top five; combined/empty/reset filter logic; category/numeric integrity; public-file credential/path checks. JavaScript syntax checks pass.

## Browser functionality

Desktop screenshot inspected. Mobile viewport tested at a requested width of 390px; usable document width was 375px and scroll width was also 375px, with no horizontal overflow. Filters and panel stacking are usable.

- All-data total: 253,375,734.
- Year 2022: 17,920,946.
- Combined 2022 / Asia / Electric / i8: 60,901, independently reconciled to the decoded raw source.
- Asia chart-label filter: 42,974,277; selecting again clears it.
- Reset restores the baseline.
- Conclusion navigation works.
- Exact-values table opens and contains 90 year/region rows for the full dataset.
- CSV download contains 3,960 aggregate rows summing to 253,375,734 sales.
- No browser console errors observed during local and production inspection.

## Publication

Public GitHub repository: https://github.com/Rajdev-teach/bmw-global-sales-analytics

Production dashboard: https://bmw-global-sales-analytics.vercel.app

Vercel deployment reached READY; public browser loaded the expected sales total without a sign-in prompt. Deployment source commit: `7da42a9a40447241763d0435dd620aa20cadd245`. Subsequent documentation-only commit adds these verification records and links.

LinkedIn returned “Post successful” and displayed the announcement with both project links: https://www.linkedin.com/feed/update/urn:li:activity:7533111636992106496/

## Limits

This is a responsive recreation from report metadata, not a native Power BI render or pixel-identical reproduction. The regional map is a clearly labeled schematic locator. Source PBIX files and embedded third-party artwork are not published. Automated GitHub-to-Vercel deployments are not configured. No load test, comprehensive penetration test, native Power BI runtime comparison or independent validation of the original dataset’s real-world provenance is claimed.
