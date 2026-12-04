import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/plutonplaneta/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Plutón: planeta desde 1930 hasta 2006; el hallazgo de Eris (2005) obligó a definir "planeta" (UAI, 2006: órbita al Sol, equilibrio hidrostático y órbita despejada). New Horizons (2015): Tombaugh Regio, glaciar de nitrógeno con forma de corazón, y montañas de hielo de agua.
export const T = {
  noveno: 2.40, // noveno
  degradaron: 4.58, // degradaron
  final: 5.82, // final
  empezo: 9.53, // empezó
  eris: 11.78, // Eris
  decimo: 16.14, // décimo
  definir: 17.67, // definir
  union: 19.60, // Unión
  girar: 22.55, // girar
  redondo: 24.36, // redondo
  limpiado: 25.31, // limpiado
  comparte: 27.86, // comparte
  enano: 31.93, // enano
  yp: 32.73, // ¿Y
  horizons: 33.89, // Horizons
  corazon: 37.02, // corazón
  montanas: 37.67, // montañas
  eso: 39.13, // eso
  fin: 41.09, // FIN
};

const FONDO = "#16162C";
const P: Pieza[] = [
  { e: "🪐", x: 540, y: 1060, s: 300 },
  { e: "💔", x: 820, y: 880, s: 120 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.noveno], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.noveno, T.empezo], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "9", x: 340, y: 1060, s: 220, d: T.noveno, mov: "crece", txt: true, color: C.yellow },
        { e: "🪐", x: 740, y: 1060, s: 220, d: T.noveno+0.5 },
        { e: "⬇️", x: 740, y: 1300, s: 120, d: T.degradaron, mov: "cae" },
      ]}
      fx={[{ k: "onda", d: T.degradaron, x: 740, y: 1060, color: C.red }]}
      bucle={{ d: T.final, hasta: T.empezo, texto: "qué encontró la sonda que llegó en 2015: al final" }}
    />
  );
};

export const Eris: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.empezo, T.union], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.empezo, "en 2005 descubrieron Eris"], [T.eris+0.8, "casi del tamaño de Plutón"], [T.decimo, "¿décimo planeta?"], [T.definir, "había que definir qué es un planeta"]]}
      piezas={[
        { e: "🔭", x: 300, y: 1000, s: 140, d: T.empezo },
        { e: "⚪", x: 480, y: 1060, s: 150, d: T.eris },
        { e: "⚪", x: 680, y: 1060, s: 140, d: T.eris+0.6 },
        { e: "10", x: 820, y: 900, s: 110, d: T.decimo, h: T.definir, txt: true, color: C.yellow },
        { e: "❓", x: 820, y: 900, s: 130, d: T.definir, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.eris, x: 480, y: 1060, color: C.cyan }]}
    />
  );
};

export const Reglas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.union, T.comparte], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.union, "la Unión Astronómica Internacional decidió"], [T.girar, "1. girar alrededor del Sol"], [T.redondo, "2. ser redondo"], [T.limpiado, "3. haber limpiado su órbita"]]}
      piezas={[
        { e: "☀️", x: 540, y: 1000, s: 160, d: T.girar, mov: "gira" },
        { e: "✅", x: 300, y: 1260, s: 110, d: T.girar+0.5 },
        { e: "✅", x: 540, y: 1260, s: 110, d: T.redondo },
        { e: "❌", x: 780, y: 1260, s: 110, d: T.limpiado+0.8 },
      ]}
      fx={[{ k: "onda", d: T.limpiado+0.8, x: 780, y: 1260, color: C.red }]}
    />
  );
};

export const Enano: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.comparte, T.yp], [1, 1.05])}
      fondo={FONDO}
      golpe={T.enano}
      titulos={[[T.comparte, "comparte su zona con miles de cuerpos helados"], [T.enano, "pasó a ser planeta enano"]]}
      piezas={[
        { e: "🪐", x: 540, y: 1040, s: 200, d: T.comparte },
        { e: "🧊", x: 320, y: 920, s: 80, d: T.comparte+0.3, mov: "flota" },
        { e: "🧊", x: 760, y: 940, s: 80, d: T.comparte+0.5, mov: "flota" },
        { e: "🧊", x: 360, y: 1200, s: 80, d: T.comparte+0.7, mov: "flota" },
        { e: "🧊", x: 740, y: 1220, s: 80, d: T.comparte+0.9, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.enano, x: 540, y: 1040, color: C.orange }]}
    />
  );
};

export const Sonda: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la sonda?"], [T.horizons, "New Horizons descubrió"], [T.corazon, "un glaciar con forma de corazón"], [T.montanas, "y montañas de hielo"]]}
      piezas={[
        { e: "🛰️", x: 320, y: 960, s: 160, d: T.horizons, mov: "der" },
        { e: "🤍", x: 620, y: 1100, s: 240, d: T.corazon, mov: "late" },
        { e: "🏔️", x: 820, y: 1280, s: 120, d: T.montanas, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.corazon, x: 620, y: 1100, color: C.white, r: 220 }]}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
