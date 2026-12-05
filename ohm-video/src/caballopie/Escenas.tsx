import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/caballopie/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  ojos: 3.13, // ojos
  caerse: 5.75, // caerse
  final: 6.91, // final
  bloqueo: 11.20, // bloqueo
  rodilla: 13.74, // rodilla
  musculos: 16.51, // músculos
  dormitar: 17.93, // dormitar
  segundo: 19.42, // segundo
  llanura: 22.29, // llanura
  yp: 23.05, // ¿Y
  rem: 26.11, // REM
  tumbarse: 29.45, // tumbarse
  minutos: 31.42, // minutos
  eso: 35.64, // eso
  fin: 37.53, // FIN
};

const FONDO = "#2A2216";
const P: Pieza[] = [
  { e: "🐴", x: 540, y: 1060, s: 300 },
  { e: "💤", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.ojos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Dormidodep: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.ojos, T.bloqueo], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "😴", x: 330, y: 1080, s: 170, d: T.ojos, mov: "late" },
        { e: "🐴", x: 750, y: 1080, s: 170, d: T.caerse },
      ]}
      bucle={{ d: T.final, hasta: T.bloqueo, texto: "qué sueño no pueden tener: al final" }}
    />
  );
};

export const E1Unbloqueo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.bloqueo, T.dormitar], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.bloqueo, "un sistema de bloqueo"], [T.rodilla, "traban la rodilla"], [T.musculos, "sin usar los músculos"]]}
      piezas={[
        { e: "🔒", x: 330, y: 1000, s: 150, d: T.bloqueo, mov: "flota" },
        { e: "🦵", x: 750, y: 1000, s: 150, d: T.rodilla, mov: "crece" },
        { e: "💪", x: 540, y: 1290, s: 150, d: T.musculos, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.musculos, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Listoparah: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.dormitar, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.dormitar, "dormitan de pie"], [T.segundo, "y huyen en un segundo"], [T.llanura, "como en la llanura"]]}
      piezas={[
        { e: "💤", x: 330, y: 1000, s: 150, d: T.dormitar, mov: "sube" },
        { e: "⚡", x: 750, y: 1000, s: 150, d: T.segundo, mov: "izq" },
        { e: "🌾", x: 540, y: 1290, s: 150, d: T.llanura, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.llanura, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.llanura, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elrem: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y qué sueño?"], [T.rem, "el sueño REM"], [T.tumbarse, "tienen que tumbarse"], [T.minutos, "unos minutos al día"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🧠", x: 750, y: 1000, s: 135, d: T.rem, mov: "late" },
        { e: "🛌", x: 330, y: 1290, s: 135, d: T.tumbarse },
        { e: "⏱️", x: 750, y: 1290, s: 135, d: T.minutos, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.minutos, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.minutos+0.8, texto: "🐴 de pie dormita, tumbado sueña" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
