import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/paralisissueno/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Parálisis del sueño: atonía muscular de la fase REM que persiste al despertar; no es peligrosa; la ha vivido ~20 % de la gente; alucinaciones hipnopómpicas (presencias, presión en el pecho).
export const T = {
  abres: 1.96, // abres
  responde: 4.95, // responde
  final: 6.11, // final
  paralisis: 9.60, // parálisis
  rem: 12.22, // rem
  desconecta: 13.16, // desconecta
  actues: 15.49, // actúes
  despiertas: 17.53, // despiertas
  mente: 20.22, // mente
  apagado: 22.55, // apagado
  peligrosa: 24.87, // peligrosa
  cinco: 26.98, // cinco
  yp: 28.87, // ¿Y
  mezcla: 31.86, // mezcla
  sombras: 33.96, // sombras
  pecho: 36.07, // pecho
  eso: 36.91, // eso
  fin: 39.05, // FIN
};

const FONDO = "#16122A";
const P: Pieza[] = [
  { e: "🛌", x: 540, y: 1100, s: 320 },
  { e: "👀", x: 540, y: 900, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.abres], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.abres, T.paralisis], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "👁️", x: 540, y: 900, s: 160, d: T.abres, mov: "late" },
        { e: "🛌", x: 540, y: 1140, s: 300, d: T.abres },
        { e: "🔒", x: 800, y: 1100, s: 130, d: T.responde, mov: "cae" },
      ]}
      fx={[{ k: "onda", d: T.responde, x: 800, y: 1100, color: C.purpleLight }]}
      bucle={{ d: T.final, hasta: T.paralisis, texto: "por qué muchos ven una figura: al final" }}
    />
  );
};

export const Rem: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.paralisis, T.despiertas], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.paralisis, "parálisis del sueño"], [T.rem, "en la fase REM"], [T.desconecta, "el cerebro desconecta tus músculos"], [T.actues, "para que no actúes lo que sueñas"]]}
      piezas={[
        { e: "🧠", x: 540, y: 980, s: 240, d: T.rem, mov: "late" },
        { e: "💪", x: 320, y: 1260, s: 120, d: T.desconecta },
        { e: "🔌", x: 760, y: 1260, s: 120, d: T.desconecta+0.4, mov: "cae" },
        { e: "🏃", x: 540, y: 1260, s: 120, d: T.actues },
        { e: "❌", x: 540, y: 1260, s: 160, d: T.actues+0.4 },
      ]}
      fx={[{ k: "rayo", d: T.desconecta, x: 540, y: 980, color: C.cyan }]}
    />
  );
};

export const Despertar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.despiertas, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.despiertas, "a veces despiertas antes de tiempo"], [T.mente, "la mente ya está despierta"], [T.apagado, "el cuerpo sigue apagado"], [T.peligrosa, "no es peligrosa"], [T.cinco, "1 de cada 5 personas"]]}
      piezas={[
        { e: "🧠", x: 360, y: 1000, s: 180, d: T.mente, mov: "late" },
        { e: "💡", x: 360, y: 840, s: 100, d: T.mente },
        { e: "🧍", x: 740, y: 1040, s: 220, d: T.apagado },
        { e: "💤", x: 830, y: 860, s: 100, d: T.apagado, mov: "flota" },
        { e: "1 de 5", x: 540, y: 1300, s: 90, d: T.cinco, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.mente, x: 360, y: 840, color: C.yellow }, { k: "onda", d: T.cinco, x: 540, y: 1300, color: C.orange }]}
    />
  );
};

export const Figura: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la figura?"], [T.mezcla, "el cerebro mezcla el sueño con tu cuarto"], [T.sombras, "sombras, presencias o presión en el pecho"]]}
      piezas={[
        { e: "🛏️", x: 540, y: 1180, s: 260, d: T.yp },
        { e: "💭", x: 760, y: 900, s: 160, d: T.mezcla, mov: "flota" },
        { e: "👤", x: 300, y: 980, s: 220, d: T.sombras, mov: "crece" },
        { e: "🫁", x: 540, y: 1000, s: 110, d: T.pecho, mov: "late" },
      ]}
      fx={[{ k: "onda", d: T.sombras, x: 300, y: 980, color: C.red }]}
      tarjeta={{ d: T.pecho+0.4, texto: "😮‍💨 dura segundos o minutos" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
