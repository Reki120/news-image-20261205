import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const entry = 'entry.png';

mkdirSync(out, { recursive: true });
copyFileSync(join(here, entry), join(out, entry));
