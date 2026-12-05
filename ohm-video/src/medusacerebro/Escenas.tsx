import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/medusacerebro/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  quinientos: 3.75, // quinientos
  huesos: 7.42, // huesos
  final: 8.58, // final
  red: 12.58, // red
  luz: 15.31, // luz
  borde: 17.53, // borde
  arriba: 19.56, // arriba
  noventa: 21.09, // noventa
  piel: 24.44, // piel
  sangre: 25.16, // sangre
  yp: 26.69, // ¿Y
  caja: 29.96, // caja
  esquivar: 30.91, // esquivar
  intentos: 32.44, // intentos
  eso: 33.38, // eso
  fin: 35.42, // FIN
};

const FONDO = "#1A1630";
const P: Pieza[] = [
  { e: "🪼", x: 540, y: 1060, s: 300 },
  { e: "🧠", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.quinientos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Sincerebro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.quinientos, T.red], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "500 M años", x: 330, y: 1080, s: 127, d: T.quinientos, mov: "crece", txt: true, color: C.white },
        { e: "🦴", x: 750, y: 1080, s: 170, d: T.huesos },
      ]}
      bucle={{ d: T.final, hasta: T.red, texto: "qué le enseñaron: al final" }}
    />
  );
};

export const E1Unared: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.red, T.noventa], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.red, "una red de nervios"], [T.luz, "reacciona a la luz y al tacto"], [T.borde, "órganos en el borde"], [T.arriba, "saben dónde es arriba"]]}
      piezas={[
        { e: "🕸️", x: 330, y: 1000, s: 135, d: T.red, mov: "flota" },
        { e: "💡", x: 750, y: 1000, s: 135, d: T.luz, mov: "crece" },
        { e: "🪼", x: 330, y: 1290, s: 135, d: T.borde, mov: "cae" },
        { e: "⬆️", x: 750, y: 1290, s: 135, d: T.arriba, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.arriba, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Casiagua: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.noventa, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.noventa, "casi un 95 % agua"], [T.piel, "el oxígeno entra por la piel"], [T.sangre, "sin sangre ni corazón"]]}
      piezas={[
        { e: "95 %", x: 330, y: 1000, s: 112, d: T.noventa, mov: "crece", txt: true, color: C.cyan },
        { e: "🫧", x: 750, y: 1000, s: 150, d: T.piel, mov: "der" },
        { e: "🚫", x: 540, y: 1290, s: 150, d: T.sangre, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.sangre, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.sangre, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Aprende: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y qué le enseñaron?"], [T.caja, "medusas de caja"], [T.esquivar, "aprendieron a esquivar"], [T.intentos, "en pocos intentos"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "📦", x: 750, y: 1000, s: 135, d: T.caja },
        { e: "↪️", x: 330, y: 1290, s: 135, d: T.esquivar, mov: "flota" },
        { e: "🔁", x: 750, y: 1290, s: 135, d: T.intentos, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.intentos, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.intentos+0.8, texto: "🪼 aprende sin cerebro" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
