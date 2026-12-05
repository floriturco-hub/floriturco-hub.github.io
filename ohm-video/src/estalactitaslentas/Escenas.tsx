import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/estalactitaslentas/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  colmillos: 2.47, // colmillos
  eternos: 4.98, // eternos
  final: 6.22, // final
  lluvia: 10.26, // lluvia
  acida: 12.87, // ácida
  caliza: 14.33, // caliza
  gotea: 15.64, // gotea
  dioxido: 19.20, // dióxido
  anillo: 22.25, // anillo
  decada: 25.16, // década
  miles: 27.42, // miles
  yp: 28.58, // ¿Y
  techo: 32.00, // techo
  montana: 34.62, // montaña
  eso: 35.49, // eso
  fin: 38.18, // FIN
};

const FONDO = "#22201E";
const P: Pieza[] = [
  { e: "🦇", x: 540, y: 1060, s: 300 },
  { e: "🪨", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.colmillos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Colmillosd: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.colmillos, T.lluvia], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🦷", x: 330, y: 1080, s: 170, d: T.colmillos, mov: "late" },
        { e: "⏳", x: 750, y: 1080, s: 170, d: T.eternos },
      ]}
      bucle={{ d: T.final, hasta: T.lluvia, texto: "cómo recordar cuál es cuál: al final" }}
    />
  );
};

export const E1Aguaacida: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.lluvia, T.dioxido], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.lluvia, "empieza con la lluvia"], [T.acida, "se vuelve un poco ácida"], [T.caliza, "y disuelve la caliza"], [T.gotea, "y gotea desde el techo"]]}
      piezas={[
        { e: "🌧️", x: 330, y: 1000, s: 135, d: T.lluvia, mov: "flota" },
        { e: "🧪", x: 750, y: 1000, s: 135, d: T.acida, mov: "crece" },
        { e: "🪨", x: 330, y: 1290, s: 135, d: T.caliza, mov: "cae" },
        { e: "💧", x: 750, y: 1290, s: 135, d: T.gotea, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.gotea, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Anilloaani: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.dioxido, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.dioxido, "escapa CO₂"], [T.anillo, "queda un anillo de calcita"], [T.decada, "unos milímetros por década"], [T.miles, "un metro: miles de años"]]}
      piezas={[
        { e: "CO₂", x: 330, y: 1000, s: 101, d: T.dioxido, mov: "crece", txt: true, color: C.cyan },
        { e: "⭕", x: 750, y: 1000, s: 135, d: T.anillo, mov: "der" },
        { e: "🗓️", x: 330, y: 1290, s: 135, d: T.decada, mov: "gira" },
        { e: "miles de años", x: 750, y: 1290, s: 101, d: T.miles, mov: "crece", txt: true, color: C.cyan },
      ]}
      fx={[{ k: "destello", d: T.miles, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.miles, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Tym: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y cómo recordarlo?"], [T.techo, "T de techo"], [T.montana, "M de montaña"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "T", x: 750, y: 1000, s: 112, d: T.techo, mov: "crece", txt: true, color: C.white },
        { e: "M", x: 540, y: 1290, s: 112, d: T.montana, mov: "crece", txt: true, color: C.white },
      ]}
      fx={[{ k: "destello", d: T.montana, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.montana+0.8, texto: "🪨 milímetros por década" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
