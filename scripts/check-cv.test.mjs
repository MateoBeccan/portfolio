import { strictEqual } from "node:assert";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("./check-cv.mjs", import.meta.url));
const legacy = ["", "cv", "example.pdf"].join("/");
const fake = "%PDF-synthetic";
const cases = [
  ["public" + legacy, "dummy", 1],
  ["public/renamed.bin", fake, 1],
  ["public/certificates/course.pdf", fake, 0],
  ["docs/history.md", legacy, 0],
  ["src/page.ts", legacy, 1],
  [".next/static/chunk.js", legacy, 1],
  [".next/server/app/item.pdf", fake, 1],
  ["public/certificates/resume.pdf", fake, 1],
  ["public/files/nested/doc.bin", "  " + fake, 1],
  ["out/certificates/course.pdf", fake, 0],
  ["public/assets/test.dpapi", "dummy", 1],
  [".next/server/app/page.rsc", "\0" + encodeURIComponent(legacy), 1],
  ["src/link.ts", encodeURIComponent(legacy).replace("cv", "%63%76"), 1],
  [".next/BUILD_ID", "", 1],
];

for (const [path, content, status] of cases) {
  test(path, (t) => {
    const cwd = mkdtempSync(join(tmpdir(), "portfolio-check-"));
    t.after(() => rmSync(cwd, { recursive: true }));
    for (const [file, data] of [
      [".next/BUILD_ID", "test"],
      [".next/server/app/page.html", "ok"],
      [".next/static/test.js", "ok"],
      [path, content],
    ]) {
      const target = join(cwd, file);
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, data);
    }
    const result = spawnSync(process.execPath, [script, "--built"], { cwd, encoding: "utf8" });
    strictEqual(result.status, status, result.stderr);
    strictEqual(result.stderr.includes("example.pdf"), false);
  });
}
