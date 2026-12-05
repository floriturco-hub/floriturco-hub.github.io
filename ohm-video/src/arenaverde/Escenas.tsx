import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/arenaverde/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  hawai: 2.33, // Hawái
  oliva: 4.87, // oliva
  final: 6.47, // final
  papakolea: 10.40, // Papakolea
  volcanico: 12.84, // volcánico
  olivino: 16.14, // olivino
  olas: 18.18, // olas
  pesado: 22.33, // pesado
  peridoto: 28.58, // peridoto
  yp: 29.55, // ¿Y
  desgasta: 31.78, // desgasta
  milenios: 34.18, // milenios
  eso: 36.58, // eso
  fin: 38.26, // FIN
};

const FONDO = "#142A1E";
const P: Pieza[] = [
  { e: "🏝️", x: 540, y: 1060, s: 300 },
  { e: "💚", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.hawai], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Verdeoliva: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.hawai, T.papakolea], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🌺", x: 330, y: 1080, s: 170, d: T.hawai, mov: "late" },
        { e: "🫒", x: 750, y: 1080, s: 170, d: T.oliva },
      ]}
      bucle={{ d: T.final, hasta: T.papakolea, texto: "por qué es tan rara: al final" }}
    />
  );
};

export const E1Olivino: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.papakolea, T.olas], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.papakolea, "se llama Papakolea"], [T.volcanico, "un cono volcánico"], [T.olivino, "un mineral llamado olivino"]]}
      piezas={[
        { e: "🏝️", x: 330, y: 1000, s: 150, d: T.papakolea, mov: "flota" },
        { e: "🌋", x: 750, y: 1000, s: 150, d: T.volcanico, mov: "crece" },
        { e: "💚", x: 540, y: 1290, s: 150, d: T.olivino, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.olivino, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Elmarsepar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.olas, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.olas, "las olas rompían el cono"], [T.pesado, "más pesado que la ceniza"], [T.peridoto, "se llama peridoto"]]}
      piezas={[
        { e: "🌊", x: 330, y: 1000, s: 150, d: T.olas, mov: "sube" },
        { e: "⚖️", x: 750, y: 1000, s: 150, d: T.pesado, mov: "izq" },
        { e: "💎", x: 540, y: 1290, s: 150, d: T.peridoto, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.peridoto, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.peridoto, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Sedesgasta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y por qué es tan rara?"], [T.desgasta, "se desgasta rápido"], [T.milenios, "en unos milenios"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "⏳", x: 750, y: 1000, s: 150, d: T.desgasta, mov: "late" },
        { e: "🕰️", x: 540, y: 1290, s: 150, d: T.milenios },
      ]}
      fx={[{ k: "destello", d: T.milenios, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.milenios+0.8, texto: "💚 una playa de gemas" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
