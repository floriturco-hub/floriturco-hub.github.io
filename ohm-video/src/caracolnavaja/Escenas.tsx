import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/caracolnavaja/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  videos: 2.47, // videos
  cuchilla: 4.73, // cuchilla
  final: 6.69, // final
  pie: 10.54, // pie
  ondas: 12.04, // ondas
  moco: 15.93, // moco
  liquida: 19.93, // líquida
  resbala: 20.55, // resbala
  pegamento: 23.05, // pegamento
  yp: 24.80, // ¿Y
  separa: 26.40, // separa
  reparte: 27.86, // reparte
  cortar: 31.86, // cortar
  eso: 32.80, // eso
  fin: 35.05, // FIN
};

const FONDO = "#22261A";
const P: Pieza[] = [
  { e: "🐌", x: 540, y: 1060, s: 300 },
  { e: "🔪", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.videos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Sobreelfil: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.videos, T.pie], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "📱", x: 330, y: 1080, s: 170, d: T.videos, mov: "late" },
        { e: "🔪", x: 750, y: 1080, s: 170, d: T.cuchilla },
      ]}
      bucle={{ d: T.final, hasta: T.pie, texto: "el secreto de su baba: al final" }}
    />
  );
};

export const E1Unsolopie: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.pie, T.liquida], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.pie, "se mueve con un solo pie"], [T.ondas, "hace ondas de contracción"], [T.moco, "deja una capa de moco"]]}
      piezas={[
        { e: "🦶", x: 330, y: 1000, s: 150, d: T.pie, mov: "flota" },
        { e: "🌊", x: 750, y: 1000, s: 150, d: T.ondas, mov: "crece" },
        { e: "💧", x: 540, y: 1290, s: 150, d: T.moco, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.moco, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Liquidaope: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.liquida, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.liquida, "al empujar, se vuelve líquida"], [T.resbala, "y resbala"], [T.pegamento, "quieta, es pegamento"]]}
      piezas={[
        { e: "💦", x: 330, y: 1000, s: 150, d: T.liquida, mov: "sube" },
        { e: "🛝", x: 750, y: 1000, s: 150, d: T.resbala, mov: "izq" },
        { e: "🧴", x: 540, y: 1290, s: 150, d: T.pegamento, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.pegamento, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.pegamento, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Unescudo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el secreto?"], [T.separa, "separa la piel del filo"], [T.reparte, "y reparte su peso"], [T.cortar, "el filo no llega a cortar"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🛡️", x: 750, y: 1000, s: 135, d: T.separa, mov: "late" },
        { e: "⚖️", x: 330, y: 1290, s: 135, d: T.reparte },
        { e: "🚫", x: 750, y: 1290, s: 135, d: T.cortar, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.cortar, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.cortar+0.8, texto: "🐌 baba = escudo" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
