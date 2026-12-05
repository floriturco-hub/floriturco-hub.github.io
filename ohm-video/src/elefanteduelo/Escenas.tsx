import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/elefanteduelo/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  manada: 3.42, // manada
  horas: 5.82, // horas
  final: 6.84, // final
  trompa: 10.04, // trompa
  levantarlo: 11.24, // levantarlo
  ramas: 13.24, // ramas
  india: 14.69, // India
  sienten: 20.36, // sienten
  duelo: 22.95, // duelo
  memoria: 25.53, // memoria
  familiares: 27.27, // familiares
  yp: 28.87, // ¿Y
  huesos: 31.05, // huesos
  craneo: 34.98, // cráneo
  eso: 36.91, // eso
  fin: 39.49, // FIN
};

const FONDO = "#22201C";
const P: Pieza[] = [
  { e: "🐘", x: 540, y: 1060, s: 300 },
  { e: "🖤", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.manada], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Sequedan: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.manada, T.trompa], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🐘", x: 330, y: 1080, s: 170, d: T.manada, mov: "late" },
        { e: "⏳", x: 750, y: 1080, s: 170, d: T.horas },
      ]}
      bucle={{ d: T.final, hasta: T.trompa, texto: "lo que hacen años después: al final" }}
    />
  );
};

export const E1Eladios: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.trompa, T.sienten], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.trompa, "lo tocan con la trompa"], [T.levantarlo, "intentan levantarlo"], [T.ramas, "lo cubren con ramas"], [T.india, "en India"]]}
      piezas={[
        { e: "🐘", x: 330, y: 1000, s: 135, d: T.trompa, mov: "flota" },
        { e: "💪", x: 750, y: 1000, s: 135, d: T.levantarlo, mov: "crece" },
        { e: "🌿", x: 330, y: 1290, s: 135, d: T.ramas, mov: "cae" },
        { e: "🇮🇳", x: 750, y: 1290, s: 135, d: T.india, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.india, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Comounduel: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.sienten, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.sienten, "qué sienten"], [T.duelo, "el duelo humano"], [T.memoria, "una memoria enorme"], [T.familiares, "vínculos familiares"]]}
      piezas={[
        { e: "💭", x: 330, y: 1000, s: 135, d: T.sienten, mov: "izq" },
        { e: "🖤", x: 750, y: 1000, s: 135, d: T.duelo, mov: "der" },
        { e: "🧠", x: 330, y: 1290, s: 135, d: T.memoria, mov: "gira" },
        { e: "👨‍👩‍👧", x: 750, y: 1290, s: 135, d: T.familiares, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.familiares, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.familiares, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Loshuesos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y años después?"], [T.huesos, "los huesos de un elefante"], [T.craneo, "el cráneo y los colmillos"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🦴", x: 750, y: 1000, s: 150, d: T.huesos, mov: "flota" },
        { e: "💀", x: 540, y: 1290, s: 150, d: T.craneo, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.craneo, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.craneo+0.8, texto: "🐘 memoria de elefante" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
