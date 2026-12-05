import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pulpocolor/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  instante: 4.51, // instante
  rocas: 5.46, // rocas
  final: 7.56, // final
  receptor: 13.09, // receptor
  grises: 15.89, // grises
  fondo: 18.18, // fondo
  cromatoforos: 22.62, // cromatóforos
  musculos: 24.77, // músculos
  proteinas: 26.98, // proteínas
  yp: 30.21, // ¿Y
  pupilas: 31.34, // pupilas
  prisma: 35.20, // prisma
  eso: 35.93, // eso
  fin: 38.18, // FIN
};

const FONDO = "#1A1424";
const P: Pieza[] = [
  { e: "🐙", x: 540, y: 1060, s: 300 },
  { e: "🎨", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.instante], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Maestrosde: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.instante, T.receptor], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "⚡", x: 330, y: 1080, s: 170, d: T.instante, mov: "late" },
        { e: "🪨", x: 750, y: 1080, s: 170, d: T.rocas },
      ]}
      bucle={{ d: T.final, hasta: T.receptor, texto: "cómo podrían ver colores: al final" }}
    />
  );
};

export const E1Engrises: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.receptor, T.cromatoforos], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.receptor, "un solo receptor"], [T.grises, "en grises"], [T.fondo, "igualan el fondo"]]}
      piezas={[
        { e: "👁️", x: 330, y: 1000, s: 150, d: T.receptor, mov: "flota" },
        { e: "🩶", x: 750, y: 1000, s: 150, d: T.grises, mov: "crece" },
        { e: "🎨", x: 540, y: 1290, s: 150, d: T.fondo, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.fondo, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Lapiel: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cromatoforos, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cromatoforos, "los cromatóforos"], [T.musculos, "músculos diminutos"], [T.proteinas, "proteínas sensibles a la luz"]]}
      piezas={[
        { e: "🔴", x: 330, y: 1000, s: 150, d: T.cromatoforos, mov: "sube" },
        { e: "💪", x: 750, y: 1000, s: 150, d: T.musculos, mov: "izq" },
        { e: "🧬", x: 540, y: 1290, s: 150, d: T.proteinas, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.proteinas, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.proteinas, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Pupilasenu: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la teoría?"], [T.pupilas, "pupilas en forma de U"], [T.prisma, "como un prisma"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "👁️", x: 750, y: 1000, s: 150, d: T.pupilas, mov: "late" },
        { e: "🌈", x: 540, y: 1290, s: 150, d: T.prisma },
      ]}
      fx={[{ k: "destello", d: T.prisma, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.prisma+0.8, texto: "🐙 un camuflaje sin color" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
