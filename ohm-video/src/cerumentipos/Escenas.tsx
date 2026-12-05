import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cerumentipos/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  cerumen: 2.69, // cerumen
  gen: 5.31, // gen
  final: 5.96, // final
  europeo: 10.65, // europeo
  humeda: 12.51, // húmeda
  asia: 17.24, // Asia
  seca: 18.25, // seca
  abcc11: 22.84, // ABCC11
  yp: 25.16, // ¿Y
  controla: 27.27, // controla
  olor: 31.93, // olor
  eso: 33.24, // eso
  fin: 35.49, // FIN
};

const FONDO = "#2A261A";
const P: Pieza[] = [
  { e: "👂", x: 540, y: 1060, s: 300 },
  { e: "🧬", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.cerumen], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Dostipos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cerumen, T.europeo], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "👂", x: 330, y: 1080, s: 170, d: T.cerumen, mov: "late" },
        { e: "🧬", x: 750, y: 1080, s: 170, d: T.gen },
      ]}
      bucle={{ d: T.final, hasta: T.europeo, texto: "qué tiene que ver tu axila: al final" }}
    />
  );
};

export const E1Humeda: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.europeo, T.asia], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.europeo, "en Europa y África"], [T.humeda, "cera húmeda, color miel"]]}
      piezas={[
        { e: "🌍", x: 330, y: 1080, s: 170, d: T.europeo, mov: "flota" },
        { e: "🍯", x: 750, y: 1080, s: 170, d: T.humeda, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.humeda, x: 750, y: 1080, color: C.yellow }]}
    />
  );
};

export const E2Seca: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.asia, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.asia, "en el este de Asia"], [T.seca, "cera seca, gris y en escamas"], [T.abcc11, "una sola letra del gen ABCC11"]]}
      piezas={[
        { e: "🌏", x: 330, y: 1000, s: 150, d: T.asia, mov: "cae" },
        { e: "🪶", x: 750, y: 1000, s: 150, d: T.seca, mov: "sube" },
        { e: "🧬", x: 540, y: 1290, s: 150, d: T.abcc11, mov: "izq" },
      ]}
      fx={[{ k: "destello", d: T.abcc11, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.abcc11, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elmismogen: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y las axilas?"], [T.controla, "el gen controla ese sudor"], [T.olor, "con cera seca casi no hay olor"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🧬", x: 750, y: 1000, s: 150, d: T.controla, mov: "gira" },
        { e: "🚫", x: 540, y: 1290, s: 150, d: T.olor, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.olor, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.olor+0.8, texto: "👂 la cera revela tus genes" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
