import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/maraton42/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Maratón: la leyenda de Fidípides explica ~40 km (primeros maratones olímpicos); en Londres 1908 el recorrido del castillo de Windsor al estadio midió 42,195 km, distancia fijada por la IAAF en 1921. Se cuenta que fue por la salida ante el castillo y la meta ante el palco real.
export const T = {
  leyenda: 2.91, // leyenda
  griego: 5.60, // griego
  final: 6.58, // final
  batalla: 10.04, // batalla
  cuarenta: 12.73, // cuarenta
  atenas: 13.89, // Atenas
  olimpicos: 16.36, // olímpicos
  londres: 18.04, // Londres
  windsor: 21.75, // Windsor
  estadio: 22.66, // estadio
  noventa: 26.04, // noventa
  yp: 27.51, // ¿Y
  salida: 29.53, // salida
  castillo: 30.84, // castillo
  palco: 32.36, // palco
  eso: 33.45, // eso
  fin: 36.00, // FIN
};

const FONDO = "#1E2A20";
const P: Pieza[] = [
  { e: "🏃", x: 540, y: 1060, s: 300 },
  { e: "42", x: 820, y: 870, s: 130, txt: true, color: C.yellow },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.leyenda], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.leyenda, T.batalla], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "📜", x: 340, y: 1060, s: 180, d: T.leyenda },
        { e: "🏃", x: 740, y: 1060, s: 200, d: T.griego, mov: "der" },
        { e: "🏛️", x: 740, y: 1300, s: 110, d: T.griego+0.4 },
      ]}
      bucle={{ d: T.final, hasta: T.batalla, texto: "por qué se añadieron dos kilómetros extra: al final" }}
    />
  );
};

export const Leyenda: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.batalla, T.londres], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.batalla, "tras la batalla de Maratón"], [T.cuarenta, "un mensajero habría corrido unos 40 km"], [T.atenas, "hasta Atenas"], [T.olimpicos, "así medían los primeros maratones olímpicos"]]}
      piezas={[
        { e: "⚔️", x: 300, y: 1000, s: 140, d: T.batalla },
        { e: "🏃", x: 540, y: 1000, s: 140, d: T.cuarenta, mov: "der" },
        { e: "🏛️", x: 780, y: 1000, s: 140, d: T.atenas },
        { e: "40 km", x: 540, y: 1250, s: 110, d: T.cuarenta+0.4, mov: "crece", txt: true, color: C.yellow },
        { e: "🏅", x: 820, y: 1260, s: 110, d: T.olimpicos },
      ]}
      fx={[{ k: "destello", d: T.atenas, x: 780, y: 1000, color: C.orange }]}
    />
  );
};

export const Londres: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.londres, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.londres, "Londres, 1908"], [T.windsor, "del castillo de Windsor..."], [T.estadio, "...al estadio"], [T.noventa, "42 km y 195 metros"]]}
      piezas={[
        { e: "🏰", x: 300, y: 1000, s: 160, d: T.windsor },
        { e: "➡️", x: 540, y: 1000, s: 110, d: T.estadio-0.3, mov: "der" },
        { e: "🏟️", x: 780, y: 1000, s: 160, d: T.estadio },
        { e: "42,195 km", x: 540, y: 1260, s: 100, d: T.noventa, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.noventa, x: 540, y: 1260, color: C.yellow, r: 200 }]}
    />
  );
};

export const Palco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el extra?"], [T.salida, "para que la salida estuviera frente al castillo"], [T.palco, "y la meta ante el palco real"]]}
      piezas={[
        { e: "🏰", x: 340, y: 1040, s: 180, d: T.salida },
        { e: "👑", x: 740, y: 1040, s: 180, d: T.palco, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.palco, x: 740, y: 1040, color: C.yellow }]}
      tarjeta={{ d: T.palco+0.8, texto: "👑 se cuenta que fue por la familia real" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
