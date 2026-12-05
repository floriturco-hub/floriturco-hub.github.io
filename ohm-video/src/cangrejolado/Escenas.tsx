import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cangrejolado/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  huir: 3.06, // huir
  costado: 5.24, // costado
  final: 6.25, // final
  patas: 9.89, // patas
  bisagras: 13.53, // bisagras
  torpe: 16.14, // torpe
  crucen: 18.76, // crucen
  ancho: 21.60, // ancho
  rocas: 23.56, // rocas
  rapido: 26.91, // rápido
  yp: 27.71, // ¿Y
  soldado: 29.82, // soldado
  delante: 33.82, // delante
  eso: 34.62, // eso
  fin: 36.58, // FIN
};

const FONDO = "#2E1E1A";
const P: Pieza[] = [
  { e: "🦀", x: 540, y: 1060, s: 300 },
  { e: "↔️", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.huir], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Haciauncos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.huir, T.patas], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "💨", x: 330, y: 1080, s: 170, d: T.huir, mov: "late" },
        { e: "↔️", x: 750, y: 1080, s: 170, d: T.costado },
      ]}
      bucle={{ d: T.final, hasta: T.patas, texto: "el que camina de frente: al final" }}
    />
  );
};

export const E1Bisagras: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.patas, T.crucen], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.patas, "todo está en sus patas"], [T.bisagras, "se doblan como bisagras"], [T.torpe, "de frente es torpe"]]}
      piezas={[
        { e: "🦵", x: 330, y: 1000, s: 150, d: T.patas, mov: "flota" },
        { e: "🚪", x: 750, y: 1000, s: 150, d: T.bisagras, mov: "crece" },
        { e: "😵", x: 540, y: 1290, s: 150, d: T.torpe, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.torpe, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Masrapido: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.crucen, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.crucen, "las patas no se cruzan"], [T.ancho, "es más ancho que largo"], [T.rocas, "y se cuela entre rocas"], [T.rapido, "de lado es más rápido"]]}
      piezas={[
        { e: "❌", x: 330, y: 1000, s: 135, d: T.crucen, mov: "sube" },
        { e: "📏", x: 750, y: 1000, s: 135, d: T.ancho, mov: "izq" },
        { e: "🪨", x: 330, y: 1290, s: 135, d: T.rocas, mov: "der" },
        { e: "⚡", x: 750, y: 1290, s: 135, d: T.rapido, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.rapido, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.rapido, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elsoldado: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el que camina de frente?"], [T.soldado, "el cangrejo soldado"], [T.delante, "camina hacia delante"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "💂", x: 750, y: 1000, s: 150, d: T.soldado },
        { e: "⬆️", x: 540, y: 1290, s: 150, d: T.delante, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.delante, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.delante+0.8, texto: "🦀 bisagras de lado" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
