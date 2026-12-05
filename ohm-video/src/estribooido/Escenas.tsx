import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/estribooido/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  milimetros: 2.62, // milímetros
  oido: 4.87, // oído
  final: 5.67, // final
  estribo: 8.87, // estribo
  vibrar: 12.40, // vibrar
  martillo: 14.91, // martillo
  palanca: 20.14, // palanca
  veinte: 23.13, // veinte
  coclea: 24.95, // cóclea
  yp: 25.75, // ¿Y
  naces: 29.02, // naces
  crece: 29.89, // crece
  eso: 31.42, // eso
  fin: 33.96, // FIN
};

const FONDO = "#1E1830";
const P: Pieza[] = [
  { e: "👂", x: 540, y: 1060, s: 300 },
  { e: "🦴", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.milimetros], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E03milimetro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.milimetros, T.estribo], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "📏", x: 330, y: 1080, s: 170, d: T.milimetros, mov: "late" },
        { e: "👂", x: 750, y: 1080, s: 170, d: T.oido },
      ]}
      bucle={{ d: T.final, hasta: T.estribo, texto: "qué tiene de especial: al final" }}
    />
  );
};

export const E1Elestribo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.estribo, T.palanca], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.estribo, "se llama estribo"], [T.vibrar, "el sonido hace vibrar el tímpano"], [T.martillo, "martillo, yunque y estribo"]]}
      piezas={[
        { e: "🦴", x: 330, y: 1000, s: 150, d: T.estribo, mov: "flota" },
        { e: "🔊", x: 750, y: 1000, s: 150, d: T.vibrar, mov: "crece" },
        { e: "🔨", x: 540, y: 1290, s: 150, d: T.martillo, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.martillo, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Unapalanca: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.palanca, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.palanca, "funcionan como una palanca"], [T.veinte, "multiplican la fuerza 20 veces"], [T.coclea, "y mueven el líquido de la cóclea"]]}
      piezas={[
        { e: "⚖️", x: 330, y: 1000, s: 150, d: T.palanca, mov: "sube" },
        { e: "x20", x: 750, y: 1000, s: 112, d: T.veinte, mov: "crece", txt: true, color: C.cyan },
        { e: "🐌", x: 540, y: 1290, s: 150, d: T.coclea, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.coclea, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.coclea, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Yanaceadul: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y lo especial?"], [T.naces, "tiene tamaño adulto al nacer"], [T.crece, "no crece en toda tu vida"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "👶", x: 750, y: 1000, s: 150, d: T.naces, mov: "late" },
        { e: "🚫", x: 540, y: 1290, s: 150, d: T.crece },
      ]}
      fx={[{ k: "destello", d: T.crece, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.crece+0.8, texto: "👂 3 mm desde el primer día" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
