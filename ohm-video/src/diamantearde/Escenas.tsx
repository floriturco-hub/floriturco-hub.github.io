import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/diamantearde/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  duro: 2.40, // duro
  fuego: 4.95, // fuego
  final: 5.75, // final
  carbono: 8.95, // carbono
  grafito: 10.58, // grafito
  capas: 13.60, // capas
  red: 16.14, // red
  ochocientos: 20.29, // ochocientos
  oxigeno: 21.45, // oxígeno
  dioxido: 22.84, // dióxido
  cenizas: 25.20, // cenizas
  yp: 26.04, // ¿Y
  profundidad: 31.34, // profundidad
  plantas: 33.45, // plantas
  eso: 34.84, // eso
  fin: 36.58, // FIN
};

const FONDO = "#1E1E2E";
const P: Pieza[] = [
  { e: "💎", x: 540, y: 1060, s: 300 },
  { e: "🔥", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.duro], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Lomasduro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.duro, T.carbono], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "💎", x: 330, y: 1080, s: 170, d: T.duro, mov: "late" },
        { e: "🔥", x: 750, y: 1080, s: 170, d: T.fuego },
      ]}
      bucle={{ d: T.final, hasta: T.carbono, texto: "si viene del carbón: al final" }}
    />
  );
};

export const E1Comounlapi: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.carbono, T.ochocientos], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.carbono, "es carbono puro"], [T.grafito, "como el grafito"], [T.capas, "en el grafito, capas"], [T.red, "en el diamante, una red rígida"]]}
      piezas={[
        { e: "C", x: 330, y: 1000, s: 101, d: T.carbono, mov: "crece", txt: true, color: C.yellow },
        { e: "✏️", x: 750, y: 1000, s: 135, d: T.grafito, mov: "crece" },
        { e: "📚", x: 330, y: 1290, s: 135, d: T.capas, mov: "cae" },
        { e: "💠", x: 750, y: 1290, s: 135, d: T.red, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.red, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Desaparece: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.ochocientos, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.ochocientos, "a 800 grados"], [T.oxigeno, "con oxígeno"], [T.dioxido, "se vuelve CO₂"], [T.cenizas, "sin cenizas"]]}
      piezas={[
        { e: "800 °C", x: 330, y: 1000, s: 101, d: T.ochocientos, mov: "crece", txt: true, color: C.cyan },
        { e: "💨", x: 750, y: 1000, s: 135, d: T.oxigeno, mov: "der" },
        { e: "CO₂", x: 330, y: 1290, s: 101, d: T.dioxido, mov: "crece", txt: true, color: C.cyan },
        { e: "🚫", x: 750, y: 1290, s: 135, d: T.cenizas, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.cenizas, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.cenizas, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Noescarbon: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el carbón?"], [T.profundidad, "se forman a 150 km de profundidad"], [T.plantas, "antes de las plantas del carbón"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "⬇️", x: 750, y: 1000, s: 150, d: T.profundidad, mov: "flota" },
        { e: "🌿", x: 540, y: 1290, s: 150, d: T.plantas, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.plantas, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.plantas+0.8, texto: "💎 carbono que se quema" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
