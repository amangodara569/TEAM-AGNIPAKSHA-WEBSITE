import { getStatsStore } from "../src/lib/tracking/store.ts";

// Print top sections by views and average dwell time for the last 7 and 30 days.
async function main() {
  const store = getStatsStore();

  for (const days of [7, 30] as const) {
    const rows = await store.getTopSections(days);
    console.log(`\n=== Top Sections (Last ${days} Days) ===`);
    if (rows.length === 0) {
      console.log("No section-visit data recorded yet.");
      continue;
    }
    console.table(
      rows.map((r) => ({
        route: r.route,
        section: r.section,
        views: r.views,
        avgDwellSec: Number((r.avgDwellMs / 1000).toFixed(1)),
      }))
    );
  }
}

main().catch((err: unknown) => {
  console.error("Failed to generate section report:", err);
  process.exit(1);
});
