import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/abejareina/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  obreras: 3.13, // obreras
  genes: 5.82, // genes
  final: 6.76, // final
  comida: 10.84, // comida
  jalea: 13.89, // jalea
  polen: 16.95, // polen
  elegida: 18.36, // elegida
  celda: 22.11, // celda
  anos: 26.51, // años
  dos: 28.44, // dos
  yp: 30.11, // ¿Y
  hermanas: 32.58, // hermanas
  aguijon: 35.34, // aguijón
  eso: 36.29, // eso
  fin: 38.40, // FIN
};

const FONDO = "#2A2414";
const P: Pieza[] = [
  { e: "🐝", x: 540, y: 1060, s: 300 },
  { e: "👑", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.obreras], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Huevosigua: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.obreras, T.comida], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🐝", x: 330, y: 1080, s: 170, d: T.obreras, mov: "late" },
        { e: "🧬", x: 750, y: 1080, s: 170, d: T.genes },
      ]}
      bucle={{ d: T.final, hasta: T.comida, texto: "qué hace la primera reina: al final" }}
    />
  );
};

export const E1Lacomida: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.comida, T.elegida], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.comida, "la diferencia es la comida"], [T.jalea, "jalea real unos días"], [T.polen, "luego miel y polen"]]}
      piezas={[
        { e: "🍯", x: 330, y: 1000, s: 150, d: T.comida, mov: "flota" },
        { e: "👑", x: 750, y: 1000, s: 150, d: T.jalea, mov: "crece" },
        { e: "🌼", x: 540, y: 1290, s: 150, d: T.polen, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.polen, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Jaleareal: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.elegida, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.elegida, "la elegida"], [T.celda, "en una celda más grande"], [T.anos, "vive años"], [T.dos, "pone 2000 huevos al día"]]}
      piezas={[
        { e: "👑", x: 330, y: 1000, s: 135, d: T.elegida, mov: "sube" },
        { e: "⬡", x: 750, y: 1000, s: 135, d: T.celda, mov: "izq" },
        { e: "⏳", x: 330, y: 1290, s: 135, d: T.anos, mov: "der" },
        { e: "2000", x: 750, y: 1290, s: 101, d: T.dos, mov: "crece", txt: true, color: C.cyan },
      ]}
      fx={[{ k: "destello", d: T.dos, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.dos, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Dueloderei: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la primera reina?"], [T.hermanas, "busca a sus hermanas"], [T.aguijon, "y las mata"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🐝", x: 750, y: 1000, s: 150, d: T.hermanas },
        { e: "⚔️", x: 540, y: 1290, s: 150, d: T.aguijon, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.aguijon, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.aguijon+0.8, texto: "👑 la dieta hace a la reina" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
