import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/relojderecha/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  agujas: 2.04, // agujas
  lado: 3.89, // lado
  final: 4.87, // final
  mecanicos: 9.89, // mecánicos
  sol: 11.78, // sol
  sombra: 13.67, // sombra
  norte: 16.25, // norte
  este: 17.89, // este
  oeste: 20.14, // oeste
  copiaron: 29.05, // copiaron
  yp: 30.47, // ¿Y
  sur: 32.22, // sur
  izquierda: 35.85, // izquierda
  eso: 36.95, // eso
  fin: 38.55, // FIN
};

const FONDO = "#2A2418";
const P: Pieza[] = [
  { e: "🕰️", x: 540, y: 1060, s: 300 },
  { e: "☀️", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.agujas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Siempreigu: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.agujas, T.mecanicos], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🕰️", x: 330, y: 1080, s: 170, d: T.agujas, mov: "late" },
        { e: "➡️", x: 750, y: 1080, s: 170, d: T.lado },
      ]}
      bucle={{ d: T.final, hasta: T.mecanicos, texto: "qué pasaría en Australia: al final" }}
    />
  );
};

export const E1Relojesdes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.mecanicos, T.norte], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.mecanicos, "antes de los mecánicos"], [T.sol, "había relojes de sol"], [T.sombra, "un palo con su sombra"]]}
      piezas={[
        { e: "⚙️", x: 330, y: 1000, s: 150, d: T.mecanicos, mov: "flota" },
        { e: "☀️", x: 750, y: 1000, s: 150, d: T.sol, mov: "crece" },
        { e: "🌗", x: 540, y: 1290, s: 150, d: T.sombra, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.sombra, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Lasombragi: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.norte, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.norte, "en el hemisferio norte"], [T.este, "el sol sale por el este"], [T.oeste, "y se pone por el oeste"], [T.copiaron, "los relojes copiaron el giro"]]}
      piezas={[
        { e: "🧭", x: 330, y: 1000, s: 135, d: T.norte, mov: "sube" },
        { e: "🌅", x: 750, y: 1000, s: 135, d: T.este, mov: "izq" },
        { e: "🌇", x: 330, y: 1290, s: 135, d: T.oeste, mov: "der" },
        { e: "🕰️", x: 750, y: 1290, s: 135, d: T.copiaron, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.copiaron, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.copiaron, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Alreves: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y en Australia?"], [T.sur, "en el hemisferio sur"], [T.izquierda, "el reloj iría a la izquierda"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🇦🇺", x: 750, y: 1000, s: 150, d: T.sur },
        { e: "⬅️", x: 540, y: 1290, s: 150, d: T.izquierda, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.izquierda, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.izquierda+0.8, texto: "🕰️ copia de un reloj de sol" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
