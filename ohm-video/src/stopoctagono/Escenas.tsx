import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/stopoctagono/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  triangulos: 4.29, // triángulos
  lados: 7.05, // lados
  final: 8.00, // final
  veinte: 12.00, // veinte
  ingenieros: 12.73, // ingenieros
  peligro: 16.80, // peligro
  tren: 19.56, // tren
  detenerse: 23.78, // detenerse
  detras: 26.21, // detrás
  nieve: 27.56, // nieve
  yp: 29.67, // ¿Y
  roja: 31.71, // roja
  sol: 33.24, // sol
  eso: 34.07, // eso
  fin: 36.29, // FIN
};

const FONDO = "#2A1414";
const P: Pieza[] = [
  { e: "🛑", x: 540, y: 1060, s: 300 },
  { e: "8️⃣", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.triangulos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Ocholados: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.triangulos, T.veinte], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🔺", x: 330, y: 1080, s: 170, d: T.triangulos, mov: "late" },
        { e: "🛑", x: 750, y: 1080, s: 170, d: T.lados },
      ]}
      bucle={{ d: T.final, hasta: T.veinte, texto: "por qué era amarilla: al final" }}
    />
  );
};

export const E1Maslados: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.veinte, T.tren], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.veinte, "en los años veinte"], [T.ingenieros, "los ingenieros de tráfico"], [T.peligro, "más peligro"]]}
      piezas={[
        { e: "1920", x: 330, y: 1000, s: 112, d: T.veinte, mov: "crece", txt: true, color: C.yellow },
        { e: "👷", x: 750, y: 1000, s: 150, d: T.ingenieros, mov: "crece" },
        { e: "⚠️", x: 540, y: 1290, s: 150, d: T.peligro, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.peligro, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Laordenmas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.tren, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.tren, "los cruces de tren"], [T.detenerse, "detenerse"], [T.detras, "la reconoces por detrás"], [T.nieve, "la reconoces con nieve"]]}
      piezas={[
        { e: "🚂", x: 330, y: 1000, s: 135, d: T.tren, mov: "sube" },
        { e: "🛑", x: 750, y: 1000, s: 135, d: T.detenerse, mov: "izq" },
        { e: "🔙", x: 330, y: 1290, s: 135, d: T.detras, mov: "der" },
        { e: "❄️", x: 750, y: 1290, s: 135, d: T.nieve, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.nieve, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.nieve, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Pinturaroj: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el amarillo?"], [T.roja, "una pintura roja"], [T.sol, "se desvanecía con el sol"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🔴", x: 750, y: 1000, s: 150, d: T.roja },
        { e: "☀️", x: 540, y: 1290, s: 150, d: T.sol, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.sol, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.sol+0.8, texto: "🛑 una forma que se lee sola" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
