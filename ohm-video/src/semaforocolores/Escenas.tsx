import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/semaforocolores/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  amarillo: 2.98, // amarillo
  planeta: 5.16, // planeta
  final: 6.14, // final
  trenes: 9.74, // trenes
  cuarenta: 11.49, // cuarenta
  precaucion: 15.35, // precaución
  blanco: 16.22, // blanco
  estrella: 19.05, // estrella
  cristal: 20.44, // cristal
  accidentes: 23.20, // accidentes
  lejos: 29.24, // lejos
  yp: 29.91, // ¿Y
  gas: 31.56, // gas
  londres: 32.04, // Londres
  exploto: 34.47, // explotó
  eso: 36.29, // eso
  fin: 38.26, // FIN
};

const FONDO = "#1A1A1E";
const P: Pieza[] = [
  { e: "🚦", x: 540, y: 1060, s: 300 },
  { e: "🔴", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.amarillo], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Rojoamaril: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.amarillo, T.trenes], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🟡", x: 330, y: 1080, s: 170, d: T.amarillo, mov: "late" },
        { e: "🌍", x: 750, y: 1080, s: 170, d: T.planeta },
      ]}
      bucle={{ d: T.final, hasta: T.trenes, texto: "qué le pasó al primero: al final" }}
    />
  );
};

export const E1Lostrenes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.trenes, T.estrella], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.trenes, "vienen de los trenes"], [T.cuarenta, "hacia 1840"], [T.precaucion, "verde para precaución"], [T.blanco, "blanco para seguir"]]}
      piezas={[
        { e: "🚂", x: 330, y: 1000, s: 135, d: T.trenes, mov: "flota" },
        { e: "📅", x: 750, y: 1000, s: 135, d: T.cuarenta, mov: "crece" },
        { e: "🟢", x: 330, y: 1290, s: 135, d: T.precaucion, mov: "cae" },
        { e: "⚪", x: 750, y: 1290, s: 135, d: T.blanco, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.blanco, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Laluzblanc: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.estrella, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.estrella, "o una estrella"], [T.cristal, "un cristal rojo"], [T.accidentes, "varios accidentes"], [T.lejos, "se ve de lejos"]]}
      piezas={[
        { e: "⭐", x: 330, y: 1000, s: 135, d: T.estrella, mov: "izq" },
        { e: "🔴", x: 750, y: 1000, s: 135, d: T.cristal, mov: "der" },
        { e: "💥", x: 330, y: 1290, s: 135, d: T.accidentes, mov: "gira" },
        { e: "🔭", x: 750, y: 1290, s: 135, d: T.lejos, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.lejos, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.lejos, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elprimero: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el primero?"], [T.gas, "funcionaba con gas"], [T.londres, "en Londres"], [T.exploto, "explotó un mes después"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🔥", x: 750, y: 1000, s: 135, d: T.gas, mov: "flota" },
        { e: "🇬🇧", x: 330, y: 1290, s: 135, d: T.londres, mov: "crece" },
        { e: "💥", x: 750, y: 1290, s: 135, d: T.exploto, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.exploto, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.exploto+0.8, texto: "🚦 colores de tren" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
