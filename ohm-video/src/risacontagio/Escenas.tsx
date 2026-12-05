import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/risacontagio/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  reir: 2.98, // reír
  sonrisa: 4.91, // sonrisa
  final: 6.04, // final
  cerebro: 10.69, // cerebro
  musculos: 12.65, // músculos
  cara: 13.24, // cara
  treinta: 16.58, // treinta
  social: 21.09, // social
  chimpances: 25.67, // chimpancés
  yp: 27.66, // ¿Y
  experimentos: 30.36, // experimentos
  gracioso: 32.40, // gracioso
  eso: 33.93, // eso
  fin: 35.34, // FIN
};

const FONDO = "#2A2414";
const P: Pieza[] = [
  { e: "😂", x: 540, y: 1060, s: 300 },
  { e: "🦠", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.reir], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Seescapa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.reir, T.cerebro], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "😂", x: 330, y: 1080, s: 170, d: T.reir, mov: "late" },
        { e: "😊", x: 750, y: 1080, s: 170, d: T.sonrisa },
      ]}
      bucle={{ d: T.final, hasta: T.cerebro, texto: "por qué las risas grabadas: al final" }}
    />
  );
};

export const E1Elcerebroi: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cerebro, T.treinta], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cerebro, "en tu cerebro"], [T.musculos, "tus propios músculos"], [T.cara, "de la cara"]]}
      piezas={[
        { e: "🧠", x: 330, y: 1000, s: 150, d: T.cerebro, mov: "flota" },
        { e: "💪", x: 750, y: 1000, s: 150, d: T.musculos, mov: "crece" },
        { e: "😄", x: 540, y: 1290, s: 150, d: T.cara, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.cara, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Senalsocia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.treinta, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.treinta, "más con otros"], [T.social, "una señal social"], [T.chimpances, "ratas y chimpancés"]]}
      piezas={[
        { e: "30 veces", x: 330, y: 1000, s: 112, d: T.treinta, mov: "crece", txt: true, color: C.cyan },
        { e: "🤝", x: 750, y: 1000, s: 150, d: T.social, mov: "izq" },
        { e: "🐒", x: 540, y: 1290, s: 150, d: T.chimpances, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.chimpances, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.chimpances, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Risasgraba: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y las risas grabadas?"], [T.experimentos, "los experimentos"], [T.gracioso, "parece más gracioso"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🔬", x: 750, y: 1000, s: 150, d: T.experimentos, mov: "late" },
        { e: "🤣", x: 540, y: 1290, s: 150, d: T.gracioso },
      ]}
      fx={[{ k: "destello", d: T.gracioso, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.gracioso+0.8, texto: "😂 un contagio alegre" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
