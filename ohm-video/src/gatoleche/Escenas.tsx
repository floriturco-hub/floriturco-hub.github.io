import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/gatoleche/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Gatos y leche: los gatitos producen lactasa y la mayoría la pierden tras el destete; la lactosa sin digerir fermenta en el colon (gases, dolor, diarrea); les atrae por grasa y proteína; existe leche sin lactosa para gatos.
export const T = {
  peliculas: 2.40, // películas
  platito: 4.22, // platito
  idea: 5.82, // idea
  final: 6.76, // final
  pequenos: 9.46, // pequeños
  lactasa: 11.05, // lactasa
  digiere: 12.58, // digiere
  destetarse: 14.47, // destetarse
  adulto: 17.96, // adulto
  lactosa: 20.51, // lactosa
  bacterias: 23.24, // bacterias
  diarrea: 25.60, // diarrea
  yp: 28.14, // ¿Y
  grasa: 30.69, // grasa
  olfato: 32.00, // olfato
  mal: 35.05, // mal
  existe: 35.56, // existe
  eso: 37.96, // eso
  fin: 40.29, // FIN
};

const FONDO = "#202838";
const P: Pieza[] = [
  { e: "🐱", x: 460, y: 1040, s: 300 },
  { e: "🥛", x: 760, y: 1160, s: 180 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.peliculas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.peliculas, T.pequenos], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🎬", x: 280, y: 920, s: 130, d: T.peliculas },
        { e: "🐱", x: 500, y: 1060, s: 240, d: T.peliculas+0.6 },
        { e: "🥛", x: 760, y: 1140, s: 150, d: T.platito, mov: "izq" },
        { e: "⚠️", x: 760, y: 900, s: 120, d: T.idea, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.idea, x: 760, y: 900, color: C.red }]}
      bucle={{ d: T.final, hasta: T.pequenos, texto: "por qué igual les encanta: al final" }}
    />
  );
};

export const Lactasa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.pequenos, T.adulto], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.pequenos, "de pequeños producen lactasa"], [T.digiere, "la enzima que digiere el azúcar de la leche"], [T.destetarse, "al destetarse, la mayoría la pierde"]]}
      piezas={[
        { e: "🐈", x: 540, y: 1000, s: 140, d: T.pequenos, h: T.destetarse, mov: "late" },
        { e: "✂️", x: 780, y: 1240, s: 120, d: T.digiere, h: T.destetarse },
        { e: "🐈", x: 540, y: 1000, s: 240, d: T.destetarse, mov: "crece" },
        { e: "❌", x: 780, y: 1240, s: 140, d: T.destetarse+0.4 },
      ]}
      fx={[{ k: "particulas", d: T.lactasa, x: 540, y: 1000, color: C.cyan }]}
    />
  );
};

export const Intolerancia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.adulto, T.yp], [1, 1.05])}
      fondo={FONDO}
      golpe={T.diarrea}
      titulos={[[T.adulto, "un gato adulto no puede digerir la lactosa"], [T.bacterias, "la fermentan las bacterias"], [T.diarrea, "gases, dolor y diarrea"]]}
      piezas={[
        { e: "🐱", x: 540, y: 980, s: 220, d: T.adulto },
        { e: "🥛", x: 800, y: 980, s: 130, d: T.lactosa, mov: "izq" },
        { e: "🦠", x: 380, y: 1250, s: 110, d: T.bacterias, mov: "flota" },
        { e: "💨", x: 540, y: 1260, s: 110, d: T.diarrea },
        { e: "😿", x: 720, y: 1260, s: 110, d: T.diarrea+0.3, mov: "late" },
      ]}
      fx={[{ k: "particulas", d: T.bacterias, x: 380, y: 1250, color: C.red }]}
    />
  );
};

export const Gusto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y por qué les gusta?"], [T.grasa, "mucha grasa y proteína"], [T.olfato, "a su olfato le parece comida excelente"], [T.mal, "aunque luego le siente mal"]]}
      piezas={[
        { e: "🧈", x: 340, y: 1000, s: 130, d: T.grasa, mov: "cae" },
        { e: "🥩", x: 740, y: 1000, s: 130, d: T.grasa+0.4, mov: "cae" },
        { e: "👃", x: 540, y: 1220, s: 140, d: T.olfato, mov: "late" },
      ]}
      fx={[{ k: "onda", d: T.olfato, x: 540, y: 1220, color: C.orange }]}
      tarjeta={{ d: T.existe, texto: "🥛 existe leche sin lactosa para gatos" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
