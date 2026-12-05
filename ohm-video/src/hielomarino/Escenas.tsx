import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/hielomarino/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  oceano: 2.54, // océano
  congelarse: 5.02, // congelarse
  final: 6.47, // final
  moleculas: 11.27, // moléculas
  cristales: 12.51, // cristales
  encaja: 14.47, // encaja
  salmuera: 17.09, // salmuera
  escurre: 21.75, // escurre
  viejo: 23.27, // viejo
  corrientes: 28.29, // corrientes
  yp: 29.67, // ¿Y
  derretian: 30.76, // derretían
  beber: 34.66, // beber
  eso: 35.27, // eso
  fin: 37.67, // FIN
};

const FONDO = "#14222E";
const P: Pieza[] = [
  { e: "🧊", x: 540, y: 1060, s: 300 },
  { e: "🌊", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.oceano], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Aguasalada: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.oceano, T.moleculas], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🌊", x: 330, y: 1080, s: 170, d: T.oceano, mov: "late" },
        { e: "🧊", x: 750, y: 1080, s: 170, d: T.congelarse },
      ]}
      bucle={{ d: T.final, hasta: T.moleculas, texto: "el truco de los marineros: al final" }}
    />
  );
};

export const E1Cristales: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.moleculas, T.escurre], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.moleculas, "las moléculas de agua"], [T.cristales, "cristales ordenados"], [T.encaja, "la sal no encaja"], [T.salmuera, "bolsitas de salmuera"]]}
      piezas={[
        { e: "💧", x: 330, y: 1000, s: 135, d: T.moleculas, mov: "flota" },
        { e: "❄️", x: 750, y: 1000, s: 135, d: T.cristales, mov: "crece" },
        { e: "🧩", x: 330, y: 1290, s: 135, d: T.encaja, mov: "cae" },
        { e: "🧂", x: 750, y: 1290, s: 135, d: T.salmuera, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.salmuera, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Seescurre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.escurre, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.escurre, "se escurre hacia abajo"], [T.viejo, "el hielo viejo"], [T.corrientes, "mueve las corrientes"]]}
      piezas={[
        { e: "⬇️", x: 330, y: 1000, s: 150, d: T.escurre, mov: "izq" },
        { e: "🧊", x: 750, y: 1000, s: 150, d: T.viejo, mov: "der" },
        { e: "🌀", x: 540, y: 1290, s: 150, d: T.corrientes, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.corrientes, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.corrientes, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Aguadulce: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y los marineros?"], [T.derretian, "derretían hielo marino"], [T.beber, "agua que se podía beber"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🔥", x: 750, y: 1000, s: 150, d: T.derretian },
        { e: "🥤", x: 540, y: 1290, s: 150, d: T.beber, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.beber, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.beber+0.8, texto: "🧊 el mar congelado se desala" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
