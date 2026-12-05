import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/velasoplar/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  soplas: 2.25, // Soplas
  brasas: 4.91, // brasas
  final: 6.69, // final
  tres: 9.60, // tres
  derrite: 14.18, // derrite
  mecha: 15.86, // mecha
  vapor: 18.44, // vapor
  arrastras: 20.44, // arrastras
  enfrias: 22.40, // enfrías
  combustible: 27.60, // combustible
  yp: 28.58, // ¿Y
  carbon: 31.05, // carbón
  oxigeno: 35.13, // oxígeno
  eso: 36.22, // eso
  fin: 38.04, // FIN
};

const FONDO = "#2A1A14";
const P: Pieza[] = [
  { e: "🕯️", x: 540, y: 1060, s: 300 },
  { e: "💨", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.soplas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Velavsbras: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.soplas, T.tres], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "💨", x: 330, y: 1080, s: 170, d: T.soplas, mov: "late" },
        { e: "🔥", x: 750, y: 1080, s: 170, d: T.brasas },
      ]}
      bucle={{ d: T.final, hasta: T.tres, texto: "por qué la diferencia: al final" }}
    />
  );
};

export const E1Ardeelvapo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.tres, T.arrastras], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.tres, "una llama necesita tres cosas"], [T.derrite, "el calor derrite la cera"], [T.mecha, "sube por la mecha"], [T.vapor, "y arde el vapor"]]}
      piezas={[
        { e: "3", x: 330, y: 1000, s: 101, d: T.tres, mov: "crece", txt: true, color: C.yellow },
        { e: "🫠", x: 750, y: 1000, s: 135, d: T.derrite, mov: "crece" },
        { e: "🕯️", x: 330, y: 1290, s: 135, d: T.mecha, mov: "cae" },
        { e: "💨", x: 750, y: 1290, s: 135, d: T.vapor, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.vapor, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Loarrastra: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.arrastras, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.arrastras, "arrastras el vapor"], [T.enfrias, "y enfrías la zona"], [T.combustible, "se queda sin combustible"]]}
      piezas={[
        { e: "🌬️", x: 330, y: 1000, s: 150, d: T.arrastras, mov: "izq" },
        { e: "🧊", x: 750, y: 1000, s: 150, d: T.enfrias, mov: "der" },
        { e: "🚫", x: 540, y: 1290, s: 150, d: T.combustible, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.combustible, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.combustible, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Carbonsoli: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y las brasas?"], [T.carbon, "el combustible es sólido"], [T.oxigeno, "tu soplido le da oxígeno"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "⚫", x: 750, y: 1000, s: 150, d: T.carbon },
        { e: "💨", x: 540, y: 1290, s: 150, d: T.oxigeno, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.oxigeno, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.oxigeno+0.8, texto: "🕯️ soplar = quitarle el combustible" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
