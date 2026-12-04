import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/mariposasestomago/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Mariposas en el estómago: respuesta de lucha o huida; la adrenalina desvía sangre del aparato digestivo a músculos, corazón y pulmones; cambia la motilidad gástrica; sistema nervioso entérico; el estrés acelera el intestino.
export const T = {
  pones: 1.96, // pones
  cosquilleo: 5.09, // cosquilleo
  final: 6.91, // final
  lucha: 10.69, // lucha
  adrenalina: 14.33, // adrenalina
  desvia: 16.47, // desvía
  musculos: 18.69, // músculos
  contrae: 22.91, // contrae
  aleteo: 25.56, // aleteo
  intestino: 27.49, // intestino
  neuronas: 28.95, // neuronas
  yp: 30.91, // ¿Y
  estres: 32.51, // estrés
  acelerarse: 33.96, // acelerarse
  eso: 36.07, // eso
  fin: 38.18, // FIN
};

const FONDO = "#2A1830";
const P: Pieza[] = [
  { e: "🦋", x: 420, y: 980, s: 200 },
  { e: "🦋", x: 680, y: 1120, s: 160 },
  { e: "😳", x: 540, y: 1260, s: 140 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.pones], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.pones, T.lucha], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "😬", x: 300, y: 1040, s: 200, d: T.pones },
        { e: "😍", x: 540, y: 1040, s: 200, d: T.pones+1.4 },
        { e: "🦋", x: 780, y: 1100, s: 140, d: T.cosquilleo, mov: "flota" },
      ]}
      fx={[{ k: "particulas", d: T.cosquilleo, x: 780, y: 1100, color: C.purpleLight }]}
      bucle={{ d: T.final, hasta: T.lucha, texto: "por qué a algunos les dan ganas de ir al baño: al final" }}
    />
  );
};

export const Alarma: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.lucha, T.desvia], [1, 1.05])}
      fondo={FONDO}
      golpe={T.adrenalina}
      titulos={[[T.lucha, "la respuesta de lucha o huida"], [T.adrenalina, "el cerebro libera adrenalina"]]}
      piezas={[
        { e: "🥊", x: 320, y: 1040, s: 180, d: T.lucha },
        { e: "🏃", x: 760, y: 1040, s: 180, d: T.lucha+0.6, mov: "der" },
        { e: "⚡", x: 540, y: 1280, s: 160, d: T.adrenalina, mov: "late" },
      ]}
      fx={[{ k: "rayo", d: T.adrenalina, x: 540, y: 900, color: C.yellow }]}
    />
  );
};

export const Sangre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.desvia, T.intestino], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.desvia, "desvía sangre del sistema digestivo"], [T.musculos, "a los músculos, el corazón y los pulmones"], [T.contrae, "el estómago se contrae y cambia de ritmo"], [T.aleteo, "ese es el aleteo que sientes"]]}
      piezas={[
        { e: "🩸", x: 300, y: 1000, s: 140, d: T.desvia, mov: "izq" },
        { e: "💪", x: 600, y: 960, s: 120, d: T.musculos },
        { e: "❤️", x: 760, y: 960, s: 120, d: T.musculos+0.3, mov: "late" },
        { e: "🫁", x: 900, y: 960, s: 120, d: T.musculos+0.6 },
        { e: "🦋", x: 540, y: 1240, s: 160, d: T.aleteo, mov: "flota" },
      ]}
      fx={[{ k: "onda", d: T.contrae, x: 540, y: 1240, color: C.orange }]}
    />
  );
};

export const Neuronas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.intestino, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.intestino, "el intestino tiene millones de neuronas"], [T.neuronas+1, "conectadas con el cerebro"]]}
      piezas={[
        { e: "🧠", x: 540, y: 900, s: 180, d: T.intestino, mov: "late" },
        { e: "🌀", x: 540, y: 1220, s: 200, d: T.neuronas, mov: "gira" },
      ]}
      fx={[{ k: "rayo", d: T.neuronas+1, x: 540, y: 980, color: C.cyan }]}
    />
  );
};

export const Bano: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y las ganas de ir al baño?"], [T.estres, "con estrés, el intestino puede acelerarse"]]}
      piezas={[
        { e: "🚽", x: 540, y: 1060, s: 240, d: T.yp+0.5 },
        { e: "⏩", x: 800, y: 900, s: 120, d: T.acelerarse, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.acelerarse, x: 800, y: 900, color: C.yellow }]}
      tarjeta={{ d: T.acelerarse+0.4, texto: "🏃 para aligerar el cuerpo" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
