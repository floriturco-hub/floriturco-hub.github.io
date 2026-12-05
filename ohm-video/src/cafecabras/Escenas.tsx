import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cafecabras/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  etiopia: 3.46, // Etiopía
  kaldi: 5.16, // Kaldi
  final: 8.07, // final
  saltaban: 11.71, // saltaban
  rojos: 14.40, // rojos
  energia: 18.14, // energía
  cafeto: 20.73, // cafeto
  cafeina: 22.55, // cafeína
  cansancio: 24.44, // cansancio
  insecticida: 26.33, // insecticida
  yemen: 28.58, // Yemen
  yp: 30.69, // ¿Y
  fuego: 33.16, // fuego
  aroma: 34.84, // aroma
  eso: 37.16, // eso
  fin: 39.64, // FIN
};

const FONDO = "#2A1A10";
const P: Pieza[] = [
  { e: "☕", x: 540, y: 1060, s: 300 },
  { e: "🐐", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.etiopia], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Kaldi: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.etiopia, T.saltaban], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🇪🇹", x: 330, y: 1080, s: 170, d: T.etiopia, mov: "late" },
        { e: "🧔", x: 750, y: 1080, s: 170, d: T.kaldi },
      ]}
      bucle={{ d: T.final, hasta: T.saltaban, texto: "qué hicieron los monjes: al final" }}
    />
  );
};

export const E1Cabrasloca: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.saltaban, T.cafeto], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.saltaban, "sus cabras saltaban"], [T.rojos, "unos frutos rojos"], [T.energia, "lleno de energía"]]}
      piezas={[
        { e: "🐐", x: 330, y: 1000, s: 150, d: T.saltaban, mov: "flota" },
        { e: "🍒", x: 750, y: 1000, s: 150, d: T.rojos, mov: "crece" },
        { e: "⚡", x: 540, y: 1290, s: 150, d: T.energia, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.energia, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Lacafeina: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cafeto, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cafeto, "las cerezas del cafeto"], [T.cafeina, "contienen cafeína"], [T.cansancio, "las señales de cansancio"], [T.insecticida, "un insecticida natural"], [T.yemen, "pasó a Yemen"]]}
      piezas={[
        { e: "🌱", x: 290, y: 1000, s: 120, d: T.cafeto, mov: "sube" },
        { e: "☕", x: 540, y: 1000, s: 120, d: T.cafeina, mov: "izq" },
        { e: "😴", x: 790, y: 1000, s: 120, d: T.cansancio, mov: "der" },
        { e: "🐛", x: 400, y: 1290, s: 120, d: T.insecticida, mov: "gira" },
        { e: "🇾🇪", x: 680, y: 1290, s: 120, d: T.yemen, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.yemen, x: 680, y: 1290, color: C.cyan }, { k: "particulas", d: T.yemen, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elaroma: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y los monjes?"], [T.fuego, "los tiraron al fuego"], [T.aroma, "el aroma del tostado"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🔥", x: 750, y: 1000, s: 150, d: T.fuego, mov: "flota" },
        { e: "☕", x: 540, y: 1290, s: 150, d: T.aroma, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.aroma, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.aroma+0.8, texto: "☕ un descubrimiento de cabras" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
