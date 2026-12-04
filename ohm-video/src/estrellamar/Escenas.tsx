import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/estrellamar/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Estrella de mar: anillo nervioso alrededor de la boca y nervio radial en cada brazo; sistema vascular acuífero que mueve los pies ambulacrales; ocelo en la punta de cada brazo; regeneración; evierte el estómago dentro de la concha de la presa.
export const T = {
  estrella: 1.82, // estrella
  caza: 4.87, // caza
  final: 5.75, // final
  anillo: 10.18, // anillo
  brazo: 13.56, // brazo
  bombea: 15.27, // bombea
  piecitos: 18.40, // piecitos
  ojo: 20.98, // ojo
  luz: 22.33, // luz
  pierde: 23.78, // pierde
  regenerar: 26.84, // regenerar
  yp: 29.60, // ¿Y
  almeja: 31.20, // almeja
  estomago: 33.02, // estómago
  concha: 34.91, // concha
  eso: 37.53, // eso
  fin: 38.91, // FIN
};

const FONDO = "#0E2236";
const P: Pieza[] = [
  { e: "⭐", x: 540, y: 1060, s: 320 },
  { e: "🌊", x: 820, y: 1240, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.estrella], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.estrella, T.anillo], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "⭐", x: 540, y: 1060, s: 260, d: T.estrella, mov: "late" },
        { e: "🧠", x: 300, y: 900, s: 100, d: T.estrella+0.8 },
        { e: "❌", x: 300, y: 900, s: 140, d: T.estrella+1.1 },
        { e: "🩸", x: 780, y: 900, s: 100, d: T.estrella+1.5 },
        { e: "❌", x: 780, y: 900, s: 140, d: T.estrella+1.8 },
        { e: "🦪", x: 540, y: 1320, s: 110, d: T.caza, mov: "sube" },
      ]}
      bucle={{ d: T.final, hasta: T.anillo, texto: "cómo come: con el estómago por fuera: al final" }}
    />
  );
};

export const Nervios: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.anillo, T.bombea], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.anillo, "en lugar de cerebro: un anillo de nervios"], [T.brazo, "con un nervio en cada brazo"]]}
      piezas={[
        { e: "⭐", x: 540, y: 1060, s: 300, d: T.anillo },
      ]}
      fx={[{ k: "onda", d: T.anillo, x: 540, y: 1060, color: C.yellow, r: 120 }, { k: "rayo", d: T.brazo, x: 540, y: 1060, color: C.yellow }]}
    />
  );
};

export const Agua: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.bombea, T.pierde], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.bombea, "bombea agua de mar por tubos"], [T.piecitos, "que mueven cientos de piecitos"], [T.ojo, "y tiene un ojo en cada brazo"], [T.luz, "que distingue luz y formas"]]}
      piezas={[
        { e: "💧", x: 540, y: 980, s: 160, d: T.bombea, h: T.ojo, mov: "flota" },
        { e: "🦶", x: 360, y: 1250, s: 100, d: T.piecitos },
        { e: "🦶", x: 540, y: 1270, s: 100, d: T.piecitos+0.2 },
        { e: "🦶", x: 720, y: 1250, s: 100, d: T.piecitos+0.4 },
        { e: "👁️", x: 540, y: 980, s: 180, d: T.ojo, mov: "late" },
      ]}
      fx={[{ k: "particulas", d: T.bombea, x: 540, y: 980, color: C.cyan }, { k: "destello", d: T.luz, x: 540, y: 980, color: C.white }]}
    />
  );
};

export const Regenera: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.pierde, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.pierde, "si pierde un brazo, le vuelve a crecer"], [T.regenerar, "algunas regeneran todo el cuerpo desde un brazo"]]}
      piezas={[
        { e: "⭐", x: 400, y: 1060, s: 220, d: T.pierde, mov: "late" },
        { e: "✂️", x: 700, y: 960, s: 120, d: T.pierde },
        { e: "🌱", x: 720, y: 1180, s: 120, d: T.pierde+1, mov: "sube" },
        { e: "⭐", x: 760, y: 1180, s: 60, d: T.regenerar, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.regenerar, x: 760, y: 1180, color: C.orange }]}
    />
  );
};

export const Come: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y cómo come?"], [T.almeja, "abre una almeja con sus piecitos"], [T.estomago, "saca el estómago por la boca"], [T.concha, "y digiere a la presa dentro de la concha"]]}
      piezas={[
        { e: "🦪", x: 540, y: 1060, s: 220, d: T.almeja, mov: "late" },
        { e: "⭐", x: 540, y: 860, s: 140, d: T.almeja+0.3 },
        { e: "🫃", x: 800, y: 1250, s: 110, d: T.estomago, mov: "sube" },
      ]}
      fx={[{ k: "onda", d: T.estomago, x: 540, y: 1060, color: C.red }, { k: "particulas", d: T.concha, x: 540, y: 1060, color: C.orange }]}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
