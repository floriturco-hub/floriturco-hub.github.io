import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/aguaorigen/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  planeta: 3.13, // planeta
  fundida: 4.14, // fundida
  final: 6.11, // final
  cometas: 10.62, // cometas
  joven: 13.38, // joven
  nieve: 15.35, // nieve
  quimica: 18.51, // química
  condritas: 21.96, // condritas
  volcanes: 24.95, // volcanes
  yp: 25.91, // ¿Y
  vaso: 28.55, // vaso
  nube: 29.89, // nube
  sol: 31.96, // Sol
  eso: 32.51, // eso
  fin: 35.49, // FIN
};

const FONDO = "#102230";
const P: Pieza[] = [
  { e: "💧", x: 540, y: 1060, s: 300 },
  { e: "☄️", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.planeta], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Rocafundid: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.planeta, T.cometas], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🌍", x: 330, y: 1080, s: 170, d: T.planeta, mov: "late" },
        { e: "🔥", x: 750, y: 1080, s: 170, d: T.fundida },
      ]}
      bucle={{ d: T.final, hasta: T.cometas, texto: "qué agua es más vieja que el Sol: al final" }}
    />
  );
};

export const E1Bolasdenie: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cometas, T.quimica], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cometas, "cometas y asteroides"], [T.joven, "la Tierra joven"], [T.nieve, "bolas de nieve sucia"]]}
      piezas={[
        { e: "☄️", x: 330, y: 1000, s: 150, d: T.cometas, mov: "flota" },
        { e: "🌍", x: 750, y: 1000, s: 150, d: T.joven, mov: "crece" },
        { e: "❄️", x: 540, y: 1290, s: 150, d: T.nieve, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.nieve, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Lapistaqui: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.quimica, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.quimica, "una mezcla química distinta"], [T.condritas, "las condritas"], [T.volcanes, "salió de los volcanes"]]}
      piezas={[
        { e: "🧪", x: 330, y: 1000, s: 150, d: T.quimica, mov: "sube" },
        { e: "🪨", x: 750, y: 1000, s: 150, d: T.condritas, mov: "izq" },
        { e: "🌋", x: 540, y: 1290, s: 150, d: T.volcanes, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.volcanes, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.volcanes, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Masviejaqu: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el agua más vieja?"], [T.vaso, "el agua de tu vaso"], [T.nube, "una nube de gas helado"], [T.sol, "antes de que naciera el Sol"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🥛", x: 750, y: 1000, s: 135, d: T.vaso, mov: "late" },
        { e: "☁️", x: 330, y: 1290, s: 135, d: T.nube },
        { e: "☀️", x: 750, y: 1290, s: 135, d: T.sol, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.sol, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.sol+0.8, texto: "💧 agua de las estrellas" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
