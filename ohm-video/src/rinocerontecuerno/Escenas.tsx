import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/rinocerontecuerno/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  roca: 3.64, // roca
  cazan: 4.73, // cazan
  final: 6.54, // final
  queratina: 10.62, // queratina
  unas: 12.58, // uñas
  fibras: 14.26, // fibras
  craneo: 16.69, // cráneo
  piel: 19.27, // piel
  centimetros: 21.64, // centímetros
  escarbar: 24.95, // escarbar
  yp: 25.96, // ¿Y
  morderte: 28.87, // morderte
  extingue: 32.36, // extingue
  eso: 33.42, // eso
  fin: 36.29, // FIN
};

const FONDO = "#22201A";
const P: Pieza[] = [
  { e: "🦏", x: 540, y: 1060, s: 300 },
  { e: "💅", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.roca], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Parecehues: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.roca, T.queratina], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🪨", x: 330, y: 1080, s: 170, d: T.roca, mov: "late" },
        { e: "🎯", x: 750, y: 1080, s: 170, d: T.cazan },
      ]}
      bucle={{ d: T.final, hasta: T.queratina, texto: "por qué no es medicina: al final" }}
    />
  );
};

export const E1Queratina: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.queratina, T.craneo], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.queratina, "es queratina"], [T.unas, "la de tus uñas"], [T.fibras, "fibras compactas"]]}
      piezas={[
        { e: "🧬", x: 330, y: 1000, s: 150, d: T.queratina, mov: "flota" },
        { e: "💅", x: 750, y: 1000, s: 150, d: T.unas, mov: "crece" },
        { e: "🧵", x: 540, y: 1290, s: 150, d: T.fibras, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.fibras, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Crece: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.craneo, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.craneo, "no está unido al cráneo"], [T.piel, "crece sobre la piel"], [T.centimetros, "unos centímetros al año"], [T.escarbar, "para escarbar"]]}
      piezas={[
        { e: "💀", x: 330, y: 1000, s: 135, d: T.craneo, mov: "sube" },
        { e: "🦏", x: 750, y: 1000, s: 135, d: T.piel, mov: "izq" },
        { e: "📏", x: 330, y: 1290, s: 135, d: T.centimetros, mov: "der" },
        { e: "⛏️", x: 750, y: 1290, s: 135, d: T.escarbar, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.escarbar, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.escarbar, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Unas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la medicina?"], [T.morderte, "morderte las uñas"], [T.extingue, "casi los extingue"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "💅", x: 750, y: 1000, s: 150, d: T.morderte },
        { e: "⚠️", x: 540, y: 1290, s: 150, d: T.extingue, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.extingue, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.extingue+0.8, texto: "🦏 una uña gigante" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
