import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/ramsespasaporte/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Ramsés II viajó a París en 1976 para tratar una infección por hongos; se cuenta que recibió un pasaporte egipcio (profesión: "rey, fallecido") y honores militares a su llegada; fue esterilizado con radiación gamma y devuelto a Egipto.
export const T = {
  n1976: 2.04, // 1976
  ramses: 4.58, // Ramsés
  paris: 6.04, // París
  final: 7.78, // final
  deteriorando: 11.49, // deteriorando
  francia: 14.47, // Francia
  francesa: 17.86, // francesa
  muerta: 20.36, // muerta
  papeles: 22.25, // papeles
  hicieron: 23.49, // hicieron
  honores: 26.62, // honores
  estado: 28.36, // Estado
  esterilizaron: 29.67, // esterilizaron
  volvio: 31.71, // volvió
  yp: 32.87, // ¿Y
  rey: 35.56, // rey
  fallecido: 36.22, // fallecido
  eso: 37.16, // eso
  fin: 39.13, // FIN
};

const FONDO = "#2C2214";
const P: Pieza[] = [
  { e: "🧟", x: 540, y: 1060, s: 300 },
  { e: "🛂", x: 820, y: 880, s: 140 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.n1976], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.n1976, T.deteriorando], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "1976", x: 540, y: 900, s: 110, d: T.n1976, mov: "crece", txt: true, color: C.yellow },
        { e: "🧟", x: 340, y: 1140, s: 180, d: T.ramses },
        { e: "✈️", x: 600, y: 1140, s: 120, d: T.paris, mov: "der" },
        { e: "🗼", x: 820, y: 1140, s: 160, d: T.paris+0.4 },
      ]}
      bucle={{ d: T.final, hasta: T.deteriorando, texto: "qué profesión pusieron en el documento: al final" }}
    />
  );
};

export const Hongo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.deteriorando, T.francesa], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.deteriorando, "se estaba deteriorando por un hongo"], [T.francia, "Egipto la envió a Francia para restaurarla"]]}
      piezas={[
        { e: "🍄", x: 540, y: 1000, s: 200, d: T.deteriorando, mov: "late" },
        { e: "🏛️", x: 340, y: 1260, s: 120, d: T.francia },
        { e: "🇫🇷", x: 740, y: 1260, s: 120, d: T.francia+0.4, mov: "izq" },
      ]}
      fx={[{ k: "particulas", d: T.deteriorando, x: 540, y: 1000, color: C.red }]}
    />
  );
};

export const Ley: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.francesa, T.honores], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.francesa, "según se cuenta, la ley francesa pedía"], [T.muerta, "que toda persona, viva o muerta,"], [T.papeles, "tuviera papeles"], [T.hicieron, "así que le hicieron un pasaporte egipcio"]]}
      piezas={[
        { e: "📜", x: 540, y: 1000, s: 200, d: T.francesa, h: T.hicieron },
        { e: "🛂", x: 540, y: 1060, s: 240, d: T.hicieron, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.hicieron, x: 540, y: 1060, color: C.cyan, r: 220 }]}
    />
  );
};

export const Honores: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.honores, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.honores, "la recibieron con honores militares"], [T.estado, "como a un jefe de Estado"], [T.esterilizaron, "la esterilizaron con radiación"], [T.volvio, "y volvió a Egipto"]]}
      piezas={[
        { e: "💂", x: 340, y: 1040, s: 180, d: T.honores, mov: "late" },
        { e: "🎺", x: 740, y: 1040, s: 160, d: T.honores+0.4 },
        { e: "☢️", x: 540, y: 1270, s: 130, d: T.esterilizaron, mov: "gira" },
      ]}
      fx={[{ k: "particulas", d: T.estado, x: 540, y: 1040, color: C.yellow }, { k: "onda", d: T.esterilizaron, x: 540, y: 1270, color: C.cyan }]}
    />
  );
};

export const Rey: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la profesión?"], [T.rey, "rey"], [T.fallecido, "ya fallecido"]]}
      piezas={[
        { e: "🛂", x: 540, y: 1000, s: 200, d: T.yp+0.3 },
        { e: "👑", x: 540, y: 1240, s: 180, d: T.rey, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.rey, x: 540, y: 1240, color: C.yellow, r: 220 }]}
      tarjeta={{ d: T.fallecido+0.4, texto: "👑 profesión: rey, ya fallecido" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
