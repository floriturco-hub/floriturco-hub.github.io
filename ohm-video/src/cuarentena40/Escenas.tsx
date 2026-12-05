import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cuarentena40/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  aislan: 1.96, // aíslan
  semanas: 3.06, // semanas
  final: 5.96, // final
  peste: 10.33, // peste
  ragusa: 11.71, // Ragusa
  barcos: 12.87, // barcos
  treinta: 14.40, // treinta
  venecia: 16.66, // Venecia
  giorni: 21.67, // giorni
  pulgas: 27.31, // pulgas
  funcionaba: 29.56, // funcionaba
  yp: 30.55, // ¿Y
  medico: 32.58, // médico
  religioso: 34.26, // religioso
  eso: 37.45, // eso
  fin: 39.05, // FIN
};

const FONDO = "#1E1E2A";
const P: Pieza[] = [
  { e: "⛵", x: 540, y: 1060, s: 300 },
  { e: "4️⃣", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.aislan], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Semanas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.aislan, T.peste], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🏠", x: 330, y: 1080, s: 170, d: T.aislan, mov: "late" },
        { e: "🗓️", x: 750, y: 1080, s: 170, d: T.semanas },
      ]}
      bucle={{ d: T.final, hasta: T.peste, texto: "por qué justo 40: al final" }}
    />
  );
};

export const E1Lapesteneg: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.peste, T.venecia], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.peste, "durante la peste negra"], [T.ragusa, "la ciudad de Ragusa"], [T.barcos, "los barcos esperaban"], [T.treinta, "treinta días"]]}
      piezas={[
        { e: "☠️", x: 330, y: 1000, s: 135, d: T.peste, mov: "flota" },
        { e: "🏰", x: 750, y: 1000, s: 135, d: T.ragusa, mov: "crece" },
        { e: "⛵", x: 330, y: 1290, s: 135, d: T.barcos, mov: "cae" },
        { e: "30 días", x: 750, y: 1290, s: 101, d: T.treinta, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.treinta, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E240dias: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.venecia, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.venecia, "Venecia lo copió"], [T.giorni, "40 días: quaranta giorni"], [T.pulgas, "no sabían de pulgas"], [T.funcionaba, "pero funcionaba"]]}
      piezas={[
        { e: "🛶", x: 330, y: 1000, s: 135, d: T.venecia, mov: "izq" },
        { e: "quaranta giorni", x: 750, y: 1000, s: 101, d: T.giorni, mov: "crece", txt: true, color: C.cyan },
        { e: "🐀", x: 330, y: 1290, s: 135, d: T.pulgas, mov: "gira" },
        { e: "✅", x: 750, y: 1290, s: 135, d: T.funcionaba, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.funcionaba, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.funcionaba, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Numerosagr: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y por qué 40?"], [T.medico, "no hay motivo médico"], [T.religioso, "era un número religioso"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🚫", x: 750, y: 1000, s: 150, d: T.medico, mov: "flota" },
        { e: "✝️", x: 540, y: 1290, s: 150, d: T.religioso, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.religioso, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.religioso+0.8, texto: "⛵ 40 días en el puerto" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
