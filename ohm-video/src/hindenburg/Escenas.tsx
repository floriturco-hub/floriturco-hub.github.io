import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/hindenburg/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  atlantico: 3.27, // Atlántico
  camarotes: 6.04, // camarotes
  final: 7.20, // final
  hindenburg: 11.05, // Hindenburg
  jumbo: 14.33, // jumbo
  hidrogeno: 15.96, // hidrógeno
  inflamable: 18.33, // inflamable
  jersey: 21.82, // Jersey
  minuto: 23.71, // minuto
  esqueleto: 25.16, // esqueleto
  radio: 30.55, // radio
  yp: 31.27, // ¿Y
  helio: 34.40, // helio
  arde: 35.27, // arde
  eso: 36.11, // eso
  fin: 38.33, // FIN
};

const FONDO = "#1E1A16";
const P: Pieza[] = [
  { e: "🎈", x: 540, y: 1060, s: 300 },
  { e: "🔥", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.atlantico], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Hotelesvol: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.atlantico, T.hindenburg], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🌊", x: 330, y: 1080, s: 170, d: T.atlantico, mov: "late" },
        { e: "🛏️", x: 750, y: 1080, s: 170, d: T.camarotes },
      ]}
      bucle={{ d: T.final, hasta: T.hindenburg, texto: "qué gas usan hoy: al final" }}
    />
  );
};

export const E1Elhindenbu: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.hindenburg, T.jersey], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.hindenburg, "el Hindenburg"], [T.jumbo, "tres aviones jumbo"], [T.hidrogeno, "gracias al hidrógeno"], [T.inflamable, "muy inflamable"]]}
      piezas={[
        { e: "🎈", x: 330, y: 1000, s: 135, d: T.hindenburg, mov: "flota" },
        { e: "✈️", x: 750, y: 1000, s: 135, d: T.jumbo, mov: "crece" },
        { e: "🔥", x: 330, y: 1290, s: 135, d: T.hidrogeno, mov: "cae" },
        { e: "⚠️", x: 750, y: 1290, s: 135, d: T.inflamable, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.inflamable, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Elincendio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.jersey, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.jersey, "en Nueva Jersey"], [T.minuto, "en medio minuto"], [T.esqueleto, "un esqueleto de metal"], [T.radio, "por radio"]]}
      piezas={[
        { e: "🇺🇸", x: 330, y: 1000, s: 135, d: T.jersey, mov: "izq" },
        { e: "⏱️", x: 750, y: 1000, s: 135, d: T.minuto, mov: "der" },
        { e: "🦴", x: 330, y: 1290, s: 135, d: T.esqueleto, mov: "gira" },
        { e: "📻", x: 750, y: 1290, s: 135, d: T.radio, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.radio, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.radio, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Helio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el gas de hoy?"], [T.helio, "usan helio"], [T.arde, "que no arde"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🎈", x: 750, y: 1000, s: 150, d: T.helio, mov: "flota" },
        { e: "🚫", x: 540, y: 1290, s: 150, d: T.arde, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.arde, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.arde+0.8, texto: "🎈 hidrógeno contra helio" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
