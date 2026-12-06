/**
 * Word Forge — repository entrypoint (main.ts)
 *
 * The game itself lives in `word-forge.html` next to this file: a complete,
 * self-contained word game (no build step, no dependencies, no network).
 * This entrypoint exists so the repository runs with one command:
 *
 *   node main.ts            → serves the game locally (see below)
 *   MAKEFUN_OUTPUT_DIR=/some/dir node main.ts
 *                           → "emit" mode: copies the game into that
 *                             directory (as index.html and word-forge.html)
 *                             and exits. This is the mode make.fun's grader
 *                             runs in (it sets MAKEFUN_OUTPUT_DIR=/output,
 *                             mounts the repo read-only, and expects the
 *                             program to leave its output there and exit 0).
 *
 * Local play: `node main.ts`, then open http://localhost:8000/ in a browser.
 * Or just open word-forge.html directly — the game needs no server at all.
 *
 * Zero dependencies: Node.js built-ins only (Node 22+).
 */

import { createServer } from "node:http";
import { copyFileSync, chmodSync, existsSync, readFileSync, statSync } from "node:fs";
import { dirname, extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const here: string = dirname(fileURLToPath(import.meta.url));
const gameFile: string = join(here, "word-forge.html");

function gamePath(): string {
  // In the grader the repo is mounted at MAKEFUN_BOT_DIR (/bot); locally the
  // game sits beside this file. Prefer the file beside main.ts either way.
  if (existsSync(gameFile)) return gameFile;
  const botDir: string = process.env.MAKEFUN_BOT_DIR ?? "";
  const fromBot: string = botDir ? join(botDir, "word-forge.html") : "";
  if (fromBot && existsSync(fromBot)) return fromBot;
  return gameFile;
}

function emit(outputDir: string): void {
  const src: string = gamePath();
  if (!existsSync(src)) {
    console.error(`main.ts: game file not found: ${src}`);
    process.exit(1);
  }
  for (const name of ["index.html", "word-forge.html"]) {
    const dest: string = join(outputDir, name);
    copyFileSync(src, dest);
    // Copies inherit the read-only mode of the mounted repo; the grader
    // reads /output as another user, so make every file world-readable.
    chmodSync(dest, 0o644);
  }
  const bytes: number = statSync(src).size;
  console.log(`Word Forge: emitted the game (${bytes} bytes) to ${outputDir}`);
  console.log("Word Forge is a self-contained browser word game: 120 seconds,");
  console.log("7 letter tiles, build as many real words as you can. Open");
  console.log("index.html in any browser to play. Rules are in README.md.");
}

const MIME: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".ts": "text/plain; charset=utf-8",
};

function serve(): void {
  const port: number = Number(process.env.PORT ?? "8000");
  const server = createServer((req, res) => {
    const url: string = decodeURIComponent((req.url ?? "/").split("?")[0]);
    const rel: string = url === "/" ? "word-forge.html" : url.replace(/^\/+/, "");
    const file: string = normalize(join(here, rel));
    if (!file.startsWith(here) || !existsSync(file) || !statSync(file).isFile()) {
      res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
      res.end("Not found. The game is at / (word-forge.html).\n");
      return;
    }
    res.writeHead(200, {
      "content-type": MIME[extname(file).toLowerCase()] ?? "application/octet-stream",
    });
    res.end(readFileSync(file));
  });
  server.listen(port, () => {
    console.log(`Word Forge is ready: open http://localhost:${port}/ to play.`);
  });
}

const outputDir: string | undefined = process.env.MAKEFUN_OUTPUT_DIR;
if (outputDir) {
  emit(outputDir);
} else {
  serve();
}
