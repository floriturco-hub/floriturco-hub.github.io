import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/espaciosilencio/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  peliculas: 2.40, // películas
  estruendo: 4.22, // estruendo
  final: 5.89, // final
  vibracion: 10.00, // vibración
  moleculas: 11.49, // moléculas
  domino: 17.82, // dominó
  espacio: 18.76, // espacio
  transporte: 21.60, // transporte
  destello: 24.95, // destello
  yp: 26.91, // ¿Y
  perseo: 28.95, // Perseo
  gas: 29.75, // gas
  oirlas: 35.27, // oírlas
  eso: 36.36, // eso
  fin: 38.04, // FIN
};

const FONDO = "#0E0E1E";
const P: Pieza[] = [
  { e: "🌌", x: 540, y: 1060, s: 300 },
  { e: "🔇", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.peliculas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Explosiond: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.peliculas, T.vibracion], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🎬", x: 330, y: 1080, s: 170, d: T.peliculas, mov: "late" },
        { e: "💥", x: 750, y: 1080, s: 170, d: T.estruendo },
      ]}
      bucle={{ d: T.final, hasta: T.vibracion, texto: "el sonido de un agujero negro: al final" }}
    />
  );
};

export const E1Empujarmol: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.vibracion, T.espacio], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.vibracion, "el sonido es una vibración"], [T.moleculas, "que empuja moléculas"], [T.domino, "como fichas de dominó"]]}
      piezas={[
        { e: "〰️", x: 330, y: 1000, s: 150, d: T.vibracion, mov: "flota" },
        { e: "⚪", x: 750, y: 1000, s: 150, d: T.moleculas, mov: "crece" },
        { e: "🁢", x: 540, y: 1290, s: 150, d: T.domino, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.domino, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Nadaqueemp: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.espacio, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.espacio, "en el espacio casi no hay"], [T.transporte, "nada transporta la vibración"], [T.destello, "una explosión sería un destello"]]}
      piezas={[
        { e: "🌌", x: 330, y: 1000, s: 150, d: T.espacio, mov: "sube" },
        { e: "🚫", x: 750, y: 1000, s: 150, d: T.transporte, mov: "izq" },
        { e: "✨", x: 540, y: 1290, s: 150, d: T.destello, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.destello, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.destello, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elagujeron: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el agujero negro?"], [T.perseo, "en el cúmulo de Perseo"], [T.gas, "el gas sí vibra"], [T.oirlas, "lo aceleraron para oírlo"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🌌", x: 750, y: 1000, s: 135, d: T.perseo, mov: "late" },
        { e: "💨", x: 330, y: 1290, s: 135, d: T.gas },
        { e: "🎧", x: 750, y: 1290, s: 135, d: T.oirlas, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.oirlas, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.oirlas+0.8, texto: "🔇 sin moléculas no hay sonido" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
