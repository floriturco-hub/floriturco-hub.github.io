import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/astronautaduerme/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  estacion: 2.62, // Estación
  cama: 5.60, // cama
  final: 7.20, // final
  cabina: 12.65, // cabina
  saco: 14.69, // saco
  cremallera: 18.33, // cremallera
  brazos: 19.64, // brazos
  antifaz: 22.84, // antifaz
  dieciseis: 24.04, // dieciséis
  yp: 26.04, // ¿Y
  caliente: 28.29, // caliente
  dioxido: 29.75, // dióxido
  corriente: 33.31, // corriente
  eso: 36.36, // eso
  fin: 39.34, // FIN
};

const FONDO = "#141A2A";
const P: Pieza[] = [
  { e: "👨‍🚀", x: 540, y: 1060, s: 300 },
  { e: "💤", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.estacion], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Sinarriba: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.estacion, T.cabina], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🛰️", x: 330, y: 1080, s: 170, d: T.estacion, mov: "late" },
        { e: "🛏️", x: 750, y: 1080, s: 170, d: T.cama },
      ]}
      bucle={{ d: T.final, hasta: T.cabina, texto: "por qué el ventilador: al final" }}
    />
  );
};

export const E1Unarmario: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cabina, T.brazos], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cabina, "una cabina del tamaño de un armario"], [T.saco, "un saco sujeto a la pared"], [T.cremallera, "cierran la cremallera"]]}
      piezas={[
        { e: "🚪", x: 330, y: 1000, s: 150, d: T.cabina, mov: "flota" },
        { e: "🛌", x: 750, y: 1000, s: 150, d: T.saco, mov: "crece" },
        { e: "🤐", x: 540, y: 1290, s: 150, d: T.cremallera, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.cremallera, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E216amanecer: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.brazos, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.brazos, "sujetan los brazos"], [T.antifaz, "muchos usan antifaz"], [T.dieciseis, "ven 16 amaneceres al día"]]}
      piezas={[
        { e: "💪", x: 330, y: 1000, s: 150, d: T.brazos, mov: "sube" },
        { e: "😴", x: 750, y: 1000, s: 150, d: T.antifaz, mov: "izq" },
        { e: "16", x: 540, y: 1290, s: 112, d: T.dieciseis, mov: "crece", txt: true, color: C.cyan },
      ]}
      fx={[{ k: "destello", d: T.dieciseis, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.dieciseis, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Unanubedec: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el ventilador?"], [T.caliente, "el aire caliente no sube"], [T.dioxido, "el CO₂ se queda en la cabeza"], [T.corriente, "hace falta una corriente"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🔥", x: 750, y: 1000, s: 135, d: T.caliente, mov: "late" },
        { e: "CO₂", x: 330, y: 1290, s: 101, d: T.dioxido, mov: "crece", txt: true, color: C.white },
        { e: "🌀", x: 750, y: 1290, s: 135, d: T.corriente, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.corriente, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.corriente+0.8, texto: "👨‍🚀 sin aire en movimiento, se asfixian" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
