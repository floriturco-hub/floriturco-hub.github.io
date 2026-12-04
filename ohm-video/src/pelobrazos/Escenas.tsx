import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pelobrazos/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Ciclo del pelo: la fase de crecimiento (anágena) dura de 2 a 7 años en el cuero cabelludo, pero solo semanas o un par de meses en brazos y piernas; por eso ese vello no se alarga. Las cejas tienen una anágena de unos 4 meses. La duración depende de la genética y de la zona del cuerpo.
export const T = {
  cabeza: 2.58, // cabeza
  cintura: 3.71, // cintura
  brazos: 4.87, // brazos
  cortito: 5.75, // cortito
  final: 6.84, // final
  dura: 7.86, // dura
  cada: 9.02, // Cada
  fase: 10.40, // fase
  detiene: 11.53, // detiene
  nace: 12.84, // nace
  siete: 15.42, // siete
  parar: 16.29, // parar
  largo: 17.89, // largo
  solo: 19.34, // solo
  meses: 20.66, // meses
  hacerse: 22.25, // hacerse
  aunque: 23.20, // Aunque
  mide: 24.84, // mide
  duracion: 25.89, // duración
  genes: 27.56, // genes
  cambia: 28.27, // cambia
  yp: 30.13, // ¿Y
  cuatro: 31.75, // cuatro
  renuevan: 32.73, // renuevan
  tapan: 34.47, // tapan
  eso: 35.71, // eso
  fin: 37.60, // FIN
};

const FONDO = "#2A1E1A";
const P: Pieza[] = [
  { e: "💪", x: 540, y: 1060, s: 300 },
  { e: "📏", x: 800, y: 880, s: 120 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.cabeza], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cabeza, T.cada], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "👩‍🦰", x: 340, y: 1060, s: 200, d: T.cabeza },
        { e: "📏", x: 340, y: 1300, s: 110, d: T.cintura, mov: "crece" },
        { e: "💪", x: 740, y: 1060, s: 180, d: T.brazos },
        { e: "🤏", x: 740, y: 1300, s: 110, d: T.cortito },
      ]}
      bucle={{ d: T.final, hasta: T.cada, texto: "cuánto dura una ceja: al final" }}
    />
  );
};

export const Ciclo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cada, T.siete], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cada, "cada pelo crece durante una fase"], [T.detiene, "luego se detiene, se cae"], [T.nace, "y nace otro"]]}
      piezas={[
        { e: "🌱", x: 300, y: 1080, s: 130, d: T.fase, mov: "sube" },
        { e: "⏸️", x: 540, y: 1080, s: 120, d: T.detiene },
        { e: "🍂", x: 780, y: 1080, s: 130, d: T.detiene+0.6, mov: "cae" },
        { e: "🔁", x: 540, y: 1320, s: 120, d: T.nace, mov: "gira" },
      ]}
    />
  );
};

export const Tiempos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.siete, T.duracion], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.siete, "el de la cabeza crece 2 a 7 años"], [T.largo, "así que llega muy largo"], [T.solo, "el de los brazos, uno o dos meses"], [T.hacerse, "se cae antes de hacerse largo"], [T.aunque, "aunque nunca lo cortes, mide lo mismo"]]}
      piezas={[
        { e: "2-7 años", x: 340, y: 1060, s: 90, d: T.siete, mov: "crece", txt: true, color: C.yellow },
        { e: "1-2 meses", x: 740, y: 1060, s: 90, d: T.meses, mov: "crece", txt: true, color: C.cyan },
        { e: "✂️", x: 540, y: 1300, s: 120, d: T.aunque },
        { e: "❌", x: 540, y: 1300, s: 140, d: T.aunque+0.3 },
      ]}
    />
  );
};

export const Genes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.duracion, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.duracion, "la duración de esa fase"], [T.genes, "viene en tus genes"], [T.cambia, "y cambia según la parte del cuerpo"]]}
      piezas={[
        { e: "🧬", x: 540, y: 1060, s: 200, d: T.genes, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.genes, x: 540, y: 1060, color: C.orange }]}
    />
  );
};

export const Cejas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y las cejas?"], [T.cuatro, "crecen unos cuatro meses"], [T.renuevan, "y se renuevan solas"], [T.tapan, "así no te tapan los ojos"]]}
      piezas={[
        { e: "🤨", x: 540, y: 1040, s: 220, d: T.yp },
        { e: "4 meses", x: 540, y: 1300, s: 100, d: T.cuatro, mov: "crece", txt: true, color: C.yellow },
        { e: "👁️", x: 800, y: 1040, s: 110, d: T.tapan, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.cuatro, x: 540, y: 1300, color: C.yellow }]}
      tarjeta={{ d: T.tapan+0.8, texto: "🧬 cada zona tiene su propio reloj" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
