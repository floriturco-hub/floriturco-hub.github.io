import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/ledblanco/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  color: 3.56, // color
  directamente: 5.82, // directamente
  final: 6.98, // final
  chip: 10.76, // chip
  electrones: 11.49, // electrones
  material: 14.62, // material
  azul: 16.58, // azul
  fosforo: 19.93, // fósforo
  blancas: 25.38, // blancas
  ochenta: 27.13, // ochenta
  yp: 28.87, // ¿Y
  existian: 31.02, // existían
  treinta: 32.73, // treinta
  eso: 35.71, // eso
  fin: 37.60, // FIN
};

const FONDO = "#1E1E2A";
const P: Pieza[] = [
  { e: "💡", x: 540, y: 1060, s: 300 },
  { e: "🔵", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.color], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Unsolocolo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.color, T.chip], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🎨", x: 330, y: 1080, s: 170, d: T.color, mov: "late" },
        { e: "🚫", x: 750, y: 1080, s: 170, d: T.directamente },
      ]}
      bucle={{ d: T.final, hasta: T.chip, texto: "por qué el azul ganó un Nobel: al final" }}
    />
  );
};

export const E1Unchip: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.chip, T.azul], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.chip, "un pequeño chip"], [T.electrones, "los electrones saltan"], [T.material, "el color depende del material"]]}
      piezas={[
        { e: "🔲", x: 330, y: 1000, s: 150, d: T.chip, mov: "flota" },
        { e: "⚛️", x: 750, y: 1000, s: 150, d: T.electrones, mov: "crece" },
        { e: "🧪", x: 540, y: 1290, s: 150, d: T.material, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.material, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Azulamaril: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.azul, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.azul, "un LED azul"], [T.fosforo, "con fósforo amarillo"], [T.blancas, "juntas se ven blancas"], [T.ochenta, "gastan 80 % menos"]]}
      piezas={[
        { e: "🔵", x: 330, y: 1000, s: 135, d: T.azul, mov: "sube" },
        { e: "🟡", x: 750, y: 1000, s: 135, d: T.fosforo, mov: "izq" },
        { e: "⚪", x: 330, y: 1290, s: 135, d: T.blancas, mov: "der" },
        { e: "−80 %", x: 750, y: 1290, s: 101, d: T.ochenta, mov: "crece", txt: true, color: C.cyan },
      ]}
      fx={[{ k: "destello", d: T.ochenta, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.ochenta, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elnobel: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el Nobel?"], [T.existian, "el rojo y el verde ya existían"], [T.treinta, "el azul costó 30 años"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🔴", x: 750, y: 1000, s: 150, d: T.existian },
        { e: "30 años", x: 540, y: 1290, s: 112, d: T.treinta, mov: "crece", txt: true, color: C.white },
      ]}
      fx={[{ k: "destello", d: T.treinta, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.treinta+0.8, texto: "💡 sin azul no hay blanco" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
