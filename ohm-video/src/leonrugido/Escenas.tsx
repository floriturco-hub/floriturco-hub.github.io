import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/leonrugido/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  ocho: 3.85, // ocho
  noche: 5.53, // noche
  final: 7.13, // final
  laringe: 11.09, // laringe
  cuadrada: 13.46, // cuadrada
  grasa: 15.38, // grasa
  esfuerzo: 18.98, // esfuerzo
  grave: 20.58, // grave
  amplifica: 22.62, // amplifica
  territorio: 25.16, // territorio
  yp: 27.27, // ¿Y
  hioides: 28.66, // hioides
  flexible: 31.96, // flexible
  eso: 34.11, // eso
  fin: 36.15, // FIN
};

const FONDO = "#2A1E10";
const P: Pieza[] = [
  { e: "🦁", x: 540, y: 1060, s: 300 },
  { e: "🔊", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.ocho], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E08kilometro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.ocho, T.laringe], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "8 km", x: 330, y: 1080, s: 127, d: T.ocho, mov: "crece", txt: true, color: C.white },
        { e: "🌙", x: 750, y: 1080, s: 170, d: T.noche },
      ]}
      bucle={{ d: T.final, hasta: T.laringe, texto: "por qué el gato no ruge: al final" }}
    />
  );
};

export const E1Cuerdascua: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.laringe, T.esfuerzo], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.laringe, "el secreto es la laringe"], [T.cuadrada, "cuerdas cuadradas"], [T.grasa, "con una capa de grasa"]]}
      piezas={[
        { e: "🗣️", x: 330, y: 1000, s: 150, d: T.laringe, mov: "flota" },
        { e: "⬛", x: 750, y: 1000, s: 150, d: T.cuadrada, mov: "crece" },
        { e: "🧈", x: 540, y: 1290, s: 150, d: T.grasa, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.grasa, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Graveypote: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.esfuerzo, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.esfuerzo, "vibran con menos esfuerzo"], [T.grave, "un sonido muy grave"], [T.amplifica, "la laringe amplifica"], [T.territorio, "marcan territorio"]]}
      piezas={[
        { e: "💪", x: 330, y: 1000, s: 135, d: T.esfuerzo, mov: "sube" },
        { e: "🔊", x: 750, y: 1000, s: 135, d: T.grave, mov: "izq" },
        { e: "📢", x: 330, y: 1290, s: 135, d: T.amplifica, mov: "der" },
        { e: "🚩", x: 750, y: 1290, s: 135, d: T.territorio, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.territorio, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.territorio, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elhioides: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el gato?"], [T.hioides, "tiene el hioides rígido"], [T.flexible, "en el león es flexible"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🦴", x: 750, y: 1000, s: 150, d: T.hioides },
        { e: "🦁", x: 540, y: 1290, s: 150, d: T.flexible, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.flexible, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.flexible+0.8, texto: "🦁 cuerdas cuadradas" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
