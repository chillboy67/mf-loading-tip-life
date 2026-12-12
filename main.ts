// Funniest Loading Screen Tip for Real Life.
// Adulting as reloading the same three problems.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const line =
  'Tip: Adulting is just reloading the same three problems - laundry, inbox, rent - and pretending each refresh is progress.';

writeFileSync(outDir + '/entry.txt', line);

// Loading-screen voice: second person, fake helpfulness, one clean turn.
