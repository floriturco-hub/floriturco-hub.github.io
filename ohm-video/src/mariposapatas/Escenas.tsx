import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/mariposapatas/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  posa: 3.71, // posa
  dulce: 5.93, // dulce
  final: 7.78, // final
  receptores: 12.29, // receptores
  patas: 13.60, // patas
  cerdas: 14.58, // cerdas
  azucares: 17.53, // azúcares
  desenrollan: 20.66, // desenrollan
  pajita: 22.76, // pajita
  rapida: 25.24, // rápida
  yp: 27.64, // ¿Y
  golpean: 29.42, // golpean
  orugas: 34.62, // orugas
  eso: 36.80, // eso
  fin: 38.98, // FIN
};

const FONDO = "#2A1A2A";
const P: Pieza[] = [
  { e: "🦋", x: 540, y: 1060, s: 300 },
  { e: "🦶", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.posa], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Antesdepro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.posa, T.receptores], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🌸", x: 330, y: 1080, s: 170, d: T.posa, mov: "late" },
        { e: "🍯", x: 750, y: 1080, s: 170, d: T.dulce },
      ]}
      bucle={{ d: T.final, hasta: T.receptores, texto: "por qué tamborilean: al final" }}
    />
  );
};

export const E1Gustoenlas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.receptores, T.desenrollan], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.receptores, "receptores del gusto"], [T.patas, "en las patas"], [T.cerdas, "en cerdas diminutas"], [T.azucares, "detectan azúcares"]]}
      piezas={[
        { e: "👅", x: 330, y: 1000, s: 135, d: T.receptores, mov: "flota" },
        { e: "🦶", x: 750, y: 1000, s: 135, d: T.patas, mov: "crece" },
        { e: "🪮", x: 330, y: 1290, s: 135, d: T.cerdas, mov: "cae" },
        { e: "🍬", x: 750, y: 1290, s: 135, d: T.azucares, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.azucares, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Latrompa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.desenrollan, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.desenrollan, "desenrollan la trompa"], [T.pajita, "larga como una pajita"], [T.rapida, "una forma rápida"]]}
      piezas={[
        { e: "🌀", x: 330, y: 1000, s: 150, d: T.desenrollan, mov: "izq" },
        { e: "🥤", x: 750, y: 1000, s: 150, d: T.pajita, mov: "der" },
        { e: "⚡", x: 540, y: 1290, s: 150, d: T.rapida, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.rapida, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.rapida, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Eltamboril: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el tamborileo?"], [T.golpean, "golpean las hojas"], [T.orugas, "eligen la planta de sus orugas"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🥁", x: 750, y: 1000, s: 150, d: T.golpean },
        { e: "🐛", x: 540, y: 1290, s: 150, d: T.orugas, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.orugas, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.orugas+0.8, texto: "🦋 lenguas en los pies" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
