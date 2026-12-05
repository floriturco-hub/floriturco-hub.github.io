import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/panmoho/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  mancha: 2.40, // mancha
  trozo: 5.13, // trozo
  final: 6.04, // final
  hongo: 9.71, // hongo
  esporas: 12.11, // esporas
  raices: 15.56, // raíces
  porosos: 19.49, // porosos
  pan: 20.29, // pan
  micotoxinas: 24.69, // micotoxinas
  tostar: 27.93, // tostar
  yp: 28.73, // ¿Y
  quesos: 30.47, // quesos
  centimetros: 33.67, // centímetros
  eso: 35.71, // eso
  fin: 37.82, // FIN
};

const FONDO = "#1E2A1E";
const P: Pieza[] = [
  { e: "🍞", x: 540, y: 1060, s: 300 },
  { e: "🦠", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.mancha], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Unamanchav: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.mancha, T.hongo], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🟢", x: 330, y: 1080, s: 170, d: T.mancha, mov: "late" },
        { e: "🔪", x: 750, y: 1080, s: 170, d: T.trozo },
      ]}
      bucle={{ d: T.final, hasta: T.hongo, texto: "qué se puede rescatar: al final" }}
    />
  );
};

export const E1Esunhongo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.hongo, T.porosos], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.hongo, "el moho es un hongo"], [T.esporas, "ves solo las esporas"], [T.raices, "debajo tiene raíces invisibles"]]}
      piezas={[
        { e: "🍄", x: 330, y: 1000, s: 150, d: T.hongo, mov: "flota" },
        { e: "🦠", x: 750, y: 1000, s: 150, d: T.esporas, mov: "crece" },
        { e: "🌱", x: 540, y: 1290, s: 150, d: T.raices, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.raices, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Invadetodo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.porosos, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.porosos, "en alimentos porosos"], [T.pan, "como el pan"], [T.micotoxinas, "algunos hacen micotoxinas"], [T.tostar, "que no se destruyen al tostar"]]}
      piezas={[
        { e: "🧽", x: 330, y: 1000, s: 135, d: T.porosos, mov: "sube" },
        { e: "🍞", x: 750, y: 1000, s: 135, d: T.pan, mov: "izq" },
        { e: "☠️", x: 330, y: 1290, s: 135, d: T.micotoxinas, mov: "der" },
        { e: "🔥", x: 750, y: 1290, s: 135, d: T.tostar, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.tostar, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.tostar, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Quesosduro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y qué se puede rescatar?"], [T.quesos, "los quesos duros"], [T.centimetros, "corta un par de centímetros"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🧀", x: 750, y: 1000, s: 150, d: T.quesos },
        { e: "📏", x: 540, y: 1290, s: 150, d: T.centimetros, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.centimetros, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.centimetros+0.8, texto: "🍞 pan con moho: a la basura" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
