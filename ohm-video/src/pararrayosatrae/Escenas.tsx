import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pararrayosatrae/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  varilla: 2.54, // varilla
  iman: 5.13, // imán
  final: 6.76, // final
  camino: 12.22, // camino
  alto: 16.29, // alto
  chispa: 17.34, // chispa
  cable: 21.38, // cable
  enterradas: 22.69, // enterradas
  paredes: 24.22, // paredes
  tejado: 26.18, // tejado
  yp: 27.86, // ¿Y
  franklin: 29.38, // Franklin
  cometa: 30.47, // cometa
  electricidad: 32.33, // electricidad
  eso: 33.34, // eso
  fin: 35.71, // FIN
};

const FONDO = "#1E1A2E";
const P: Pieza[] = [
  { e: "⚡", x: 540, y: 1060, s: 300 },
  { e: "🏢", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.varilla], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Uniman: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.varilla, T.camino], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "📍", x: 330, y: 1080, s: 170, d: T.varilla, mov: "late" },
        { e: "🧲", x: 750, y: 1080, s: 170, d: T.iman },
      ]}
      bucle={{ d: T.final, hasta: T.camino, texto: "quién lo inventó con una cometa: al final" }}
    />
  );
};

export const E1Uncaminofa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.camino, T.cable], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.camino, "ofrece un camino fácil"], [T.alto, "el punto más alto"], [T.chispa, "lanza una chispa hacia arriba"]]}
      piezas={[
        { e: "🛣️", x: 330, y: 1000, s: 150, d: T.camino, mov: "flota" },
        { e: "🏢", x: 750, y: 1000, s: 150, d: T.alto, mov: "crece" },
        { e: "⚡", x: 540, y: 1290, s: 150, d: T.chispa, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.chispa, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Atierra: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cable, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cable, "baja por un cable grueso"], [T.enterradas, "hasta barras enterradas"], [T.paredes, "sin pasar por las paredes"], [T.tejado, "sin él, atraviesa el tejado"]]}
      piezas={[
        { e: "🔌", x: 330, y: 1000, s: 135, d: T.cable, mov: "sube" },
        { e: "⬇️", x: 750, y: 1000, s: 135, d: T.enterradas, mov: "izq" },
        { e: "🧱", x: 330, y: 1290, s: 135, d: T.paredes, mov: "der" },
        { e: "🏠", x: 750, y: 1290, s: 135, d: T.tejado, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.tejado, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.tejado, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Franklin: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el inventor?"], [T.franklin, "Benjamin Franklin"], [T.cometa, "con una cometa"], [T.electricidad, "demostró que son electricidad"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "👴", x: 750, y: 1000, s: 135, d: T.franklin },
        { e: "🪁", x: 330, y: 1290, s: 135, d: T.cometa, mov: "flota" },
        { e: "⚡", x: 750, y: 1290, s: 135, d: T.electricidad, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.electricidad, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.electricidad+0.8, texto: "⚡ no atrae: guía" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
