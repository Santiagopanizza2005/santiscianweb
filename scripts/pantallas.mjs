// Saca las pantallas de los agentes (las capturas de cada proyecto) a partir
// de los HTML de pantallas/: abre cada uno en un Chrome sin ventana, le saca
// una foto de 1000 × 625 al doble de tamaño y la guarda en webp en
// public/proyectos/pantallas/<slug>-2000.webp y <slug>-1000.webp (los dos
// anchos que usa src/data/proyectos.ts).
// Uso: node scripts/pantallas.mjs [slug…]   (sin slugs, todas)
//      PNG=carpeta node scripts/pantallas.mjs   (deja también el PNG, para
//      mirarlo)
// Necesita un Chrome: el de Google en /Applications, o el "headless shell"
// que bajan HyperFrames, Playwright o Puppeteer. Si está en otro lado, se le
// dice con CHROME=/ruta/al/binario.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { basename, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const RAIZ = fileURLToPath(new URL("..", import.meta.url));
const FUENTES = join(RAIZ, "pantallas");
const SALIDA = join(RAIZ, "public", "proyectos", "pantallas");
const ANCHO = 1000;
const ALTO = 625;

/** Las carpetas donde cada herramienta guarda versiones de Chrome, con un
 * patrón que lleva hasta el binario (el "*" es la versión). */
const CANDIDATOS = [
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  join(homedir(), ".cache/hyperframes/chrome/chrome-headless-shell/*/chrome-headless-shell-mac-arm64/chrome-headless-shell"),
  join(homedir(), "Library/Application Support/HyperFrames/cli-browser/*/chrome-headless-shell-mac-arm64/chrome-headless-shell"),
  join(homedir(), "Library/Caches/ms-playwright/*/chrome-mac-arm64/headless_shell"),
  join(homedir(), "Library/Caches/ms-playwright/*/chrome-mac/Chromium.app/Contents/MacOS/Chromium"),
  join(homedir(), ".cache/puppeteer/chrome-headless-shell/*/chrome-headless-shell-mac-arm64/chrome-headless-shell"),
  join(homedir(), ".cache/puppeteer/chrome/*/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing"),
];

/** Expande el "*" de un patrón con las carpetas que haya, la más nueva primero. */
function expandir(patron) {
  const [antes, despues] = patron.split("*");
  if (despues === undefined) return [patron];
  if (!existsSync(antes)) return [];
  return readdirSync(antes)
    .sort((a, b) => b.localeCompare(a, undefined, { numeric: true }))
    .map((v) => antes + v + despues);
}

function buscarChrome() {
  if (process.env.CHROME) return process.env.CHROME;
  for (const patron of CANDIDATOS) {
    const ruta = expandir(patron).find((r) => existsSync(r));
    if (ruta) return ruta;
  }
  throw new Error("No encontré un Chrome. Instalá Google Chrome o pasá CHROME=/ruta/al/binario.");
}

const chrome = buscarChrome();
const pedidos = process.argv.slice(2);
const slugs = pedidos.length
  ? pedidos
  : readdirSync(FUENTES)
      .filter((f) => f.endsWith(".html"))
      .map((f) => basename(f, ".html"))
      .sort();

const temporal = mkdtempSync(join(tmpdir(), "pantallas-"));
mkdirSync(SALIDA, { recursive: true });
if (process.env.PNG) mkdirSync(process.env.PNG, { recursive: true });

for (const slug of slugs) {
  const html = join(FUENTES, `${slug}.html`);
  if (!existsSync(html)) throw new Error(`No existe pantallas/${slug}.html`);
  const png = join(process.env.PNG ?? temporal, `${slug}.png`);
  execFileSync(
    chrome,
    [
      "--headless",
      "--disable-gpu",
      "--hide-scrollbars",
      "--no-sandbox",
      `--user-data-dir=${join(temporal, "perfil")}`,
      `--window-size=${ANCHO},${ALTO}`,
      "--force-device-scale-factor=2",
      // Deja que carguen las fuentes y corra el JS de la pantalla.
      "--virtual-time-budget=5000",
      `--screenshot=${png}`,
      `file://${html}`,
    ],
    { stdio: ["ignore", "ignore", "ignore"] },
  );
  await sharp(png).webp({ quality: 84 }).toFile(join(SALIDA, `${slug}-2000.webp`));
  await sharp(png).resize(ANCHO).webp({ quality: 84 }).toFile(join(SALIDA, `${slug}-1000.webp`));
  console.log(`${slug}: listo`);
}

rmSync(temporal, { recursive: true, force: true });
