import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/frioquema/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  rato: 2.62, // rato
  ardor: 3.75, // ardor
  final: 5.67, // final
  piel: 8.22, // piel
  sensores: 8.73, // sensores
  dolor: 13.60, // dolor
  alarma: 17.82, // alarma
  cristales: 21.67, // cristales
  celulas: 23.31, // células
  congelacion: 26.84, // congelación
  yp: 28.00, // ¿Y
  setenta: 29.67, // setenta
  segundos: 32.91, // segundos
  eso: 33.89, // eso
  fin: 35.64, // FIN
};

const FONDO = "#14202A";
const P: Pieza[] = [
  { e: "🥶", x: 540, y: 1060, s: 300 },
  { e: "🔥", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.rato], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Ardor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.rato, T.piel], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "⏱️", x: 330, y: 1080, s: 170, d: T.rato, mov: "late" },
        { e: "🔥", x: 750, y: 1080, s: 170, d: T.ardor },
      ]}
      bucle={{ d: T.final, hasta: T.piel, texto: "qué hace el hielo seco: al final" }}
    />
  );
};

export const E1Nerviosdel: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.piel, T.cristales], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.piel, "tu piel"], [T.sensores, "sensores para el frío"], [T.dolor, "los nervios del dolor"], [T.alarma, "la misma alarma"]]}
      piezas={[
        { e: "✋", x: 330, y: 1000, s: 135, d: T.piel, mov: "flota" },
        { e: "📡", x: 750, y: 1000, s: 135, d: T.sensores, mov: "crece" },
        { e: "⚡", x: 330, y: 1290, s: 135, d: T.dolor, mov: "cae" },
        { e: "🚨", x: 750, y: 1290, s: 135, d: T.alarma, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.alarma, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Cristales: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cristales, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cristales, "cristales de hielo"], [T.celulas, "rompen las células"], [T.congelacion, "quemadura por congelación"]]}
      piezas={[
        { e: "❄️", x: 330, y: 1000, s: 150, d: T.cristales, mov: "izq" },
        { e: "🧫", x: 750, y: 1000, s: 150, d: T.celulas, mov: "der" },
        { e: "🥶", x: 540, y: 1290, s: 150, d: T.congelacion, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.congelacion, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.congelacion, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Hieloseco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el hielo seco?"], [T.setenta, "setenta y ocho bajo cero"], [T.segundos, "en segundos"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "-78 °C", x: 750, y: 1000, s: 112, d: T.setenta, mov: "crece", txt: true, color: C.white },
        { e: "⏱️", x: 540, y: 1290, s: 150, d: T.segundos, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.segundos, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.segundos+0.8, texto: "🥶 el frío que arde" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
