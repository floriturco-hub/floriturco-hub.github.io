import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/esponjaanimal/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  cerebro: 1.96, // cerebro
  boca: 3.56, // boca
  final: 5.86, // final
  antiguos: 11.56, // antiguos
  seiscientos: 12.80, // seiscientos
  poros: 16.14, // poros
  latigos: 18.00, // látigos
  bacterias: 20.62, // bacterias
  balon: 23.86, // balón
  bano: 26.55, // baño
  yp: 29.41, // ¿Y
  pedacitos: 31.13, // pedacitos
  buscan: 32.51, // buscan
  nueva: 34.44, // nueva
  eso: 35.05, // eso
  fin: 37.09, // FIN
};

const FONDO = "#2A2414";
const P: Pieza[] = [
  { e: "🧽", x: 540, y: 1060, s: 300 },
  { e: "🌊", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.cerebro], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Sinorganos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cerebro, T.antiguos], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🧠", x: 330, y: 1080, s: 170, d: T.cerebro, mov: "late" },
        { e: "👄", x: 750, y: 1080, s: 170, d: T.boca },
      ]}
      bucle={{ d: T.final, hasta: T.antiguos, texto: "qué pasa en un colador: al final" }}
    />
  );
};

export const E1Muyantigua: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.antiguos, T.latigos], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.antiguos, "los animales más antiguos"], [T.seiscientos, "de años"], [T.poros, "lleno de poros"]]}
      piezas={[
        { e: "🦕", x: 330, y: 1000, s: 150, d: T.antiguos, mov: "flota" },
        { e: "600 millones", x: 750, y: 1000, s: 112, d: T.seiscientos, mov: "crece", txt: true, color: C.yellow },
        { e: "🕳️", x: 540, y: 1290, s: 150, d: T.poros, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.poros, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Unfiltrovi: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.latigos, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.latigos, "células con látigos"], [T.bacterias, "atrapan bacterias"], [T.balon, "del tamaño de un balón"], [T.bano, "las de baño"]]}
      piezas={[
        { e: "🌀", x: 330, y: 1000, s: 135, d: T.latigos, mov: "sube" },
        { e: "🦠", x: 750, y: 1000, s: 135, d: T.bacterias, mov: "izq" },
        { e: "⚽", x: 330, y: 1290, s: 135, d: T.balon, mov: "der" },
        { e: "🛁", x: 750, y: 1290, s: 135, d: T.bano, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.bano, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.bano, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Serearma: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el colador?"], [T.pedacitos, "en pedacitos"], [T.buscan, "sus células se buscan"], [T.nueva, "una esponja nueva"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🧩", x: 750, y: 1000, s: 135, d: T.pedacitos },
        { e: "🔍", x: 330, y: 1290, s: 135, d: T.buscan, mov: "flota" },
        { e: "🧽", x: 750, y: 1290, s: 135, d: T.nueva, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.nueva, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.nueva+0.8, texto: "🧽 un animal que se rearma" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
