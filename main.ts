// Entry for make.fun bounty u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb.
// One line, at most 200 characters. The line is written verbatim
// to entry.txt in the output directory; no trailing newline, so the
// judged text is exactly the line below.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', "Tip: Adulting is just reloading the same three problems - laundry, inbox, rent - and pretending each refresh is progress.");

// 121 characters. Written as a single literal so the output
// is byte-for-byte deterministic across runs.
