import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/arbolviejo/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  pino: 1.96, // pino
  california: 3.64, // California
  final: 4.87, // final
  matusalen: 8.58, // Matusalén
  cuatro: 10.11, // cuatro
  piramides: 14.54, // pirámides
  secreta: 17.24, // secreta
  tres: 19.42, // tres
  frio: 20.80, // frío
  lentisimo: 23.24, // lentísimo
  resina: 25.34, // resina
  yp: 27.93, // ¿Y
  sesenta: 29.89, // sesenta
  estudiante: 30.91, // estudiante
  anillos: 34.15, // anillos
  eso: 34.98, // eso
  fin: 37.53, // FIN
};

const FONDO = "#1E2418";
const P: Pieza[] = [
  { e: "🌲", x: 540, y: 1060, s: 300 },
  { e: "⏳", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.pino], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Unpino: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.pino, T.matusalen], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🌲", x: 330, y: 1080, s: 170, d: T.pino, mov: "late" },
        { e: "🏔️", x: 750, y: 1080, s: 170, d: T.california },
      ]}
      bucle={{ d: T.final, hasta: T.matusalen, texto: "qué le pasó a uno más viejo: al final" }}
    />
  );
};

export const E1Matusalen: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.matusalen, T.tres], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.matusalen, "se llama Matusalén"], [T.cuatro, "4.850 años"], [T.piramides, "las pirámides"], [T.secreta, "ubicación secreta"]]}
      piezas={[
        { e: "🌲", x: 330, y: 1000, s: 135, d: T.matusalen, mov: "flota" },
        { e: "4850 años", x: 750, y: 1000, s: 101, d: T.cuatro, mov: "crece", txt: true, color: C.yellow },
        { e: "🔺", x: 330, y: 1290, s: 135, d: T.piramides, mov: "cae" },
        { e: "🤫", x: 750, y: 1290, s: 135, d: T.secreta, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.secreta, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Vidalenta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.tres, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.tres, "a más de tres mil metros"], [T.frio, "frío y viento"], [T.lentisimo, "crece lentísimo"], [T.resina, "madera con resina"]]}
      piezas={[
        { e: "3000 m", x: 330, y: 1000, s: 101, d: T.tres, mov: "crece", txt: true, color: C.cyan },
        { e: "❄️", x: 750, y: 1000, s: 135, d: T.frio, mov: "der" },
        { e: "🐌", x: 330, y: 1290, s: 135, d: T.lentisimo, mov: "gira" },
        { e: "🍯", x: 750, y: 1290, s: 135, d: T.resina, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.resina, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.resina, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Eltalado: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el más viejo?"], [T.sesenta, "en 1964"], [T.estudiante, "un estudiante"], [T.anillos, "contar sus anillos"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "📅", x: 750, y: 1000, s: 135, d: T.sesenta, mov: "flota" },
        { e: "🧑‍🎓", x: 330, y: 1290, s: 135, d: T.estudiante, mov: "crece" },
        { e: "🪵", x: 750, y: 1290, s: 135, d: T.anillos, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.anillos, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.anillos+0.8, texto: "🌲 el abuelo del mundo" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
