import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cebolladulce/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  llorar: 2.73, // llorar
  mermelada: 5.24, // mermelada
  final: 6.36, // final
  azucar: 10.04, // azúcar
  azufre: 13.16, // azufre
  calor: 15.27, // calor
  picor: 17.96, // picor
  doran: 20.55, // doran
  moleculas: 23.93, // moléculas
  caramelo: 25.53, // caramelo
  maillard: 28.58, // Maillard
  yp: 29.45, // ¿Y
  cuarenta: 32.44, // cuarenta
  mienten: 35.05, // mienten
  eso: 36.07, // eso
  fin: 37.82, // FIN
};

const FONDO = "#2A1E10";
const P: Pieza[] = [
  { e: "🧅", x: 540, y: 1060, s: 300 },
  { e: "🍯", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.llorar], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Picaydulce: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.llorar, T.azucar], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "😢", x: 330, y: 1080, s: 170, d: T.llorar, mov: "late" },
        { e: "🍯", x: 750, y: 1080, s: 170, d: T.mermelada },
      ]}
      bucle={{ d: T.final, hasta: T.azucar, texto: "cuánto tiempo hace falta: al final" }}
    />
  );
};

export const E1Azufre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.azucar, T.doran], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.azucar, "más azúcar de lo que parece"], [T.azufre, "compuestos de azufre"], [T.calor, "con el calor"], [T.picor, "el picor desaparece"]]}
      piezas={[
        { e: "🍬", x: 330, y: 1000, s: 135, d: T.azucar, mov: "flota" },
        { e: "🧪", x: 750, y: 1000, s: 135, d: T.azufre, mov: "crece" },
        { e: "🔥", x: 330, y: 1290, s: 135, d: T.calor, mov: "cae" },
        { e: "🌶️", x: 750, y: 1290, s: 135, d: T.picor, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.picor, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Sedoran: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.doran, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.doran, "los azúcares se doran"], [T.moleculas, "moléculas nuevas"], [T.caramelo, "aroma a caramelo"], [T.maillard, "reacción de Maillard"]]}
      piezas={[
        { e: "🟤", x: 330, y: 1000, s: 135, d: T.doran, mov: "izq" },
        { e: "⚛️", x: 750, y: 1000, s: 135, d: T.moleculas, mov: "der" },
        { e: "🍮", x: 330, y: 1290, s: 135, d: T.caramelo, mov: "gira" },
        { e: "👨‍🔬", x: 750, y: 1290, s: 135, d: T.maillard, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.maillard, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.maillard, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Cuarentami: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el tiempo?"], [T.cuarenta, "unos cuarenta minutos"], [T.mienten, "las recetas mienten"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "40 min", x: 750, y: 1000, s: 112, d: T.cuarenta, mov: "crece", txt: true, color: C.white },
        { e: "🤥", x: 540, y: 1290, s: 150, d: T.mienten, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.mienten, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.mienten+0.8, texto: "🧅 dulce a fuego lento" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
