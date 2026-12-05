import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/arenaloro/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  tropicales: 3.27, // tropicales
  pez: 6.04, // pez
  final: 6.76, // final
  loro: 10.76, // loro
  pico: 12.51, // pico
  corales: 13.82, // corales
  algas: 14.98, // algas
  carbonato: 16.73, // carbonato
  muelen: 19.96, // muelen
  fina: 22.55, // fina
  maldivas: 24.58, // Maldivas
  yp: 27.56, // ¿Y
  grande: 29.45, // grande
  kilos: 31.27, // kilos
  eso: 32.36, // eso
  fin: 34.91, // FIN
};

const FONDO = "#1A2A30";
const P: Pieza[] = [
  { e: "🏝️", x: 540, y: 1060, s: 300 },
  { e: "🐠", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.tropicales], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Arenadepez: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.tropicales, T.loro], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🏝️", x: 330, y: 1080, s: 170, d: T.tropicales, mov: "late" },
        { e: "🐠", x: 750, y: 1080, s: 170, d: T.pez },
      ]}
      bucle={{ d: T.final, hasta: T.loro, texto: "cuánta arena hace uno: al final" }}
    />
  );
};

export const E1Unpico: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.loro, T.carbonato], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.loro, "el pez loro"], [T.pico, "tiene un pico"], [T.corales, "raspa los corales"], [T.algas, "para comerse las algas"]]}
      piezas={[
        { e: "🐠", x: 330, y: 1000, s: 135, d: T.loro, mov: "flota" },
        { e: "🦜", x: 750, y: 1000, s: 135, d: T.pico, mov: "crece" },
        { e: "🪸", x: 330, y: 1290, s: 135, d: T.corales, mov: "cae" },
        { e: "🌿", x: 750, y: 1290, s: 135, d: T.algas, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.algas, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Lomuele: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.carbonato, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.carbonato, "se traga carbonato de calcio"], [T.muelen, "otros dientes lo muelen"], [T.fina, "lo expulsa como arena fina"], [T.maldivas, "en islas como las Maldivas"]]}
      piezas={[
        { e: "CaCO₃", x: 330, y: 1000, s: 101, d: T.carbonato, mov: "crece", txt: true, color: C.cyan },
        { e: "⚙️", x: 750, y: 1000, s: 135, d: T.muelen, mov: "der" },
        { e: "🏖️", x: 330, y: 1290, s: 135, d: T.fina, mov: "gira" },
        { e: "🇲🇻", x: 750, y: 1290, s: 135, d: T.maldivas, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.maldivas, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.maldivas, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Cientosdek: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y cuánta arena?"], [T.grande, "un pez loro grande"], [T.kilos, "cientos de kilos al año"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🐟", x: 750, y: 1000, s: 150, d: T.grande, mov: "flota" },
        { e: "cientos de kg", x: 540, y: 1290, s: 112, d: T.kilos, mov: "crece", txt: true, color: C.white },
      ]}
      fx={[{ k: "destello", d: T.kilos, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.kilos+0.8, texto: "🏝️ playas hechas por peces" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
