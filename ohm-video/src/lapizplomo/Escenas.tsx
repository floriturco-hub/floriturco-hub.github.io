import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/lapizplomo/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Lápices: mina de grafito con arcilla, sin plomo; el yacimiento de Borrowdale (Inglaterra, siglo XVI) se tomó por "plomo negro" (plumbago). Más arcilla: más duro y claro (H); menos: más negro (B). Se estima que un lápiz traza ~56 km de línea.
export const T = {
  decimos: 1.89, // decimos
  gramo: 5.02, // gramo
  final: 6.18, // final
  grafito: 9.96, // grafito
  carbono: 11.35, // carbono
  arcilla: 12.54, // arcilla
  inglaterra: 14.54, // Inglaterra
  yacimiento: 16.29, // yacimiento
  manchaba: 18.66, // manchaba
  llamo: 21.20, // llamó
  quedo: 23.16, // quedó
  cuanta: 25.24, // cuanta
  duros: 29.75, // duros
  negros: 31.05, // negros
  yp: 31.71, // ¿Y
  trazar: 34.62, // trazar
  cincuenta: 35.93, // cincuenta
  eso: 37.53, // eso
  fin: 39.71, // FIN
};

const FONDO = "#22262E";
const P: Pieza[] = [
  { e: "✏️", x: 540, y: 1060, s: 320 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.decimos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.decimos, T.grafito], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "✏️", x: 340, y: 1060, s: 200, d: T.decimos, mov: "late" },
        { e: "Pb", x: 740, y: 1060, s: 140, d: T.decimos+0.8, txt: true, color: C.grey },
        { e: "❌", x: 740, y: 1060, s: 220, d: T.gramo },
      ]}
      fx={[{ k: "onda", d: T.gramo, x: 740, y: 1060, color: C.red }]}
      bucle={{ d: T.final, hasta: T.grafito, texto: "cuántos kilómetros puede escribir un lápiz: al final" }}
    />
  );
};

export const Grafito: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.grafito, T.inglaterra], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.grafito, "tiene grafito"], [T.carbono, "una forma de carbono"], [T.arcilla, "mezclado con arcilla"]]}
      piezas={[
        { e: "⚫", x: 340, y: 1040, s: 160, d: T.grafito, mov: "late" },
        { e: "C", x: 340, y: 1250, s: 100, d: T.carbono, mov: "crece", txt: true, color: C.yellow },
        { e: "🟤", x: 740, y: 1040, s: 160, d: T.arcilla, mov: "izq" },
      ]}
      fx={[{ k: "destello", d: T.arcilla, x: 540, y: 1040, color: C.yellow }]}
    />
  );
};

export const Nombre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.inglaterra, T.cuanta], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.inglaterra, "Inglaterra, siglo XVI"], [T.yacimiento, "un gran yacimiento de grafito puro"], [T.manchaba, "negro y manchaba: creyeron que era plomo"], [T.llamo, "lo llamaron plomo negro"], [T.quedo, "y el nombre se quedó"]]}
      piezas={[
        { e: "⛏️", x: 340, y: 1000, s: 150, d: T.yacimiento, mov: "late" },
        { e: "🖤", x: 740, y: 1000, s: 150, d: T.manchaba },
        { e: "🏷️", x: 540, y: 1250, s: 140, d: T.llamo, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.llamo, x: 540, y: 1250, color: C.orange }]}
    />
  );
};

export const Dureza: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cuanta, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cuanta, "más arcilla: más dura y clara"], [T.duros, "H: más duros"], [T.negros, "B: más negros"]]}
      piezas={[
        { e: "H", x: 340, y: 1060, s: 200, d: T.duros, mov: "crece", txt: true, color: C.grey },
        { e: "B", x: 740, y: 1060, s: 200, d: T.negros, mov: "crece", txt: true, color: C.white },
      ]}
      fx={[{ k: "destello", d: T.negros, x: 740, y: 1060, color: C.white }]}
    />
  );
};

export const Escribe: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y cuánto escribe?"], [T.trazar, "un lápiz común puede trazar una línea"], [T.cincuenta, "de unos 50 kilómetros"]]}
      piezas={[
        { e: "✏️", x: 300, y: 1060, s: 160, d: T.trazar, mov: "der" },
        { e: "50 km", x: 640, y: 1060, s: 140, d: T.cincuenta, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.cincuenta, x: 640, y: 1060, color: C.yellow, r: 220 }]}
    >
      <path d="M 200 1180 Q 400 1120 540 1180 T 900 1180" stroke="#8C88A8" strokeWidth={6} fill="none" strokeLinecap="round" />
    </Escena>
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
