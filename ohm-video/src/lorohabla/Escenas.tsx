import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/lorohabla/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Loros: sin cuerdas vocales; siringe al fondo de la tráquea y lengua gruesa y musculosa; núcleos cerebrales extra para el aprendizaje vocal ("core and shell"); imitan para encajar en la bandada. Alex (Pepperberg): >100 palabras, colores y formas.
export const T = {
  imitan: 2.76, // imitan
  telefono: 5.46, // teléfono
  final: 6.54, // final
  cuerdas: 10.47, // cuerdas
  siringe: 12.58, // siringe
  traquea: 14.33, // tráquea
  lengua: 16.22, // lengua
  humana: 18.47, // humana
  cerebro: 19.34, // cerebro
  extra: 20.44, // extra
  bandada: 26.84, // bandada
  grupo: 28.07, // grupo
  yp: 28.87, // ¿Y
  alex: 30.25, // Alex
  africano: 31.49, // africano
  cien: 34.69, // cien
  colores: 36.29, // colores
  eso: 38.04, // eso
  fin: 40.00, // FIN
};

const FONDO = "#14301C";
const P: Pieza[] = [
  { e: "🦜", x: 540, y: 1060, s: 320 },
  { e: "💬", x: 820, y: 880, s: 140 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.imitan], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.imitan, T.cuerdas], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🦜", x: 540, y: 1060, s: 260, d: T.imitan, mov: "late" },
        { e: "🗣️", x: 280, y: 900, s: 110, d: T.imitan+0.4 },
        { e: "😂", x: 540, y: 860, s: 110, d: T.imitan+1 },
        { e: "☎️", x: 800, y: 900, s: 110, d: T.telefono, mov: "late" },
      ]}
      fx={[{ k: "onda", d: T.telefono, x: 800, y: 900, color: C.yellow }]}
      bucle={{ d: T.final, hasta: T.cuerdas, texto: "qué loro sabía más de cien palabras: al final" }}
    />
  );
};

export const Siringe: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cuerdas, T.cerebro], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cuerdas, "no tienen cuerdas vocales"], [T.siringe, "usan la siringe"], [T.traquea, "al fondo de la tráquea"], [T.lengua, "y una lengua gruesa y musculosa"], [T.humana, "parecida a la humana"]]}
      piezas={[
        { e: "🎻", x: 540, y: 1000, s: 160, d: T.cuerdas, h: T.siringe },
        { e: "❌", x: 540, y: 1000, s: 220, d: T.cuerdas+0.4, h: T.siringe },
        { e: "🦜", x: 400, y: 1060, s: 240, d: T.siringe },
        { e: "🔊", x: 760, y: 1000, s: 130, d: T.traquea, mov: "late" },
        { e: "👅", x: 760, y: 1240, s: 130, d: T.lengua, mov: "sube" },
      ]}
      fx={[{ k: "onda", d: T.siringe, x: 400, y: 1100, color: C.cyan }]}
    />
  );
};

export const Cerebro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cerebro, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cerebro, "una zona extra en el cerebro"], [T.extra+0.8, "para aprender sonidos"], [T.bandada, "copian a su bandada"], [T.grupo, "para encajar en el grupo"]]}
      piezas={[
        { e: "🧠", x: 540, y: 980, s: 220, d: T.cerebro, mov: "late" },
        { e: "➕", x: 760, y: 860, s: 110, d: T.extra },
        { e: "🦜", x: 320, y: 1270, s: 90, d: T.bandada },
        { e: "🦜", x: 460, y: 1290, s: 90, d: T.bandada+0.2 },
        { e: "🦜", x: 600, y: 1270, s: 90, d: T.bandada+0.4 },
        { e: "🦜", x: 740, y: 1290, s: 90, d: T.bandada+0.6 },
      ]}
      fx={[{ k: "destello", d: T.extra, x: 760, y: 860, color: C.purpleLight }, { k: "particulas", d: T.grupo, x: 540, y: 1280, color: C.yellow }]}
    />
  );
};

export const Alex: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el que sabía más?"], [T.alex, "Alex, un loro gris africano"], [T.cien, "más de cien palabras"], [T.colores, "identificaba colores y formas"]]}
      piezas={[
        { e: "🦜", x: 540, y: 1000, s: 240, d: T.alex, mov: "late" },
        { e: "100+", x: 540, y: 1250, s: 110, d: T.cien, h: T.colores, mov: "crece", txt: true, color: C.yellow },
        { e: "🔴", x: 360, y: 1250, s: 90, d: T.colores },
        { e: "🟦", x: 540, y: 1250, s: 90, d: T.colores+0.2 },
        { e: "🔺", x: 720, y: 1250, s: 90, d: T.colores+0.4 },
      ]}
      fx={[{ k: "destello", d: T.cien, x: 540, y: 1250, color: C.yellow }]}
      tarjeta={{ d: T.colores+0.8, texto: "🔬 estudiado durante 30 años" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
