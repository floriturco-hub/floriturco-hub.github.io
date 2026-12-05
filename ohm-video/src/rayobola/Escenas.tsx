import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/rayobola/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  siglos: 2.87, // siglos
  tormenta: 5.89, // tormenta
  final: 7.05, // final
  globulares: 10.62, // globulares
  naranja: 15.16, // naranja
  ventanas: 17.67, // ventanas
  estallido: 20.14, // estallido
  dudaban: 21.96, // dudaban
  silicio: 26.07, // silicio
  microondas: 29.38, // microondas
  plasma: 31.13, // plasma
  yp: 31.93, // ¿Y
  china: 33.96, // China
  casualidad: 36.22, // casualidad
  eso: 37.24, // eso
  fin: 39.42, // FIN
};

const FONDO = "#16142A";
const P: Pieza[] = [
  { e: "⚡", x: 540, y: 1060, s: 300 },
  { e: "⚪", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.siglos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Esferasdel: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.siglos, T.globulares], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "📜", x: 330, y: 1080, s: 170, d: T.siglos, mov: "late" },
        { e: "⛈️", x: 750, y: 1080, s: 170, d: T.tormenta },
      ]}
      bucle={{ d: T.final, hasta: T.globulares, texto: "cómo lo captaron en video: al final" }}
    />
  );
};

export const E1Centellas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.globulares, T.dudaban], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.globulares, "rayos globulares"], [T.naranja, "del tamaño de una naranja"], [T.ventanas, "atraviesan ventanas"], [T.estallido, "con un estallido"]]}
      piezas={[
        { e: "⚪", x: 330, y: 1000, s: 135, d: T.globulares, mov: "flota" },
        { e: "🍊", x: 750, y: 1000, s: 135, d: T.naranja, mov: "crece" },
        { e: "🪟", x: 330, y: 1290, s: 135, d: T.ventanas, mov: "cae" },
        { e: "💥", x: 750, y: 1290, s: 135, d: T.estallido, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.estallido, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Lasteorias: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.dudaban, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.dudaban, "muchos dudaban"], [T.silicio, "vaporiza silicio"], [T.microondas, "microondas atrapadas"], [T.plasma, "una burbuja de plasma"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.dudaban, mov: "izq" },
        { e: "🪨", x: 750, y: 1000, s: 135, d: T.silicio, mov: "der" },
        { e: "📡", x: 330, y: 1290, s: 135, d: T.microondas, mov: "gira" },
        { e: "⚡", x: 750, y: 1290, s: 135, d: T.plasma, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.plasma, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.plasma, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elvideo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el video?"], [T.china, "en China"], [T.casualidad, "por casualidad"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🇨🇳", x: 750, y: 1000, s: 150, d: T.china, mov: "flota" },
        { e: "🎥", x: 540, y: 1290, s: 150, d: T.casualidad, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.casualidad, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.casualidad+0.8, texto: "⚡ un rayo redondo" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
