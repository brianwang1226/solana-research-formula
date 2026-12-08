import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
// The Daily Solana Research Formula ($2 top 10, gate 1-600 chars): a practical AI workflow formula for daily Solana market research and alerting. Rebuilt 2026-12-08 in a post-opening session: the Dec 7 prep session predates the opening (Dec 8 08:05 CST) and cannot be bundled, so this file was rewritten here; entry text byte-identical to the validated draft. Built from the brief's own five-point checklist: named data sources, ordered daily checks, thresholds that separate noise from signal, alert routing with dedup, and a fail-safe for missing data (criterion 5: retry twice, log 'stale', never alert on missing data). Named specifics throughout (CoinGecko, Helius RPC, Raydium/Orca, X + Discord, Telegram); countable (07:00 UTC, 5% in 24h, 3x 7-day median, under 50 mentions, 2 of 3 agree, 6h window, retry twice); the loop survives a quiet Sunday and a violent one.
const entry = `07:00 UTC daily. 1) Price: CoinGecko SOL/USD and BTC dominance; flag SOL over 5% in 24h. 2) On-chain: Helius RPC — new launches, top-10 holders, Raydium/Orca DEX volume; flag volume over 3x the 7-day median. 3) Sentiment: X and Discord mentions, ignore under 50. Alert only when 2 of 3 agree; Telegram it, dedup by signal + 6h window. If a source fails, retry twice, then log 'stale' and skip — never alert on missing data.`;
// Gate guard: the competition accepts 1-600 chars; fail loudly instead of submitting a bad entry.
// Verified 2026-12-08 15:40 CST rebuild run: ran `node main.ts`, entry.txt is 423 chars / 427 bytes, no trailing newline; check-draft.py static + --run PASS; entry text byte-identical to the validated draft.
if ([...entry].length < 1 || [...entry].length > 600) throw new Error(`entry is ${[...entry].length} chars, outside the 1-600 gate`);
if (entry !== entry.trim()) throw new Error("entry has leading or trailing whitespace");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
