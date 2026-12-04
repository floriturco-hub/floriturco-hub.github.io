import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/modorracomer/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Somnolencia posprandial: no es por robo de sangre al cerebro (el flujo cerebral se mantiene); activación parasimpática, triptófano facilitado por carbohidratos (serotonina/melatonina) y bajón circadiano de primera hora de la tarde.
export const T = {
  terminas: 2.04, // terminas
  parpados: 3.85, // párpados
  final: 5.02, // final
  sangre: 9.02, // sangre
  cerebro: 10.91, // cerebro
  asi: 12.65, // así
  digestion: 16.29, // digestión
  reposo: 18.47, // reposo
  carbohidratos: 20.36, // carbohidratos
  triptofano: 21.89, // triptófano
  serotonina: 24.36, // serotonina
  grasosas: 28.14, // grasosas
  yp: 29.99, // ¿Y
  reloj: 31.31, // reloj
  bajada: 32.44, // bajada
  tarde: 34.69, // tarde
  eso: 35.34, // eso
  fin: 37.09, // FIN
};

const FONDO = "#2A2416";
const P: Pieza[] = [
  { e: "🍝", x: 540, y: 1180, s: 220 },
  { e: "😴", x: 540, y: 940, s: 220 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.terminas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.terminas, T.sangre], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🍽️", x: 320, y: 1060, s: 200, d: T.terminas },
        { e: "🥱", x: 720, y: 1060, s: 220, d: T.parpados, mov: "late" },
      ]}
      fx={[{ k: "onda", d: T.parpados, x: 720, y: 1060, color: C.orange }]}
      bucle={{ d: T.final, hasta: T.sangre, texto: "por qué pasa aunque comas poco: al final" }}
    />
  );
};

export const Mito: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.sangre, T.digestion], [1, 1.05])}
      fondo={FONDO}
      golpe={T.asi}
      titulos={[[T.sangre, "¿la sangre se va al estómago?"], [T.asi, "no es así"], [T.asi+0.8, "el cerebro mantiene su flujo"]]}
      piezas={[
        { e: "🩸", x: 360, y: 1040, s: 160, d: T.sangre, mov: "cae" },
        { e: "🧠", x: 720, y: 1040, s: 200, d: T.cerebro },
        { e: "❌", x: 360, y: 1040, s: 220, d: T.asi },
        { e: "✅", x: 720, y: 1260, s: 120, d: T.asi+0.8 },
      ]}
      fx={[{ k: "onda", d: T.asi, x: 360, y: 1040, color: C.red }]}
    />
  );
};

export const Reposo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.digestion, T.carbohidratos], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.digestion, "la digestión activa el sistema nervioso del reposo"]]}
      piezas={[
        { e: "🛋️", x: 540, y: 1060, s: 260, d: T.digestion, mov: "late" },
        { e: "💤", x: 780, y: 900, s: 120, d: T.reposo, mov: "flota" },
      ]}
      fx={[{ k: "particulas", d: T.reposo, x: 540, y: 1060, color: C.cyan }]}
    />
  );
};

export const Triptofano: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.carbohidratos, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.carbohidratos, "los carbohidratos ayudan a que llegue triptófano"], [T.serotonina, "con él se fabrican serotonina y melatonina"], [T.grasosas, "comidas grandes y grasosas lo empeoran"]]}
      piezas={[
        { e: "🍚", x: 300, y: 1000, s: 150, d: T.carbohidratos },
        { e: "🧠", x: 760, y: 1000, s: 170, d: T.triptofano, mov: "late" },
        { e: "🌙", x: 760, y: 1240, s: 120, d: T.serotonina },
        { e: "🍔", x: 300, y: 1240, s: 140, d: T.grasosas, mov: "sube" },
      ]}
      fx={[{ k: "rayo", d: T.triptofano, x: 300, y: 1000, color: C.purpleLight }, { k: "destello", d: T.grasosas, x: 300, y: 1240, color: C.orange }]}
    />
  );
};

export const Reloj: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y si comes poco?"], [T.reloj, "tu reloj interno"], [T.bajada, "tiene una bajada natural de energía"]]}
      piezas={[
        { e: "⏰", x: 540, y: 1000, s: 220, d: T.reloj, mov: "late" },
        { e: "📉", x: 800, y: 1220, s: 130, d: T.bajada, mov: "der" },
      ]}
      fx={[{ k: "onda", d: T.reloj, x: 540, y: 1000, color: C.yellow }]}
      tarjeta={{ d: T.tarde, texto: "🕑 a primera hora de la tarde" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
