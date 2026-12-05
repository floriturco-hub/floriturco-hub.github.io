import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/estrelladiamante/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  cincuenta: 2.54, // cincuenta
  lucy: 6.11, // Lucy
  final: 7.05, // final
  enana: 10.18, // enana
  combustible: 13.67, // combustible
  carbono: 16.07, // carbono
  presion: 19.86, // presión
  cristales: 21.49, // cristales
  luna: 24.58, // Luna
  sol: 28.87, // Sol
  yp: 30.76, // ¿Y
  sky: 33.02, // Sky
  beatles: 34.91, // Beatles
  eso: 35.85, // eso
  fin: 38.04, // FIN
};

const FONDO = "#141428";
const P: Pieza[] = [
  { e: "💎", x: 540, y: 1060, s: 300 },
  { e: "⭐", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.cincuenta], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Lucy: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cincuenta, T.enana], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "50 años luz", x: 330, y: 1080, s: 127, d: T.cincuenta, mov: "crece", txt: true, color: C.white },
        { e: "✨", x: 750, y: 1080, s: 170, d: T.lucy },
      ]}
      bucle={{ d: T.final, hasta: T.enana, texto: "de qué canción viene el nombre: al final" }}
    />
  );
};

export const E1Enanablanc: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.enana, T.presion], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.enana, "una enana blanca"], [T.combustible, "agota su combustible"], [T.carbono, "casi todo carbono"]]}
      piezas={[
        { e: "⚪", x: 330, y: 1000, s: 150, d: T.enana, mov: "flota" },
        { e: "⛽", x: 750, y: 1000, s: 150, d: T.combustible, mov: "crece" },
        { e: "⚫", x: 540, y: 1290, s: 150, d: T.carbono, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.carbono, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Undiamante: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.presion, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.presion, "la enorme presión"], [T.cristales, "en cristales"], [T.luna, "del tamaño de la Luna"], [T.sol, "el Sol terminará así"]]}
      piezas={[
        { e: "🗜️", x: 330, y: 1000, s: 135, d: T.presion, mov: "sube" },
        { e: "💎", x: 750, y: 1000, s: 135, d: T.cristales, mov: "izq" },
        { e: "🌕", x: 330, y: 1290, s: 135, d: T.luna, mov: "der" },
        { e: "☀️", x: 750, y: 1290, s: 135, d: T.sol, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.sol, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.sol, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Losbeatles: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el nombre?"], [T.sky, "Lucy in the Sky"], [T.beatles, "la canción de los Beatles"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🌌", x: 750, y: 1000, s: 150, d: T.sky },
        { e: "🎸", x: 540, y: 1290, s: 150, d: T.beatles, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.beatles, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.beatles+0.8, texto: "💎 un diamante en el cielo" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
