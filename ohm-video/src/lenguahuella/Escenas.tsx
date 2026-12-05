import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/lenguahuella/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  dedos: 3.75, // dedos
  boca: 6.66, // boca
  final: 7.64, // final
  papilas: 12.80, // papilas
  surcos: 14.11, // surcos
  dimensiones: 19.53, // dimensiones
  gemelos: 22.76, // gemelos
  color: 24.87, // color
  anos: 26.25, // años
  falsificar: 29.75, // falsificar
  yp: 30.69, // ¿Y
  humeda: 32.58, // húmeda
  lector: 35.31, // lector
  eso: 35.93, // eso
  fin: 38.55, // FIN
};

const FONDO = "#2A1A22";
const P: Pieza[] = [
  { e: "👅", x: 540, y: 1060, s: 300 },
  { e: "🔍", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.dedos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Otrahuella: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.dedos, T.papilas], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "☝️", x: 330, y: 1080, s: 170, d: T.dedos, mov: "late" },
        { e: "👄", x: 750, y: 1080, s: 170, d: T.boca },
      ]}
      bucle={{ d: T.final, hasta: T.papilas, texto: "por qué no la usa la policía: al final" }}
    />
  );
};

export const E1Undibujopr: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.papilas, T.color], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.papilas, "cubierta de papilas"], [T.surcos, "pliegues y surcos"], [T.dimensiones, "fotos en tres dimensiones"], [T.gemelos, "ni entre gemelos"]]}
      piezas={[
        { e: "👅", x: 330, y: 1000, s: 135, d: T.papilas, mov: "flota" },
        { e: "〰️", x: 750, y: 1000, s: 135, d: T.surcos, mov: "crece" },
        { e: "🧊", x: 330, y: 1290, s: 135, d: T.dimensiones, mov: "cae" },
        { e: "👯", x: 750, y: 1290, s: 135, d: T.gemelos, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.gemelos, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Dificildec: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.color, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.color, "su forma y su color"], [T.anos, "cambian poco con los años"], [T.falsificar, "difícil de falsificar"]]}
      piezas={[
        { e: "🎨", x: 330, y: 1000, s: 150, d: T.color, mov: "izq" },
        { e: "⏳", x: 750, y: 1000, s: 150, d: T.anos, mov: "der" },
        { e: "🔒", x: 540, y: 1290, s: 150, d: T.falsificar, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.falsificar, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.falsificar, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Pocopracti: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la policía?"], [T.humeda, "está húmeda"], [T.lector, "nadie la apoya en un lector"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "💦", x: 750, y: 1000, s: 150, d: T.humeda },
        { e: "🖐️", x: 540, y: 1290, s: 150, d: T.lector, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.lector, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.lector+0.8, texto: "👅 una firma en la boca" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
