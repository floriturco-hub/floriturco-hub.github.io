import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cejas/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  tira: 2.11, // tira
  adorno: 3.56, // adorno
  final: 4.58, // final
  arco: 8.36, // arco
  lados: 10.11, // lados
  canal: 11.42, // canal
  sudor: 12.29, // sudor
  sienes: 15.20, // sienes
  expresarte: 18.58, // expresarte
  sorpresa: 19.49, // sorpresa
  enojo: 20.36, // enojo
  tristeza: 20.87, // tristeza
  yp: 23.42, // ¿Y
  famosos: 26.62, // famosos
  reconocerlos: 28.58, // reconocerlos
  ojos: 30.04, // ojos
  eso: 30.98, // eso
  fin: 32.22, // FIN
};

const FONDO = "#2A2018";
const P: Pieza[] = [
  { e: "🤨", x: 540, y: 1060, s: 300 },
  { e: "💧", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.tira], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Puroadorno: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.tira, T.arco], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "〰️", x: 330, y: 1080, s: 170, d: T.tira, mov: "late" },
        { e: "🎀", x: 750, y: 1080, s: 170, d: T.adorno },
      ]}
      bucle={{ d: T.final, hasta: T.arco, texto: "las fotos famosas: al final" }}
    />
  );
};

export const E1Uncanal: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.arco, T.expresarte], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.arco, "forma de arco"], [T.lados, "inclinados a los lados"], [T.canal, "como un canal"], [T.sudor, "el sudor"], [T.sienes, "hacia las sienes"]]}
      piezas={[
        { e: "🌈", x: 290, y: 1000, s: 120, d: T.arco, mov: "flota" },
        { e: "↔️", x: 540, y: 1000, s: 120, d: T.lados, mov: "crece" },
        { e: "🚰", x: 790, y: 1000, s: 120, d: T.canal, mov: "cae" },
        { e: "💧", x: 400, y: 1290, s: 120, d: T.sudor, mov: "sube" },
        { e: "👉", x: 680, y: 1290, s: 120, d: T.sienes, mov: "izq" },
      ]}
      fx={[{ k: "destello", d: T.sienes, x: 680, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Expresion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.expresarte, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.expresarte, "para expresarte"], [T.sorpresa, "sorpresa"], [T.enojo, "enojo"], [T.tristeza, "tristeza"]]}
      piezas={[
        { e: "🎭", x: 330, y: 1000, s: 135, d: T.expresarte, mov: "der" },
        { e: "😮", x: 750, y: 1000, s: 135, d: T.sorpresa, mov: "gira" },
        { e: "😠", x: 330, y: 1290, s: 135, d: T.enojo, mov: "late" },
        { e: "😢", x: 750, y: 1290, s: 135, d: T.tristeza },
      ]}
      fx={[{ k: "destello", d: T.tristeza, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.tristeza, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Lasfotos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y las fotos?"], [T.famosos, "caras de famosos"], [T.reconocerlos, "les costó reconocerlos"], [T.ojos, "que sin ojos"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "⭐", x: 750, y: 1000, s: 135, d: T.famosos, mov: "crece" },
        { e: "🤔", x: 330, y: 1290, s: 135, d: T.reconocerlos, mov: "cae" },
        { e: "👀", x: 750, y: 1290, s: 135, d: T.ojos, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.ojos, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.ojos+0.8, texto: "🤨 más que adorno" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
