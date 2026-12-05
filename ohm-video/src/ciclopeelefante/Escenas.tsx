import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/ciclopeelefante/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  griegas: 2.47, // griegas
  frente: 5.31, // frente
  final: 6.62, // final
  sicilia: 10.40, // Sicilia
  craneos: 12.65, // cráneos
  agujero: 15.64, // agujero
  trompa: 18.91, // trompa
  enanos: 20.95, // enanos
  catorce: 26.33, // catorce
  yp: 27.23, // ¿Y
  comida: 29.09, // comida
  caballo: 32.44, // caballo
  eso: 33.31, // eso
  fin: 35.34, // FIN
};

const FONDO = "#26221A";
const P: Pieza[] = [
  { e: "👁️", x: 540, y: 1060, s: 300 },
  { e: "🐘", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.griegas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Unsoloojo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.griegas, T.sicilia], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🏛️", x: 330, y: 1080, s: 170, d: T.griegas, mov: "late" },
        { e: "👁️", x: 750, y: 1080, s: 170, d: T.frente },
      ]}
      bucle={{ d: T.final, hasta: T.sicilia, texto: "de qué tamaño eran: al final" }}
    />
  );
};

export const E1Craneosgig: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.sicilia, T.trompa], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.sicilia, "en Sicilia y Creta"], [T.craneos, "cráneos enormes"], [T.agujero, "un gran agujero"]]}
      piezas={[
        { e: "🏝️", x: 330, y: 1000, s: 150, d: T.sicilia, mov: "flota" },
        { e: "💀", x: 750, y: 1000, s: 150, d: T.craneos, mov: "crece" },
        { e: "🕳️", x: 540, y: 1290, s: 150, d: T.agujero, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.agujero, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Latrompa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.trompa, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.trompa, "el hueco de la trompa"], [T.enanos, "elefantes enanos"], [T.catorce, "en mil novecientos catorce"]]}
      piezas={[
        { e: "🐘", x: 330, y: 1000, s: 150, d: T.trompa, mov: "sube" },
        { e: "🐘", x: 750, y: 1000, s: 150, d: T.enanos, mov: "izq" },
        { e: "1914", x: 540, y: 1290, s: 112, d: T.catorce, mov: "crece", txt: true, color: C.cyan },
      ]}
      fx={[{ k: "destello", d: T.catorce, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.catorce, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elefantese: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y aquellos elefantes?"], [T.comida, "con poca comida"], [T.caballo, "del tamaño de un caballo"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🌿", x: 750, y: 1000, s: 150, d: T.comida, mov: "late" },
        { e: "🐎", x: 540, y: 1290, s: 150, d: T.caballo },
      ]}
      fx={[{ k: "destello", d: T.caballo, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.caballo+0.8, texto: "👁️ un mito de hueso" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
