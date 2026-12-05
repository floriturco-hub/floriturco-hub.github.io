import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/airbagrapido/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  choque: 2.62, // choque
  parpadear: 5.53, // parpadear
  final: 6.62, // final
  sensores: 9.78, // sensores
  senal: 12.87, // señal
  quimica: 15.93, // química
  nitrogeno: 20.07, // nitrógeno
  treinta: 22.55, // treinta
  doscientos: 24.22, // doscientos
  tablero: 27.93, // tablero
  yp: 28.80, // ¿Y
  agujeros: 31.13, // agujeros
  suavemente: 34.40, // suavemente
  eso: 36.44, // eso
  fin: 38.47, // FIN
};

const FONDO = "#2A1A1A";
const P: Pieza[] = [
  { e: "🚗", x: 540, y: 1060, s: 300 },
  { e: "🎈", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.choque], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Antesdepar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.choque, T.sensores], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "💥", x: 330, y: 1080, s: 170, d: T.choque, mov: "late" },
        { e: "👁️", x: 750, y: 1080, s: 170, d: T.parpadear },
      ]}
      bucle={{ d: T.final, hasta: T.sensores, texto: "por qué se desinfla: al final" }}
    />
  );
};

export const E1Sensores: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.sensores, T.treinta], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.sensores, "unos sensores detectan el choque"], [T.senal, "mandan una señal"], [T.quimica, "enciende una carga química"], [T.nitrogeno, "que produce nitrógeno"]]}
      piezas={[
        { e: "📡", x: 330, y: 1000, s: 135, d: T.sensores, mov: "flota" },
        { e: "⚡", x: 750, y: 1000, s: 135, d: T.senal, mov: "crece" },
        { e: "🧪", x: 330, y: 1290, s: 135, d: T.quimica, mov: "cae" },
        { e: "N₂", x: 750, y: 1290, s: 101, d: T.nitrogeno, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.nitrogeno, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E230milisegu: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.treinta, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.treinta, "en 30 milisegundos"], [T.doscientos, "a más de 200 km/h"], [T.tablero, "nunca pies en el tablero"]]}
      piezas={[
        { e: "30 ms", x: 330, y: 1000, s: 112, d: T.treinta, mov: "crece", txt: true, color: C.cyan },
        { e: "200 km/h", x: 750, y: 1000, s: 112, d: T.doscientos, mov: "crece", txt: true, color: C.cyan },
        { e: "🦶", x: 540, y: 1290, s: 150, d: T.tablero, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.tablero, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.tablero, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Agujeros: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y por qué se desinfla?"], [T.agujeros, "la bolsa tiene agujeros"], [T.suavemente, "te frena suavemente"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🕳️", x: 750, y: 1000, s: 150, d: T.agujeros },
        { e: "🤲", x: 540, y: 1290, s: 150, d: T.suavemente, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.suavemente, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.suavemente+0.8, texto: "🎈 se infla y se vacía a propósito" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
