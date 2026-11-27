// Friday Finds — Black Friday deal finder, make.fun entry.
// main.ts (Node 22, standard library only) hands the site in: it copies this
// repo's app/ and screenshots/ into the output directory and writes
// /output/dossier.json with buildDossier from the vendored make.fun library.
// The site itself is plain static files under app/ — no build step, no
// network loads — and vendor/makefun-frontend.ts is the kit's copy, unchanged.
//
// Run it outside the grader with MAKEFUN_OUTPUT_DIR standing in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The whole of /output is written fresh from this repo, so both runs agree.
mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, "app"), join(outputDir, "app"), { recursive: true });
mkdirSync(join(outputDir, "screenshots"), { recursive: true });
if (existsSync(join(repoRoot, "screenshots"))) {
  cpSync(join(repoRoot, "screenshots"), join(outputDir, "screenshots"), { recursive: true });
}

// Caps mirror the scorer's own: at most 4 screenshots, each at most 256 KiB;
// app/ at most 993 files and directories and 16 MiB; the dossier text at most
// 160 KiB. An entry past those limits is refused here, as the scorer would.
writeFileSync(
  join(outputDir, "dossier.json"),
  buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
