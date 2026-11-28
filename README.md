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
