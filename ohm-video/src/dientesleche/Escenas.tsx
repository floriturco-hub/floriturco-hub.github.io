import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/dientesleche/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  ninos: 2.04, // niños
  grandes: 4.91, // grandes
  final: 5.82, // final
  mandibula: 9.24, // mandíbula
  cara: 13.09, // cara
  empuja: 16.51, // empuja
  raiz: 20.00, // raíz
  flojo: 21.89, // flojo
  treinta: 25.96, // treinta
  yp: 29.38, // ¿Y
  pulpa: 30.69, // pulpa
  madre: 31.86, // madre
  reparar: 33.74, // reparar
  eso: 35.20, // eso
  fin: 36.66, // FIN
};

const FONDO = "#2A2420";
const P: Pieza[] = [
  { e: "🦷", x: 540, y: 1060, s: 300 },
  { e: "🧒", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.ninos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Veintedien: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.ninos, T.mandibula], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🧒", x: 330, y: 1080, s: 170, d: T.ninos, mov: "late" },
        { e: "🦷", x: 750, y: 1080, s: 170, d: T.grandes },
      ]}
      bucle={{ d: T.final, hasta: T.mandibula, texto: "por qué guardarlos: al final" }}
    />
  );
};

export const E1Unabocapeq: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.mandibula, T.raiz], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.mandibula, "una mandíbula pequeña"], [T.cara, "al crecer la cara"], [T.empuja, "el definitivo empuja"]]}
      piezas={[
        { e: "🦷", x: 330, y: 1000, s: 150, d: T.mandibula, mov: "flota" },
        { e: "🧒", x: 750, y: 1000, s: 150, d: T.cara, mov: "crece" },
        { e: "⬆️", x: 540, y: 1290, s: 150, d: T.empuja, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.empuja, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Laraiz: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.raiz, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.raiz, "disuelven la raíz"], [T.flojo, "queda flojo"], [T.treinta, "por treinta y dos"]]}
      piezas={[
        { e: "🌱", x: 330, y: 1000, s: 150, d: T.raiz, mov: "sube" },
        { e: "🦷", x: 750, y: 1000, s: 150, d: T.flojo, mov: "izq" },
        { e: "32", x: 540, y: 1290, s: 112, d: T.treinta, mov: "crece", txt: true, color: C.cyan },
      ]}
      fx={[{ k: "destello", d: T.treinta, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.treinta, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Celulasmad: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y guardarlos?"], [T.pulpa, "su pulpa"], [T.madre, "células madre"], [T.reparar, "reparar tejidos"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🦷", x: 750, y: 1000, s: 135, d: T.pulpa, mov: "late" },
        { e: "🧬", x: 330, y: 1290, s: 135, d: T.madre },
        { e: "🩹", x: 750, y: 1290, s: 135, d: T.reparar, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.reparar, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.reparar+0.8, texto: "🦷 dientes de repuesto" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
