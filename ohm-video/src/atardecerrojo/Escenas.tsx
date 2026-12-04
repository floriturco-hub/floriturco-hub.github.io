import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/atardecerrojo/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Dispersión de Rayleigh: las moléculas del aire dispersan mucho más la luz azul que la roja. Al atardecer la luz cruza mucha más atmósfera y pierde azules y verdes. Tras la erupción del Krakatoa (1883) hubo atardeceres intensamente rojos en medio mundo por los aerosoles volcánicos.
export const T = {
  mediodia: 2.11, // mediodía
  azul: 3.35, // azul
  pinta: 5.02, // pinta
  naranja: 5.38, // naranja
  final: 6.98, // final
  volcan: 8.51, // volcán
  espectaculares: 10.18, // espectaculares
  trae: 12.44, // trae
  colores: 13.31, // colores
  cruzar: 14.18, // cruzar
  moleculas: 15.20, // moléculas
  dispersan: 15.64, // dispersan
  roja: 17.67, // roja
  bajo: 19.71, // bajo
  muchisimo: 21.09, // muchísimo
  camino: 22.55, // camino
  pierde: 22.98, // pierde
  llegan: 25.31, // llegan
  yp: 28.36, // ¿Y
  lanzan: 29.45, // Lanzan
  polvo: 29.89, // polvo
  atmosfera: 31.42, // atmósfera
  krakatoa: 34.26, // Krakatoa
  n1883: 35.13, // 1883
  medio: 38.18, // medio
  eso: 39.20, // eso
  fin: 41.02, // FIN
};

const FONDO = "#2E1A14";
const P: Pieza[] = [
  { e: "🌇", x: 540, y: 1060, s: 320 },
  { e: "❓", x: 820, y: 860, s: 110 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.mediodia], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.mediodia, T.trae], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "☀️", x: 340, y: 940, s: 150, d: T.mediodia },
        { e: "🔵", x: 340, y: 1180, s: 110, d: T.azul },
        { e: "🌅", x: 740, y: 1060, s: 200, d: T.pinta },
        { e: "🔴", x: 740, y: 1290, s: 110, d: T.naranja },
      ]}
      bucle={{ d: T.final, hasta: T.trae, texto: "por qué tras un volcán hay atardeceres espectaculares: al final" }}
    />
  );
};

export const Rayleigh: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.trae, T.bajo], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.trae, "la luz del sol trae todos los colores"], [T.cruzar, "al cruzar el aire"], [T.dispersan, "las moléculas dispersan el azul"], [T.roja, "mucho más que la luz roja"]]}
      piezas={[
        { e: "☀️", x: 300, y: 1060, s: 150, d: T.trae },
        { e: "🌈", x: 540, y: 1060, s: 120, d: T.colores, mov: "der" },
        { e: "🔵", x: 760, y: 960, s: 90, d: T.dispersan, mov: "sube" },
        { e: "🔵", x: 820, y: 1080, s: 80, d: T.dispersan+0.2, mov: "izq" },
        { e: "🔴", x: 780, y: 1200, s: 100, d: T.roja, mov: "der" },
      ]}
      fx={[{ k: "particulas", d: T.dispersan, x: 760, y: 1040, color: C.cyan }]}
    />
  );
};

export const Camino: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.bajo, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.bajo, "al atardecer el sol está bajo"], [T.muchisimo, "y su luz cruza muchísimo aire"], [T.pierde, "pierde casi todo el azul y el verde"], [T.llegan, "solo llegan naranjas y rojos"]]}
      piezas={[
        { e: "🌍", x: 540, y: 1260, s: 260, d: T.bajo },
        { e: "🌅", x: 240, y: 1000, s: 120, d: T.bajo+0.3 },
        { e: "➡️", x: 540, y: 1000, s: 130, d: T.muchisimo, mov: "der" },
        { e: "🟠", x: 840, y: 1000, s: 100, d: T.llegan, mov: "late" },
      ]}
      fx={[{ k: "rayo", d: T.muchisimo, x: 540, y: 1000, color: C.orange }]}
    />
  );
};

export const Volcan: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y los volcanes?"], [T.lanzan, "lanzan polvo y gotitas"], [T.atmosfera, "muy alto en la atmósfera"], [T.krakatoa, "tras el Krakatoa, en 1883"], [T.medio, "atardeceres rojos en medio mundo"]]}
      piezas={[
        { e: "🌋", x: 340, y: 1080, s: 200, d: T.lanzan },
        { e: "💨", x: 340, y: 880, s: 120, d: T.polvo, mov: "sube" },
        { e: "1883", x: 760, y: 980, s: 110, d: T.n1883, mov: "crece", txt: true, color: C.yellow },
        { e: "🌇", x: 760, y: 1220, s: 170, d: T.medio, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.medio, x: 760, y: 1220, color: C.red }]}
      tarjeta={{ d: T.medio+0.6, texto: "🌋 el polvo volcánico tiñe el cielo" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
