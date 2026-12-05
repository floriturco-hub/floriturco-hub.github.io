import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pielorgano/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  higado: 2.69, // hígado
  pulmones: 3.49, // pulmones
  final: 4.51, // final
  piel: 8.29, // piel
  kilos: 10.54, // kilos
  cuadrados: 13.16, // cuadrados
  sabana: 14.26, // sábana
  muertas: 16.58, // muertas
  microbios: 18.18, // microbios
  nervios: 20.44, // nervios
  vitamina: 25.02, // vitamina
  yp: 28.14, // ¿Y
  parpados: 29.38, // párpados
  plantas: 31.56, // plantas
  eso: 33.71, // eso
  fin: 36.00, // FIN
};

const FONDO = "#2A1E18";
const P: Pieza[] = [
  { e: "🧍", x: 540, y: 1060, s: 300 },
  { e: "📏", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.higado], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Adivina: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.higado, T.piel], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🫀", x: 330, y: 1080, s: 170, d: T.higado, mov: "late" },
        { e: "🫁", x: 750, y: 1080, s: 170, d: T.pulmones },
      ]}
      bucle={{ d: T.final, hasta: T.piel, texto: "dónde es más fina: al final" }}
    />
  );
};

export const E1Lapiel: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.piel, T.muertas], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.piel, "es la piel"], [T.kilos, "pesa cuatro kilos"], [T.cuadrados, "dos metros cuadrados"], [T.sabana, "como una sábana"]]}
      piezas={[
        { e: "🧍", x: 330, y: 1000, s: 135, d: T.piel, mov: "flota" },
        { e: "4 kg", x: 750, y: 1000, s: 101, d: T.kilos, mov: "crece", txt: true, color: C.yellow },
        { e: "2 m²", x: 330, y: 1290, s: 101, d: T.cuadrados, mov: "crece", txt: true, color: C.yellow },
        { e: "🛏️", x: 750, y: 1290, s: 135, d: T.sabana, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.sabana, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Capas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.muertas, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.muertas, "células muertas"], [T.microbios, "frena los microbios"], [T.nervios, "vasos y nervios"], [T.vitamina, "fabrica vitamina D"]]}
      piezas={[
        { e: "💀", x: 330, y: 1000, s: 135, d: T.muertas, mov: "izq" },
        { e: "🦠", x: 750, y: 1000, s: 135, d: T.microbios, mov: "der" },
        { e: "⚡", x: 330, y: 1290, s: 135, d: T.nervios, mov: "gira" },
        { e: "☀️", x: 750, y: 1290, s: 135, d: T.vitamina, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.vitamina, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.vitamina, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elgrosor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el grosor?"], [T.parpados, "en los párpados"], [T.plantas, "en las plantas de los pies"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "👁️", x: 750, y: 1000, s: 150, d: T.parpados, mov: "flota" },
        { e: "🦶", x: 540, y: 1290, s: 150, d: T.plantas, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.plantas, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.plantas+0.8, texto: "🧍 dos metros de piel" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
