import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
// The Daily Solana Research Formula ($2 top 10, gate 1-600 chars): a practical AI workflow formula for daily Solana market research and alerting. Shell copied from the brief's own checklist: named data sources + ordered checks + thresholds that separate noise from signal + alert routing with dedup + fail-safe (criterion 5: retry twice, log 'stale', never alert on missing data). Named specifics throughout (CoinGecko, Helius RPC, Raydium/Orca, X + Discord, Telegram); countable (07:00 UTC, 5% in 24h, 3x 7-day median, under 50 mentions, 2 of 3, 6h window, retry twice); survives a quiet Sunday and a violent one. Submit-run check 2026-12-08: entry re-counted at 423 chars (70.5% of the 600-char gate), no trailing newline, entry text unchanged.
const entry = `07:00 UTC daily. 1) Price: CoinGecko SOL/USD and BTC dominance; flag SOL over 5% in 24h. 2) On-chain: Helius RPC — new launches, top-10 holders, Raydium/Orca DEX volume; flag volume over 3x the 7-day median. 3) Sentiment: X and Discord mentions, ignore under 50. Alert only when 2 of 3 agree; Telegram it, dedup by signal + 6h window. If a source fails, retry twice, then log 'stale' and skip — never alert on missing data.`;
// Gate guard: the competition accepts 1-600 chars; fail loudly instead of submitting a bad entry.
if ([...entry].length < 1 || [...entry].length > 600) throw new Error(`entry is ${[...entry].length} chars, outside the 1-600 gate`);
if (entry !== entry.trim()) throw new Error("entry has leading or trailing whitespace");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
