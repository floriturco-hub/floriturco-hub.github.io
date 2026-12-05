import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/sentidosmas/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  olfato: 3.20, // olfato
  tacto: 4.51, // tacto
  final: 6.73, // final
  equilibrio: 12.44, // equilibrio
  termocepcion: 14.76, // termocepción
  nocicepcion: 17.75, // nocicepción
  interocepcion: 20.36, // interocepción
  bano: 23.93, // baño
  veinte: 27.05, // veinte
  yp: 27.81, // ¿Y
  propiocepcion: 29.09, // propiocepción
  articulaciones: 31.53, // articulaciones
  eso: 35.42, // eso
  fin: 37.60, // FIN
};

const FONDO = "#1A1E2A";
const P: Pieza[] = [
  { e: "🖐️", x: 540, y: 1060, s: 300 },
  { e: "👃", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.olfato], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Loscinco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.olfato, T.equilibrio], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "👃", x: 330, y: 1080, s: 170, d: T.olfato, mov: "late" },
        { e: "✋", x: 750, y: 1080, s: 170, d: T.tacto },
      ]}
      bucle={{ d: T.final, hasta: T.equilibrio, texto: "tocarte la nariz a ciegas: al final" }}
    />
  );
};

export const E1Massentido: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.equilibrio, T.interocepcion], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.equilibrio, "el equilibrio"], [T.termocepcion, "calor y frío"], [T.nocicepcion, "el dolor"]]}
      piezas={[
        { e: "⚖️", x: 330, y: 1000, s: 150, d: T.equilibrio, mov: "flota" },
        { e: "🌡️", x: 750, y: 1000, s: 150, d: T.termocepcion, mov: "crece" },
        { e: "⚡", x: 540, y: 1290, s: 150, d: T.nocicepcion, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.nocicepcion, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Pordentro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.interocepcion, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.interocepcion, "hambre y sed"], [T.bano, "ganas de ir al baño"], [T.veinte, "más de veinte"]]}
      piezas={[
        { e: "🍽️", x: 330, y: 1000, s: 150, d: T.interocepcion, mov: "sube" },
        { e: "🚽", x: 750, y: 1000, s: 150, d: T.bano, mov: "izq" },
        { e: "20", x: 540, y: 1290, s: 112, d: T.veinte, mov: "crece", txt: true, color: C.cyan },
      ]}
      fx={[{ k: "destello", d: T.veinte, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.veinte, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Propiocepc: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la nariz?"], [T.propiocepcion, "la propiocepción"], [T.articulaciones, "músculos y articulaciones"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🤸", x: 750, y: 1000, s: 150, d: T.propiocepcion, mov: "late" },
        { e: "🦴", x: 540, y: 1290, s: 150, d: T.articulaciones },
      ]}
      fx={[{ k: "destello", d: T.articulaciones, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.articulaciones+0.8, texto: "🧠 muchos más sentidos" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
