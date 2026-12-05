import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/fosamarianas/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  guam: 3.13, // Guam
  once: 5.16, // once
  final: 6.84, // final
  marianas: 10.54, // Marianas
  everest: 12.07, // Everest
  presion: 16.29, // presión
  elefante: 19.60, // elefante
  caracol: 23.34, // caracol
  camarones: 24.58, // camarones
  submarinos: 29.02, // submarinos
  sesenta: 32.36, // sesenta
  yp: 33.26, // ¿Y
  bolsa: 35.13, // bolsa
  fondo: 36.11, // fondo
  eso: 36.87, // eso
  fin: 39.34, // FIN
};

const FONDO = "#0E1A2A";
const P: Pieza[] = [
  { e: "🌊", x: 540, y: 1060, s: 300 },
  { e: "⬇️", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.guam], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Oncekilome: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.guam, T.marianas], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🏝️", x: 330, y: 1080, s: 170, d: T.guam, mov: "late" },
        { e: "11 km", x: 750, y: 1080, s: 127, d: T.once, mov: "crece", txt: true, color: C.white },
      ]}
      bucle={{ d: T.final, hasta: T.marianas, texto: "qué basura encontraron: al final" }}
    />
  );
};

export const E1Lasmariana: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.marianas, T.caracol], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.marianas, "la fosa de las Marianas"], [T.everest, "si metieras el Everest"], [T.presion, "mil veces la presión"], [T.elefante, "un elefante en cada uña"]]}
      piezas={[
        { e: "🌊", x: 330, y: 1000, s: 135, d: T.marianas, mov: "flota" },
        { e: "🏔️", x: 750, y: 1000, s: 135, d: T.everest, mov: "crece" },
        { e: "🗜️", x: 330, y: 1290, s: 135, d: T.presion, mov: "cae" },
        { e: "🐘", x: 750, y: 1290, s: 135, d: T.elefante, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.elefante, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Hayvida: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.caracol, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.caracol, "peces caracol"], [T.camarones, "camarones y bacterias"], [T.submarinos, "submarinos especiales"], [T.sesenta, "en mil novecientos sesenta"]]}
      piezas={[
        { e: "🐟", x: 330, y: 1000, s: 135, d: T.caracol, mov: "izq" },
        { e: "🦐", x: 750, y: 1000, s: 135, d: T.camarones, mov: "der" },
        { e: "🚢", x: 330, y: 1290, s: 135, d: T.submarinos, mov: "gira" },
        { e: "1960", x: 750, y: 1290, s: 101, d: T.sesenta, mov: "crece", txt: true, color: C.cyan },
      ]}
      fx={[{ k: "destello", d: T.sesenta, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.sesenta, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Plastico: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la basura?"], [T.bolsa, "una bolsa de plástico"], [T.fondo, "en el fondo"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🛍️", x: 750, y: 1000, s: 150, d: T.bolsa, mov: "flota" },
        { e: "🌊", x: 540, y: 1290, s: 150, d: T.fondo, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.fondo, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.fondo+0.8, texto: "🌊 once kilómetros hacia abajo" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
