import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/fiebre/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Fiebre: los pirógenos del sistema inmune (citocinas, prostaglandina E2) suben el punto de ajuste del hipotálamo; el calor frena a muchos patógenos y acelera las defensas; escalofríos al subir.
export const T = {
  enfermas: 1.82, // enfermas
  proposito: 3.64, // propósito
  final: 4.80, // final
  microbios: 9.02, // microbios
  cuerpo: 11.16, // cuerpo
  infeccion: 12.65, // infección
  hipotalamo: 15.71, // hipotálamo
  termostato: 16.58, // termostato
  nueve: 20.87, // nueve
  calor: 22.18, // calor
  despacio: 24.98, // despacio
  rapido: 27.05, // rápido
  yp: 27.86, // ¿Y
  marca: 30.18, // marca
  siete: 32.66, // siete
  tiemblas: 34.33, // tiemblas
  eso: 37.05, // eso
  fin: 38.11, // FIN
};

const FONDO = "#2C1418";
const P: Pieza[] = [
  { e: "🤒", x: 540, y: 1060, s: 320 },
  { e: "🌡️", x: 820, y: 900, s: 150 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.enfermas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.enfermas, T.microbios], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🤧", x: 340, y: 1060, s: 220, d: T.enfermas },
        { e: "🌡️", x: 740, y: 1060, s: 240, d: T.enfermas+0.6, mov: "late" },
        { e: "⬆️", x: 860, y: 880, s: 110, d: T.proposito, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.proposito, x: 740, y: 1060, color: C.red }]}
      bucle={{ d: T.final, hasta: T.microbios, texto: "por qué tiemblas aunque estés ardiendo: al final" }}
    />
  );
};

export const Causa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.microbios, T.infeccion], [1, 1.05])}
      fondo={FONDO}
      golpe={T.cuerpo}
      titulos={[[T.microbios, "no la causan los microbios"], [T.cuerpo, "la provoca tu propio cuerpo"]]}
      piezas={[
        { e: "🦠", x: 540, y: 1040, s: 240, d: T.microbios, h: T.cuerpo, mov: "gira" },
        { e: "❌", x: 540, y: 1040, s: 300, d: T.microbios+0.8, h: T.cuerpo },
        { e: "🧍", x: 540, y: 1060, s: 280, d: T.cuerpo, mov: "crece" },
      ]}
      fx={[{ k: "onda", d: T.cuerpo, x: 540, y: 1060, color: C.orange }]}
    />
  );
};

export const Termostato: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.infeccion, T.calor], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.infeccion, "el sistema inmune libera sustancias"], [T.hipotalamo, "que llegan al hipotálamo"], [T.termostato, "el termostato del cerebro"], [T.nueve, "y lo suben de 37 a 39 grados"]]}
      piezas={[
        { e: "🛡️", x: 300, y: 1000, s: 160, d: T.infeccion, mov: "late" },
        { e: "🧠", x: 720, y: 1000, s: 200, d: T.hipotalamo },
        { e: "37°", x: 400, y: 1290, s: 100, d: T.termostato, h: T.nueve, txt: true, color: C.cyan },
        { e: "39°", x: 680, y: 1290, s: 100, d: T.nueve, mov: "crece", txt: true, color: C.red },
      ]}
      fx={[{ k: "rayo", d: T.hipotalamo, x: 300, y: 1000, color: C.yellow }, { k: "destello", d: T.nueve, x: 680, y: 1290, color: C.red }]}
    />
  );
};

export const Ventaja: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.calor, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.calor, "con más calor..."], [T.despacio, "muchos microbios se multiplican más despacio"], [T.rapido, "y tus defensas trabajan más rápido"]]}
      piezas={[
        { e: "🦠", x: 320, y: 1040, s: 180, d: T.calor, mov: "flota" },
        { e: "🐢", x: 320, y: 1260, s: 120, d: T.despacio, mov: "der" },
        { e: "🛡️", x: 760, y: 1040, s: 180, d: T.rapido, mov: "late" },
        { e: "⚡", x: 760, y: 1260, s: 120, d: T.rapido+0.3 },
      ]}
      fx={[{ k: "destello", d: T.rapido, x: 760, y: 1040, color: C.cyan }]}
    />
  );
};

export const Escalofrios: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      golpe={T.tiemblas}
      titulos={[[T.yp, "¿y los escalofríos?"], [T.marca, "el termostato marca 39..."], [T.siete, "...pero tu cuerpo sigue a 37"], [T.tiemblas, "sientes frío y tiemblas para calentarte"]]}
      piezas={[
        { e: "39°", x: 340, y: 1000, s: 120, d: T.marca, txt: true, color: C.red },
        { e: "37°", x: 740, y: 1000, s: 120, d: T.siete, txt: true, color: C.cyan },
        { e: "🥶", x: 540, y: 1220, s: 200, d: T.tiemblas, mov: "late" },
      ]}
      fx={[{ k: "onda", d: T.tiemblas, x: 540, y: 1220, color: C.purpleLight }]}
      tarjeta={{ d: T.tiemblas+1, texto: "🔥 tiemblas hasta alcanzar la nueva temperatura" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
