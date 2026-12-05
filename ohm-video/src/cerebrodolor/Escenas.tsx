import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cerebrodolor/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  cirugias: 2.54, // cirugías
  despierto: 4.95, // despierto
  final: 6.91, // final
  procesa: 11.05, // procesa
  nociceptores: 14.54, // nociceptores
  dano: 16.80, // daño
  anestesiar: 18.36, // anestesiar
  tocarlo: 21.02, // tocarlo
  habla: 26.04, // habla
  yp: 27.64, // ¿Y
  meninges: 30.98, // meninges
  vasos: 31.86, // vasos
  musculos: 33.09, // músculos
  eso: 34.04, // eso
  fin: 36.07, // FIN
};

const FONDO = "#221A2E";
const P: Pieza[] = [
  { e: "🧠", x: 540, y: 1060, s: 300 },
  { e: "🔪", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.cirugias], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Cirugiades: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cirugias, T.procesa], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🏥", x: 330, y: 1080, s: 170, d: T.cirugias, mov: "late" },
        { e: "😳", x: 750, y: 1080, s: 170, d: T.despierto },
      ]}
      bucle={{ d: T.final, hasta: T.procesa, texto: "de dónde sale la jaqueca: al final" }}
    />
  );
};

export const E1Sinsensore: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.procesa, T.anestesiar], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.procesa, "procesa el dolor del cuerpo"], [T.nociceptores, "pero no tiene nociceptores"], [T.dano, "los sensores de daño"]]}
      piezas={[
        { e: "🧠", x: 330, y: 1000, s: 150, d: T.procesa, mov: "flota" },
        { e: "🚫", x: 750, y: 1000, s: 150, d: T.nociceptores, mov: "crece" },
        { e: "⚠️", x: 540, y: 1290, s: 150, d: T.dano, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.dano, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Sepuedetoc: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.anestesiar, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.anestesiar, "se anestesia piel y cráneo"], [T.tocarlo, "y se puede tocar sin dolor"], [T.habla, "así cuidan las zonas del habla"]]}
      piezas={[
        { e: "💉", x: 330, y: 1000, s: 150, d: T.anestesiar, mov: "sube" },
        { e: "✋", x: 750, y: 1000, s: 150, d: T.tocarlo, mov: "izq" },
        { e: "🗣️", x: 540, y: 1290, s: 150, d: T.habla, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.habla, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.habla, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Lodealrede: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el dolor de cabeza?"], [T.meninges, "viene de las meninges"], [T.vasos, "los vasos sanguíneos"], [T.musculos, "y los músculos"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🧣", x: 750, y: 1000, s: 135, d: T.meninges, mov: "late" },
        { e: "🩸", x: 330, y: 1290, s: 135, d: T.vasos },
        { e: "💪", x: 750, y: 1290, s: 135, d: T.musculos, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.musculos, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.musculos+0.8, texto: "🧠 el cerebro no duele" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
