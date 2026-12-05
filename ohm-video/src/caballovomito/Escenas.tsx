import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/caballovomito/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  estado: 3.85, // estado
  perro: 6.11, // perro
  final: 6.98, // final
  musculo: 12.29, // músculo
  potente: 13.46, // potente
  angulo: 19.27, // ángulo
  aplasta: 20.95, // aplasta
  reflejo: 24.73, // reflejo
  sentido: 28.36, // sentido
  galopar: 29.31, // galopar
  yp: 31.20, // ¿Y
  gases: 32.40, // gases
  mortales: 35.34, // mortales
  eso: 36.51, // eso
  fin: 38.62, // FIN
};

const FONDO = "#2A2014";
const P: Pieza[] = [
  { e: "🐴", x: 540, y: 1060, s: 300 },
  { e: "🤢", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.estado], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Sinsalida: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.estado, T.musculo], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🤢", x: 330, y: 1080, s: 170, d: T.estado, mov: "late" },
        { e: "🐶", x: 750, y: 1080, s: 170, d: T.perro },
      ]}
      bucle={{ d: T.final, hasta: T.musculo, texto: "por qué es peligroso: al final" }}
    />
  );
};

export const E1Uncierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.musculo, T.reflejo], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.musculo, "un músculo en anillo"], [T.potente, "muy potente"], [T.angulo, "con un ángulo"], [T.aplasta, "lo aplasta y lo cierra"]]}
      piezas={[
        { e: "💪", x: 330, y: 1000, s: 135, d: T.musculo, mov: "flota" },
        { e: "🔒", x: 750, y: 1000, s: 135, d: T.potente, mov: "crece" },
        { e: "📐", x: 330, y: 1290, s: 135, d: T.angulo, mov: "cae" },
        { e: "🗜️", x: 750, y: 1290, s: 135, d: T.aplasta, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.aplasta, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Unsolosent: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.reflejo, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.reflejo, "tampoco hay reflejo"], [T.sentido, "en un solo sentido"], [T.galopar, "al galopar"]]}
      piezas={[
        { e: "🧠", x: 330, y: 1000, s: 150, d: T.reflejo, mov: "izq" },
        { e: "➡️", x: 750, y: 1000, s: 150, d: T.sentido, mov: "der" },
        { e: "🐎", x: 540, y: 1290, s: 150, d: T.galopar, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.galopar, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.galopar, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Colicos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el peligro?"], [T.gases, "los gases quedan atrapados"], [T.mortales, "pueden ser mortales"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "💨", x: 750, y: 1000, s: 150, d: T.gases },
        { e: "⚠️", x: 540, y: 1290, s: 150, d: T.mortales, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.mortales, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.mortales+0.8, texto: "🐴 un estómago de ida" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
