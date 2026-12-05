import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/apolocomputadora/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  apolo: 3.64, // Apolo
  kilobytes: 5.09, // kilobytes
  final: 6.76, // final
  celular: 9.38, // celular
  millones: 10.33, // millones
  ruta: 12.95, // ruta
  cuidado: 16.87, // cuidado
  hamilton: 18.04, // Hamilton
  once: 21.60, // once
  alarmas: 22.40, // alarmas
  descarto: 23.71, // descartó
  yp: 25.55, // ¿Y
  cobre: 28.66, // cobre
  anillos: 31.05, // anillos
  costureras: 33.09, // costureras
  eso: 34.29, // eso
  fin: 36.29, // FIN
};

const FONDO = "#141A2A";
const P: Pieza[] = [
  { e: "🚀", x: 540, y: 1060, s: 300 },
  { e: "💾", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.apolo], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Cuatrokilo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.apolo, T.celular], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🚀", x: 330, y: 1080, s: 170, d: T.apolo, mov: "late" },
        { e: "4 KB", x: 750, y: 1080, s: 127, d: T.kilobytes, mov: "crece", txt: true, color: C.white },
      ]}
      bucle={{ d: T.final, hasta: T.celular, texto: "cómo estaba tejida su memoria: al final" }}
    />
  );
};

export const E1Tucelular: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.celular, T.hamilton], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.celular, "tu celular"], [T.ruta, "calculaba la ruta"], [T.cuidado, "con muchísimo cuidado"]]}
      piezas={[
        { e: "📱", x: 330, y: 1000, s: 135, d: T.celular, mov: "flota" },
        { e: "millones de veces", x: 750, y: 1000, s: 101, d: T.millones, mov: "crece", txt: true, color: C.yellow },
        { e: "🗺️", x: 330, y: 1290, s: 135, d: T.ruta, mov: "cae" },
        { e: "✍️", x: 750, y: 1290, s: 135, d: T.cuidado, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.cuidado, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Alarmas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.hamilton, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.hamilton, "Margaret Hamilton"], [T.once, "el Apolo once"], [T.alarmas, "saltaron alarmas"], [T.descarto, "descartó tareas"]]}
      piezas={[
        { e: "👩‍💻", x: 330, y: 1000, s: 135, d: T.hamilton, mov: "izq" },
        { e: "Apolo 11", x: 750, y: 1000, s: 101, d: T.once, mov: "crece", txt: true, color: C.cyan },
        { e: "🚨", x: 330, y: 1290, s: 135, d: T.alarmas, mov: "gira" },
        { e: "🗑️", x: 750, y: 1290, s: 135, d: T.descarto, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.descarto, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.descarto, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Memoriatej: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la memoria tejida?"], [T.cobre, "hilos de cobre"], [T.anillos, "anillos magnéticos"], [T.costureras, "tejidos por costureras"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🧵", x: 750, y: 1000, s: 135, d: T.cobre, mov: "flota" },
        { e: "💍", x: 330, y: 1290, s: 135, d: T.anillos, mov: "crece" },
        { e: "🪡", x: 750, y: 1290, s: 135, d: T.costureras, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.costureras, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.costureras+0.8, texto: "🚀 la Luna con 4 KB" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
