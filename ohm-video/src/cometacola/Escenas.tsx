import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cometacola/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Cometas: núcleo de hielo y polvo; al acercarse al Sol el hielo sublima y forma la coma; el viento solar y la presión de radiación empujan las colas en sentido opuesto al Sol (cola iónica azul y cola de polvo curva). Sus restos producen lluvias de estrellas.
export const T = {
  cometa: 2.40, // cometa
  detras: 3.27, // detrás
  final: 5.75, // final
  bola: 10.44, // bola
  congelado: 13.02, // congelado
  acercarse: 14.98, // acercarse
  gas: 17.38, // gas
  nube: 19.49, // nube
  viento: 20.80, // viento
  contraria: 24.22, // contraria
  lejos: 27.34, // lejos
  delante: 30.55, // delante
  yp: 31.27, // ¿Y
  polvo: 33.38, // polvo
  arde: 33.82, // arde
  lluvia: 35.27, // lluvia
  eso: 36.58, // eso
  fin: 38.98, // FIN
};

const FONDO = "#0C1028";
const P: Pieza[] = [
  { e: "☄️", x: 540, y: 1060, s: 320 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.cometa], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cometa, T.bola], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "☄️", x: 540, y: 1060, s: 260, d: T.cometa, mov: "late" },
        { e: "🐕", x: 300, y: 1280, s: 100, d: T.detras },
        { e: "❌", x: 300, y: 1280, s: 140, d: T.detras+0.4 },
      ]}
      bucle={{ d: T.final, hasta: T.bola, texto: "qué pasa cuando la Tierra cruza sus restos: al final" }}
    />
  );
};

export const Hielo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.bola, T.acercarse], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.bola, "una bola de hielo y polvo"], [T.congelado, "lejos del Sol, congelado y sin cola"]]}
      piezas={[
        { e: "🧊", x: 540, y: 1060, s: 220, d: T.bola, mov: "gira" },
        { e: "❄️", x: 820, y: 900, s: 110, d: T.congelado, mov: "late" },
      ]}
      fx={[{ k: "particulas", d: T.bola, x: 540, y: 1060, color: C.white }]}
    />
  );
};

export const Gas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.acercarse, T.viento], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.acercarse, "al acercarse, el calor..."], [T.gas, "...convierte el hielo en gas"], [T.nube, "que forma una nube brillante"]]}
      piezas={[
        { e: "☀️", x: 220, y: 1000, s: 180, d: T.acercarse, mov: "gira" },
        { e: "🧊", x: 640, y: 1060, s: 160, d: T.acercarse, h: T.gas },
        { e: "💨", x: 640, y: 1060, s: 200, d: T.gas, mov: "crece" },
        { e: "✨", x: 800, y: 960, s: 110, d: T.nube, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.nube, x: 640, y: 1060, color: C.cyan, r: 220 }]}
    />
  );
};

export const Viento: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.viento, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.viento, "el viento solar y la presión de la luz"], [T.contraria, "empujan la nube lejos del Sol"], [T.lejos, "la cola siempre apunta lejos del Sol"], [T.delante, "al alejarse, la cola va por delante"]]}
      piezas={[
        { e: "☀️", x: 200, y: 1060, s: 160, d: T.viento, mov: "gira" },
        { e: "☄️", x: 600, y: 1060, s: 200, d: T.contraria },
        { e: "➡️", x: 860, y: 1060, s: 120, d: T.contraria+0.3, mov: "der" },
      ]}
      fx={[{ k: "rayo", d: T.viento, x: 200, y: 1060, color: C.yellow }, { k: "onda", d: T.delante, x: 600, y: 1060, color: C.yellow }]}
    />
  );
};

export const Lluvia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y los restos?"], [T.polvo, "al cruzarlos, el polvo arde en el cielo"], [T.lluvia, "es una lluvia de estrellas"]]}
      piezas={[
        { e: "🌍", x: 540, y: 1200, s: 200, d: T.yp+0.3 },
        { e: "🌠", x: 340, y: 920, s: 120, d: T.arde, mov: "cae" },
        { e: "🌠", x: 600, y: 880, s: 120, d: T.arde+0.4, mov: "cae" },
        { e: "🌠", x: 820, y: 940, s: 120, d: T.arde+0.8, mov: "cae" },
      ]}
      fx={[{ k: "particulas", d: T.lluvia, x: 540, y: 920, color: C.yellow }]}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
