import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/solsonido/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  gas: 3.53, // gas
  nada: 6.95, // nada
  final: 7.78, // final
  vibre: 11.56, // vibre
  aire: 12.29, // aire
  vacio: 15.96, // vacío
  millones: 19.49, // millones
  burbujas: 22.00, // burbujas
  paises: 23.42, // países
  olla: 25.45, // olla
  telescopios: 28.73, // telescopios
  yp: 31.76, // ¿Y
  decibelios: 36.00, // decibelios
  rock: 37.89, // rock
  eso: 39.20, // eso
  fin: 41.38, // FIN
};

const FONDO = "#2A1A10";
const P: Pieza[] = [
  { e: "☀️", x: 540, y: 1060, s: 300 },
  { e: "🔊", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.gas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Unrugido: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.gas, T.vibre], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🔥", x: 330, y: 1080, s: 170, d: T.gas, mov: "late" },
        { e: "🤫", x: 750, y: 1080, s: 170, d: T.nada },
      ]}
      bucle={{ d: T.final, hasta: T.vibre, texto: "qué tan fuerte sonaría: al final" }}
    />
  );
};

export const E1Elvacio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.vibre, T.burbujas], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.vibre, "algo que vibre"], [T.aire, "aire o agua"], [T.vacio, "hay casi vacío"], [T.millones, "de km"]]}
      piezas={[
        { e: "〰️", x: 330, y: 1000, s: 135, d: T.vibre, mov: "flota" },
        { e: "💨", x: 750, y: 1000, s: 135, d: T.aire, mov: "crece" },
        { e: "🌌", x: 330, y: 1290, s: 135, d: T.vacio, mov: "cae" },
        { e: "150 millones", x: 750, y: 1290, s: 101, d: T.millones, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.millones, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Unaollagig: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.burbujas, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.burbujas, "burbujas de gas"], [T.paises, "del tamaño de países"], [T.olla, "como en una olla"], [T.telescopios, "los telescopios las detectan"]]}
      piezas={[
        { e: "🫧", x: 330, y: 1000, s: 135, d: T.burbujas, mov: "izq" },
        { e: "🗺️", x: 750, y: 1000, s: 135, d: T.paises, mov: "der" },
        { e: "🍲", x: 330, y: 1290, s: 135, d: T.olla, mov: "gira" },
        { e: "🔭", x: 750, y: 1290, s: 135, d: T.telescopios, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.telescopios, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.telescopios, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Unconciert: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y qué tan fuerte?"], [T.decibelios, "cien decibelios"], [T.rock, "un concierto de rock"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "100 dB", x: 750, y: 1000, s: 112, d: T.decibelios, mov: "crece", txt: true, color: C.white },
        { e: "🎸", x: 540, y: 1290, s: 150, d: T.rock, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.rock, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.rock+0.8, texto: "☀️ el ruido que no llega" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
