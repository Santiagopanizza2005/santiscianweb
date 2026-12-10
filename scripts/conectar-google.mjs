// Conecta la web con el Google Calendar del estudio, una sola vez, desde la
// compu: abre el navegador para que la cuenta de Google dé permiso y guarda
// la clave que devuelve (GOOGLE_REFRESH_TOKEN) en .env, sin mostrarla.
// Necesita GOOGLE_CLIENT_ID y GOOGLE_CLIENT_SECRET: en .env o en la llave
// que da Google Cloud al crear el cliente ("Descargar JSON",
// client_secret_….json). Si falta el secreto en .env, la busca sola en
// Descargas (o se le pasa el archivo) y la copia a .env, sin mostrarla.
// Cómo sacarlos: .env.example.
// Permisos que pide: ver lo ocupado del calendario y crear eventos (los
// meets). Nada más.
// Uso: node scripts/conectar-google.mjs [client_secret_….json] [--sin-abrir]
// (--sin-abrir: solo muestra el link, no abre el navegador).
import { spawn } from "node:child_process";
import { createHash, randomBytes } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { homedir } from "node:os";
import { join } from "node:path";

const ENV = new URL("../.env", import.meta.url);
const PERMISOS = [
  "https://www.googleapis.com/auth/calendar.events",
  "https://www.googleapis.com/auth/calendar.freebusy",
];
const argumentos = process.argv.slice(2);
const sinAbrir = argumentos.includes("--sin-abrir");
const archivo = argumentos.find((a) => !a.startsWith("--"));

const texto = existsSync(ENV) ? readFileSync(ENV, "utf8") : "";
const leer = (clave) =>
  texto
    .match(new RegExp(`^${clave}=(.*)$`, "m"))?.[1]
    ?.trim()
    .replace(/^(["'])(.*)\1$/, "$2");

/** Pone (o reemplaza) una clave en .env. */
const guardar = (clave, valor) => {
  const actual = existsSync(ENV) ? readFileSync(ENV, "utf8") : "";
  const linea = `${clave}=${valor}`;
  const nuevo = new RegExp(`^${clave}=.*$`, "m").test(actual)
    ? actual.replace(new RegExp(`^${clave}=.*$`, "m"), linea)
    : `${actual.replace(/\n?$/, "\n")}${linea}\n`;
  writeFileSync(ENV, nuevo);
};

/** La llave descargada: la que se pasó o la última de Descargas. */
const llaveDescargada = () => {
  if (archivo) return archivo;
  const descargas = join(homedir(), "Downloads");
  if (!existsSync(descargas)) return undefined;
  return readdirSync(descargas)
    .filter((nombre) => /^client_secret_.*\.json$/.test(nombre))
    .map((nombre) => join(descargas, nombre))
    .sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs)[0];
};

let id = leer("GOOGLE_CLIENT_ID");
let secreto = leer("GOOGLE_CLIENT_SECRET");
const llave = archivo || !secreto ? llaveDescargada() : undefined;
if (llave) {
  const datos = (({ installed, web }) => installed ?? web ?? {})(JSON.parse(readFileSync(llave, "utf8")));
  if (!datos.client_id || !datos.client_secret) {
    console.error(`${llave} no es una llave de Google Cloud (le falta el ID o el secreto).`);
    process.exit(1);
  }
  ({ client_id: id, client_secret: secreto } = datos);
  guardar("GOOGLE_CLIENT_ID", id);
  guardar("GOOGLE_CLIENT_SECRET", secreto);
  console.log(`Copié el ID y el secreto de ${llave} a .env (ese archivo ya se puede borrar).`);
}
if (!id || !secreto) {
  console.error(
    "Faltan GOOGLE_CLIENT_ID y GOOGLE_CLIENT_SECRET en .env, y no hay ninguna llave client_secret_….json en Descargas (ver .env.example).",
  );
  process.exit(1);
}

// PKCE y un estado al azar: la respuesta tiene que ser de este pedido.
const verificador = randomBytes(32).toString("base64url");
const desafio = createHash("sha256").update(verificador).digest("base64url");
const estado = randomBytes(16).toString("hex");
let redireccion = "";

const pagina = (mensaje) =>
  `<!doctype html><meta charset="utf-8"><title>Google Calendar</title>` +
  `<body style="margin:0;padding:48px;background:#232323;color:#f7f6f1;font:18px/1.5 system-ui">${mensaje}</body>`;

const servidor = createServer(async (pedido, respuesta) => {
  const url = new URL(pedido.url ?? "/", "http://127.0.0.1");
  if (url.pathname !== "/") return respuesta.writeHead(404).end();
  const terminar = (mensaje, ok) => {
    respuesta.writeHead(ok ? 200 : 400, { "Content-Type": "text/html; charset=utf-8" }).end(pagina(mensaje));
    if (ok) console.log(`\n${mensaje}`);
    else console.error(`\n${mensaje}`);
    servidor.close();
    process.exitCode = ok ? 0 : 1;
  };
  if (url.searchParams.get("state") !== estado) return terminar("La respuesta no es de este pedido. Volvé a correr el script.", false);
  const codigo = url.searchParams.get("code");
  if (!codigo) return terminar(`Google no dio el permiso (${url.searchParams.get("error") ?? "sin código"}).`, false);

  const r = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code: codigo,
      client_id: id,
      client_secret: secreto,
      redirect_uri: redireccion,
      grant_type: "authorization_code",
      code_verifier: verificador,
    }),
  });
  const datos = await r.json().catch(() => ({}));
  if (!r.ok || !datos.refresh_token) {
    return terminar(`Google no devolvió la clave (${datos.error ?? r.status}). Volvé a correr el script.`, false);
  }
  // Google deja destildar permisos: tienen que quedar los dos.
  const dados = String(datos.scope ?? "").split(" ");
  const faltan = PERMISOS.filter((p) => !dados.includes(p));
  if (faltan.length) {
    return terminar("Faltó tildar un permiso (ver lo ocupado y crear eventos). Volvé a correr el script y dejá los dos.", false);
  }
  guardar("GOOGLE_REFRESH_TOKEN", datos.refresh_token);
  terminar(
    "Listo: guardé GOOGLE_REFRESH_TOKEN en .env. Ya podés cerrar esta pestaña. " +
      "Para la web publicada, cargá GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET y GOOGLE_REFRESH_TOKEN en Vercel.",
    true,
  );
});

servidor.listen(0, "127.0.0.1", () => {
  redireccion = `http://127.0.0.1:${servidor.address().port}`;
  const consentimiento = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  consentimiento.search = new URLSearchParams({
    client_id: id,
    redirect_uri: redireccion,
    response_type: "code",
    scope: PERMISOS.join(" "),
    access_type: "offline",
    prompt: "consent",
    state: estado,
    code_challenge: desafio,
    code_challenge_method: "S256",
  }).toString();
  console.log("Abrí este link, elegí la cuenta de Google del calendario y permití:\n");
  console.log(consentimiento.href);
  if (sinAbrir) return;
  const abrir = { darwin: "open", win32: "explorer" }[process.platform] ?? "xdg-open";
  spawn(abrir, [consentimiento.href], { stdio: "ignore", detached: true }).on("error", () => {}).unref();
});
