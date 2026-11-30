// Renderiza solo el audio de cada Short (con la música más baja) para las recopilaciones.
// Uso (desde ohm-video/, tras `npx remotion bundle --out-dir=out/bundle`):
//   node recopilaciones/audio_shorts.mjs [factorMusica=0.4] [nombres...]
import { openBrowser, renderMedia, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";

const factor = Number(process.argv[2] ?? 0.4);
const mapa = JSON.parse(fs.readFileSync("recopilaciones/composiciones.json", "utf8"));
const nombres = process.argv.length > 3 ? process.argv.slice(3) : Object.keys(mapa);
const serveUrl = path.resolve("out/bundle");
const outDir = "out/rec/audio";
fs.mkdirSync(outDir, { recursive: true });
const inputProps = { volumenMusica: factor };
const browser = await openBrowser("chrome");
for (const nombre of nombres) {
  const out = path.join(outDir, `${nombre}.wav`);
  if (fs.existsSync(out)) continue;
  const composition = await selectComposition({ serveUrl, id: mapa[nombre], inputProps, puppeteerInstance: browser });
  await renderMedia({
    composition, serveUrl, codec: "wav", outputLocation: `${out}.tmp.wav`, inputProps,
    puppeteerInstance: browser, concurrency: 4, logLevel: "error",
  });
  fs.renameSync(`${out}.tmp.wav`, out);
  console.log("audio", nombre, mapa[nombre]);
}
await browser.close({ silent: true });
console.log("AUDIO_FIN");
