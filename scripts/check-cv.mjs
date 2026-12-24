import { createHash } from "node:crypto";
import { lstatSync, readFileSync, readdirSync, realpathSync, statSync } from "node:fs";
import { isAbsolute, join, relative, sep } from "node:path";

const known = new Set([
  "adbcb84b28c8be2cea3dbd70fbe0767fd67af66b6c7b18ec71f8f97eccc28210",
  "bf010accad5e12df82c10703006863acf898461e285f5a14eef587ff46fb3acc",
  "f1180909b9cfe165f0d6334da8f8c638ce5e148a1f6862e652f33202614933d4",
]);
const built = process.argv.includes("--built");
const excluded = new Set([".git", ".next", "node_modules", "build", ".idea", ".vercel", "portfolio-assets-private"]);
const violations = new Map();
let scanned = 0;

function flag(reason) {
  violations.set(reason, (violations.get(reason) ?? 0) + 1);
}

function inspect(path) {
  const file = path.split(sep).join("/");
  const data = readFileSync(path);
  scanned++;
  if (known.has(createHash("sha256").update(data).digest("hex"))) {
    return flag("Binario conocido, incluso si fue renombrado");
  }

  if (/\.dpapi$|^(private-cv|cv-backups)\//i.test(file)) return flag("Respaldo privado");
  const published = /^(public|\.next|out|dist|src\/app)\//i.test(file);
  const pdf = /\.pdf$/i.test(file) || /^\s*%PDF-/.test(data.subarray(0, 1024).toString());
  const documentName = /(?:^|[\/_. -])(?:cv|r[eé]sum[eé]|curr[ií]cul(?:um|o))(?:[\/_. -]|$)/i;
  if (/^public\/cv\//i.test(file) || (published && documentName.test(file) && (pdf || /\.(docx?|odt|rtf|zip|png|jpe?g|webp)$/i.test(file)))) {
    return flag("Documento reservado en una ruta publicable");
  }
  if (pdf && published && !/^(public|out|dist|\.next\/standalone\/public)\/certificates\/[^/]+\.pdf$/i.test(file)) {
    return flag("PDF fuera de la ubicación de credenciales revisadas");
  }

  // Las notas técnicas locales no se sirven. Sí se inspeccionan si llegan al build.
  if (!published && !file.startsWith("src/") && !/\.(?:[cm]?[jt]sx?|html?|css|json|mdx|xml)$/i.test(file)) return;
  if (file === "scripts/check-cv.mjs" || file === "scripts/check-cv.test.mjs") return;
  const text = data.toString()
    .replace(/%([\da-f]{2})|\\u00([\da-f]{2})/gi, (_, hex, unicode) => String.fromCharCode(parseInt(hex ?? unicode, 16)))
    .replaceAll("\\/", "/");
  if (/\/cv\/|["']cv\/|(?:^|[/"'])[^/"'\s]*(?:\bcv[_-]|[_-]cv\b|curr[ií]culum|r[eé]sum[eé])[^/"'\s]*\.pdf\b/i.test(text)) {
    flag("Referencia pública de CV");
  }
}

const root = realpathSync(".");
const ancestors = new Set();

function walk(dir) {
  const real = realpathSync(dir);
  if (ancestors.has(real)) return flag("Ciclo de directorios");
  ancestors.add(real);
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (dir === "." && excluded.has(entry.name)) continue;
    if (dir === ".next" && ["cache", "dev"].includes(entry.name)) continue;
    const path = join(dir, entry.name);
    let target = entry;
    if (entry.isSymbolicLink()) {
      // Vercel genera enlaces en el build. Inspeccionar el contenido bajo
      // su nombre de salida, sin seguir enlaces del árbol de fuentes.
      const dest = relative(root, realpathSync(path));
      const parts = dest.split(sep);
      if (!path.startsWith(".next" + sep) || isAbsolute(dest) ||
          ![".next", "node_modules", "src", "public"].includes(parts[0]) ||
          (parts[0] === ".next" && ["cache", "dev"].includes(parts[1]))) {
        flag("Destino de enlace no permitido");
        continue;
      }
      target = statSync(path);
    }
    if (target.isDirectory()) walk(path);
    else if (target.isFile()) inspect(path);
    else flag("Tipo de archivo no verificable");
  }
  ancestors.delete(real);
}

try {
  walk(".");
  if (built) {
    if (!lstatSync(".next").isDirectory() || !lstatSync(".next/BUILD_ID").isFile() ||
        !readFileSync(".next/BUILD_ID", "utf8").trim()) flag("Build de producción incompleto");
    for (const path of [".next/server/app", ".next/static"]) {
      if (!lstatSync(path).isDirectory() || !readdirSync(path).length) flag("Build de producción incompleto");
    }
    walk(".next");
  }
} catch {
  flag("No se pudo completar la lectura del árbol");
}

console.log("Archivos verificados", scanned);
for (const [reason, count] of violations) console.error(reason, count);
if (violations.size) process.exitCode = 1;
