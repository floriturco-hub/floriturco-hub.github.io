import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/piesolor/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  glandulas: 2.76, // glándulas
  cuerpo: 5.24, // cuerpo
  final: 6.11, // final
  sudor: 8.36, // sudor
  zapato: 11.78, // zapato
  bacterias: 15.71, // bacterias
  alimentan: 17.16, // alimentan
  acidos: 19.78, // ácidos
  isovalerico: 21.67, // isovalérico
  yp: 25.99, // ¿Y
  pariente: 28.14, // pariente
  limburger: 30.58, // Limburger
  eso: 31.60, // eso
  fin: 32.73, // FIN
};

const FONDO = "#262A1A";
const P: Pieza[] = [
  { e: "🦶", x: 540, y: 1060, s: 300 },
  { e: "🧀", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.glandulas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Muchosudor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.glandulas, T.sudor], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "💦", x: 330, y: 1080, s: 170, d: T.glandulas, mov: "late" },
        { e: "🧍", x: 750, y: 1080, s: 170, d: T.cuerpo },
      ]}
      bucle={{ d: T.final, hasta: T.sudor, texto: "por qué huele a queso: al final" }}
    />
  );
};

export const E1Elzapato: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.sudor, T.alimentan], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.sudor, "el sudor no huele a nada"], [T.zapato, "el zapato es oscuro y húmedo"], [T.bacterias, "perfecto para las bacterias"]]}
      piezas={[
        { e: "💧", x: 330, y: 1000, s: 150, d: T.sudor, mov: "flota" },
        { e: "👟", x: 750, y: 1000, s: 150, d: T.zapato, mov: "crece" },
        { e: "🦠", x: 540, y: 1290, s: 150, d: T.bacterias, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.bacterias, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Acidos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.alimentan, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.alimentan, "se alimentan del sudor"], [T.acidos, "y sueltan ácidos de olor fuerte"], [T.isovalerico, "como el ácido isovalérico"]]}
      piezas={[
        { e: "🍽️", x: 330, y: 1000, s: 150, d: T.alimentan, mov: "sube" },
        { e: "🧪", x: 750, y: 1000, s: 150, d: T.acidos, mov: "izq" },
        { e: "🤢", x: 540, y: 1290, s: 150, d: T.isovalerico, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.isovalerico, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.isovalerico, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Primosdelq: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el queso?"], [T.pariente, "una es pariente de la del queso"], [T.limburger, "que madura el Limburger"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🦠", x: 750, y: 1000, s: 150, d: T.pariente, mov: "late" },
        { e: "🧀", x: 540, y: 1290, s: 150, d: T.limburger },
      ]}
      fx={[{ k: "destello", d: T.limburger, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.limburger+0.8, texto: "🦶 mismo olor, misma familia" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
