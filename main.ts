import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Daily Solana Research Formula: a timed daily loop. Pull data at 06:30,
// rank by 1h move against real thresholds, ignore the noise, alert once per
// signal with dedup, and keep the loop alive on quiet Sundays and violent days.
// One loop, two edge cases: Sundays halve the thresholds, violent days wake
// the quiet hours — the formula never sleeps, it just changes its pace.
const line = "06:30 pull Birdeye prices, Jupiter quotes, Helius flows, Santiment sentiment. Rank by 1h move: flag SOL ±3%, volume 2× its 7-day median, +500 new wallets/hour, funding flipping sign. Ignore moves under 1.5% and single-wallet spikes. Telegram once per token+direction per 4h, dedup on; quiet 02:00–06:00 unless SOL moves 5%. Sunday: same loop, thresholds halved, alerts batched hourly.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line);
