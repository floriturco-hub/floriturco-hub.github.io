import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/microondasplato/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  helada: 3.42, // helada
  quemada: 4.58, // quemada
  final: 6.18, // final
  rebotan: 10.84, // rebotan
  suman: 13.74, // suman
  cancelan: 15.96, // cancelan
  quietos: 18.47, // quietos
  seis: 19.82, // seis
  manchas: 22.25, // manchas
  reparte: 25.02, // reparte
  yp: 26.21, // ¿Y
  derrite: 28.07, // derrite
  frecuencia: 32.22, // frecuencia
  eso: 33.82, // eso
  fin: 35.49, // FIN
};

const FONDO = "#2A2218";
const P: Pieza[] = [
  { e: "🍿", x: 540, y: 1060, s: 300 },
  { e: "🔄", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.helada], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Amanchas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.helada, T.rebotan], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🧊", x: 330, y: 1080, s: 170, d: T.helada, mov: "late" },
        { e: "🔥", x: 750, y: 1080, s: 170, d: T.quemada },
      ]}
      bucle={{ d: T.final, hasta: T.rebotan, texto: "la velocidad de la luz con chocolate: al final" }}
    />
  );
};

export const E1Ondasquere: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.rebotan, T.quietos], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.rebotan, "las ondas rebotan"], [T.suman, "donde se suman, mucha energía"], [T.cancelan, "donde se cancelan, nada"]]}
      piezas={[
        { e: "🎱", x: 330, y: 1000, s: 150, d: T.rebotan, mov: "flota" },
        { e: "➕", x: 750, y: 1000, s: 150, d: T.suman, mov: "crece" },
        { e: "➖", x: 540, y: 1290, s: 150, d: T.cancelan, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.cancelan, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Puntosfijo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.quietos, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.quietos, "esos puntos están quietos"], [T.seis, "separados unos 6 cm"], [T.manchas, "se cocinaría a manchas"], [T.reparte, "el plato reparte el calor"]]}
      piezas={[
        { e: "📍", x: 330, y: 1000, s: 135, d: T.quietos, mov: "sube" },
        { e: "6 cm", x: 750, y: 1000, s: 101, d: T.seis, mov: "crece", txt: true, color: C.cyan },
        { e: "🟤", x: 330, y: 1290, s: 135, d: T.manchas, mov: "der" },
        { e: "🔄", x: 750, y: 1290, s: 135, d: T.reparte, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.reparte, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.reparte, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elchocolat: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el chocolate?"], [T.derrite, "se derrite en manchas"], [T.frecuencia, "por la frecuencia del aparato"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🍫", x: 750, y: 1000, s: 150, d: T.derrite },
        { e: "📡", x: 540, y: 1290, s: 150, d: T.frecuencia, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.frecuencia, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.frecuencia+0.8, texto: "🍫 velocidad de la luz en tu cocina" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
