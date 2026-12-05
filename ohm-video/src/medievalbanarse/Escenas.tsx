import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/medievalbanarse/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  medieval: 4.44, // medieval
  fatal: 6.33, // fatal
  final: 7.34, // final
  mito: 10.76, // mito
  publicos: 13.46, // públicos
  paris: 17.45, // París
  decenas: 19.27, // decenas
  manos: 21.67, // manos
  jabones: 23.13, // jabones
  monasterios: 27.78, // monasterios
  yp: 29.60, // ¿Y
  peste: 32.00, // peste
  poros: 35.49, // poros
  eso: 37.74, // eso
  fin: 40.00, // FIN
};

const FONDO = "#26201A";
const P: Pieza[] = [
  { e: "🏰", x: 540, y: 1060, s: 300 },
  { e: "🛁", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.medieval], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Sucios: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.medieval, T.mito], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🏰", x: 330, y: 1080, s: 170, d: T.medieval, mov: "late" },
        { e: "🤢", x: 750, y: 1080, s: 170, d: T.fatal },
      ]}
      bucle={{ d: T.final, hasta: T.mito, texto: "cuándo empezó el miedo al agua: al final" }}
    />
  );
};

export const E1Banospubli: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.mito, T.manos], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.mito, "es un mito"], [T.publicos, "baños públicos"], [T.paris, "en París"]]}
      piezas={[
        { e: "❌", x: 330, y: 1000, s: 135, d: T.mito, mov: "flota" },
        { e: "🛁", x: 750, y: 1000, s: 135, d: T.publicos, mov: "crece" },
        { e: "🇫🇷", x: 330, y: 1290, s: 135, d: T.paris, mov: "cae" },
        { e: "decenas de baños", x: 750, y: 1290, s: 101, d: T.decenas, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.decenas, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Higiene: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.manos, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.manos, "se lavaban las manos"], [T.jabones, "jabones de aceite"], [T.monasterios, "en los monasterios"]]}
      piezas={[
        { e: "🧼", x: 330, y: 1000, s: 150, d: T.manos, mov: "izq" },
        { e: "🧴", x: 750, y: 1000, s: 150, d: T.jabones, mov: "der" },
        { e: "⛪", x: 540, y: 1290, s: 150, d: T.monasterios, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.monasterios, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.monasterios, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Lapeste: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el miedo al agua?"], [T.peste, "las epidemias de peste"], [T.poros, "abría los poros"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🦠", x: 750, y: 1000, s: 150, d: T.peste },
        { e: "🕳️", x: 540, y: 1290, s: 150, d: T.poros, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.poros, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.poros+0.8, texto: "🛁 la Edad Media sí se bañaba" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
