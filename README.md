# MarketLens — Smart Marketplace Search & Real-Time Analytics

A responsive, browser-based project dashboard for **Session 01: Computational Models and Project Baseline**.

## Run the project
1. Extract the ZIP file.
2. Open the `smart-marketplace-search` folder in VS Code.
3. Open `index.html` in a browser, or use the VS Code **Live Server** extension and choose **Open with Live Server**.
4. Use the left navigation to explore the pages.

No backend, package installation, or API key is required. The project uses a fixed local demo dataset and runs fully in the browser.

## Pages
- **Overview:** project objective, starter problem, session learning path and snapshot.
- **Product catalogue:** searchable 20-record product fixture.
- **Search lab:** exact linear scan for category, price and stock; shows matching IDs, record checks, simulated block reads and an independent correctness-oracle result.
- **Real-time analytics:** category distribution, stock health, average price and recent experiment activity.
- **Cost models:** RAM operation count, external-memory block transfers, cache-locality concept, and PRAM/work–span estimates for 20, 200 and 2,000 records.
- **Reproducibility:** L01_T01 evidence checklist, individual explanation area and JSON report export.

## Session 01 algorithm and assumptions
The baseline query is: **find all in-stock laptops priced below a maximum price**.

For a catalogue of `n` records:
- RAM model: full scan performs `n` record checks, so work is `O(n)`.
- External-memory simulation: with `B` records per block, a full sequential scan reads `ceil(n / B)` blocks.
- Parallel work–span illustration: with `P` ideal workers and balanced partitioning, work is `W = n` and ideal span is approximately `ceil(n / P)`. This omits communication, scheduling and contention.
- Cache-oblivious analysis is discussed conceptually; the simple simulator does not claim to implement a cache-oblivious search algorithm.

**Important:** the displayed elapsed time is a local browser measurement and is not a reliable hardware benchmark. The block count and parallel span are model-based estimates, not physical disk or multicore measurements.

## Files
- `index.html` — page structure
- `styles.css` — responsive dashboard design
- `app.js` — dataset, search algorithm, oracle, analytics and cost estimates

## Added project sessions (Module 02)
The **Sessions** page now includes Sessions 07–12 from the supplied session plan:
- **L07/T07:** Range queries and lazy updates (Fenwick trees and lazy segment trees).
- **L08/T08:** Persistent catalogue snapshots (copy-on-write, fat nodes and path copying).
- **L09/T09:** Suffix arrays, LCP and DC3 for description substring lookup.
- **L10/T10:** Suffix automata for repeated substring membership checks.
- **L11/T11:** Heavy-light decomposition and link-cut trees for category hierarchies.
- **L12/T12:** Mo’s algorithm, square-root decomposition and offline range-distinct queries.

Each session lists the project problem, rationale, lecture activity, tutorial implementation, acceptance check and expected artifact evidence. The page also includes the standard 50-minute class routine. Select **Sessions 07–12** from the left navigation.

## Interactive dashboard tools: Sessions 07–12

The session navigation now opens working dashboard experiments instead of lecture notes:

- **07 Range analytics:** query sales totals over a day interval and apply simulated stock range adjustments.
- **08 Catalogue version history:** create immutable stock snapshots and inspect earlier versions.
- **09 Suffix-array index:** search product-name substrings and compare indexed results against a direct-scan oracle.
- **10 Suffix automaton:** check substring membership in product names and verify answers against direct scanning.
- **11 Category hierarchy:** inspect product/stock aggregates by category and validate category moves against cycles.
- **12 Offline analytics:** query distinct product IDs over a view-event range using a Mo-style query window and compare with a naive oracle.

These are client-side demonstrations over the bundled sample catalogue; changes are held in the current browser session and do not require a backend.


## Interactive modules 13–18

The dashboard now includes six additional local algorithm workbenches: Bloom filter membership prefiltering, HyperLogLog-style unique visitor estimation, Count-Min Sketch query frequencies, a t-digest-inspired latency centroid demo, MinHash/LSH and SimHash duplicate candidate review with exact Jaccard verification, and Misra–Gries/Space-Saving heavy hitters. These use deterministic synthetic/sample data in the browser and do not require a backend. The latency centroid tool is explicitly an educational t-digest-inspired approximation, not a production t-digest implementation.
