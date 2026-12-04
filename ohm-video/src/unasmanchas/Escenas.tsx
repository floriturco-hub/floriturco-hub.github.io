import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/unasmanchas/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Leuconiquia puntiforme: manchas blancas por microtraumatismos en la matriz ungueal; queratinización anómala con aire atrapado. No es falta de calcio. Las uñas de las manos crecen ~3 mm al mes, así que la mancha tarda meses en salir.
export const T = {
  puntitos: 2.51, // puntitos
  blancos: 2.94, // blancos
  calcio: 5.53, // calcio
  final: 6.44, // final
  cuanto: 6.98, // cuánto
  desaparecer: 8.14, // desaparecer
  llaman: 9.20, // llaman
  leuconiquia: 9.60, // leuconiquia
  golpes: 12.07, // golpes
  base: 12.69, // base
  fabrica: 14.26, // fabrica
  matriz: 14.76, // matriz
  piel: 16.00, // piel
  golpeas: 17.94, // golpeas
  muerdes: 18.69, // muerdes
  dana: 20.44, // daña
  celulas: 21.49, // células
  atrapando: 23.27, // atrapando
  blancas: 24.95, // blancas
  semanas: 26.55, // semanas
  recuerdas: 27.86, // recuerdas
  yp: 28.66, // ¿Y
  crece: 30.33, // crece
  milimetros: 31.20, // milímetros
  mes: 31.86, // mes
  avanza: 33.16, // avanza
  cortarse: 33.82, // cortarse
  eso: 35.42, // eso
  fin: 36.87, // FIN
};

const FONDO = "#2A1E26";
const P: Pieza[] = [
  { e: "💅", x: 540, y: 1060, s: 300 },
  { e: "⚪", x: 700, y: 900, s: 80, mov: "late" },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.puntitos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.puntitos, T.llaman], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "💅", x: 540, y: 1060, s: 200, d: T.puntitos },
        { e: "🥛", x: 800, y: 1260, s: 120, d: T.calcio },
        { e: "❌", x: 800, y: 1260, s: 140, d: T.calcio+0.3 },
      ]}
      fx={[{ k: "destello", d: T.blancos, x: 540, y: 980, color: C.white }]}
      bucle={{ d: T.final, hasta: T.llaman, texto: "cuánto tarda una mancha en desaparecer: al final" }}
    />
  );
};

export const Golpes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.llaman, T.fabrica], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.llaman, "se llaman"], [T.leuconiquia, "leuconiquia"], [T.golpes, "casi siempre son pequeños golpes"], [T.base, "en la base de la uña"]]}
      piezas={[
        { e: "🔍", x: 540, y: 950, s: 140, d: T.leuconiquia },
        { e: "🔨", x: 340, y: 1180, s: 150, d: T.golpes, mov: "cae" },
        { e: "💅", x: 720, y: 1180, s: 150, d: T.base },
      ]}
      fx={[{ k: "destello", d: T.golpes, x: 540, y: 1180, color: C.yellow }]}
    />
  );
};

export const Matriz: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.fabrica, T.celulas], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.fabrica, "la uña se fabrica en la matriz"], [T.piel, "debajo de la piel"], [T.golpeas, "si te golpeas"], [T.muerdes, "o te muerdes las uñas"], [T.dana, "esa zona se daña un poco"]]}
      piezas={[
        { e: "🏭", x: 540, y: 950, s: 140, d: T.fabrica },
        { e: "👆", x: 540, y: 1150, s: 150, d: T.piel },
        { e: "🚪", x: 340, y: 1350, s: 110, d: T.golpeas },
        { e: "😬", x: 740, y: 1350, s: 110, d: T.muerdes },
      ]}
    />
  );
};

export const Aire: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.celulas, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.celulas, "las células se ordenan mal"], [T.atrapando, "atrapando aire"], [T.blancas, "por eso salen blancas"], [T.semanas, "el golpe pasó semanas antes"], [T.recuerdas, "y ya no lo recuerdas"]]}
      piezas={[
        { e: "🧱", x: 360, y: 1060, s: 150, d: T.celulas, mov: "gira" },
        { e: "🫧", x: 720, y: 1060, s: 150, d: T.atrapando, mov: "flota" },
        { e: "⚪", x: 540, y: 1260, s: 110, d: T.blancas, mov: "late" },
        { e: "🤷", x: 540, y: 1260, s: 130, d: T.recuerdas },
      ]}
      fx={[{ k: "particulas", d: T.atrapando, x: 720, y: 1060, color: C.white }]}
    />
  );
};

export const Crece: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y cuánto tarda?"], [T.crece, "la uña crece unos"], [T.milimetros, "tres milímetros al mes"], [T.avanza, "la mancha avanza hasta cortarse"], [T.cortarse, "en unos meses"]]}
      piezas={[
        { e: "💅", x: 360, y: 1100, s: 180, d: T.crece, mov: "sube" },
        { e: "3 mm", x: 740, y: 1000, s: 110, d: T.milimetros, mov: "crece", txt: true, color: C.yellow },
        { e: "✂️", x: 740, y: 1240, s: 140, d: T.cortarse, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.cortarse, x: 740, y: 1240, color: C.cyan }]}
      tarjeta={{ d: T.cortarse+0.9, texto: "✂️ sale sola, sin tratamiento" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
