# Publication review

## Private data and credentials

Both original report packages were opened and their report layouts and embedded models decoded locally. The one data table contains automotive categories and numeric fields, with no customer/contact identifiers. All 13 columns were inspected; the extracted rows have no null values. Power Query refers to a local Excel workbook through a personal filesystem path. That path, connection metadata, opaque security bindings, original report binaries and raw rows are excluded from this release. Only intentional team-credit names remain.

The public payload is an allowlisted aggregate: Year, Region, Fuel_Type, Model, summed sales, summed revenue and source-record count. Public files are scanned for common credential formats and local source paths. This is a bounded review, not a guarantee that arbitrary original binary metadata is safe to publish; the binaries are not published.

## Application security

Static application, no authentication or secrets, no user-submitted server data, no third-party JavaScript or trackers. Displayed labels are escaped before SVG/table insertion; filter options and chart buttons use DOM text. CSV values come from fixed numeric and category fields. Vercel headers enforce same-origin scripts/connections, prohibit frames and object content, and disable camera/microphone/geolocation. Inline styling is permitted for generated SVG/chart styles; inline scripts are not permitted.

## Data integrity

Both decoded tables match exactly. Source sales sum: 253,375,734. Source revenue sum: 19,012,242,534,459. All 50,000 row revenues equal price times volume. Aggregate row counts reconcile to 50,000. Reconciliation and filter tests are included in `tests/analytics.test.cjs`.

## Interpretation and assets

Academic/simulated-data qualification is visible on the dashboard. Unsupported prior narrative claims are corrected or omitted. No BMW endorsement is claimed. The embedded third-party image is not redistributed.
