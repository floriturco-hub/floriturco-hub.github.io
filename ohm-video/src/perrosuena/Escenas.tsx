import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/perrosuena/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  patas: 2.40, // patas
  grune: 3.78, // gruñe
  final: 6.91, // final
  fases: 10.47, // fases
  rem: 12.73, // REM
  parecida: 16.14, // parecida
  ratas: 17.16, // ratas
  laberinto: 20.29, // laberinto
  reviven: 23.86, // reviven
  perseguir: 26.33, // perseguir
  yp: 27.49, // ¿Y
  cachorros: 29.53, // cachorros
  grandes: 33.16, // grandes
  eso: 35.56, // eso
  fin: 37.60, // FIN
};

const FONDO = "#1E1A26";
const P: Pieza[] = [
  { e: "🐶", x: 540, y: 1060, s: 300 },
  { e: "💭", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.patas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Patasenmar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.patas, T.fases], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🐾", x: 330, y: 1080, s: 170, d: T.patas, mov: "late" },
        { e: "😴", x: 750, y: 1080, s: 170, d: T.grune },
      ]}
      bucle={{ d: T.final, hasta: T.fases, texto: "qué perros sueñan más: al final" }}
    />
  );
};

export const E1Faserem: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.fases, T.ratas], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.fases, "tienen fases de sueño"], [T.rem, "incluida la REM"], [T.parecida, "actividad muy parecida"]]}
      piezas={[
        { e: "🌙", x: 330, y: 1000, s: 150, d: T.fases, mov: "flota" },
        { e: "🧠", x: 750, y: 1000, s: 150, d: T.rem, mov: "crece" },
        { e: "🟰", x: 540, y: 1290, s: 150, d: T.parecida, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.parecida, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Revivensud: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.ratas, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.ratas, "en ratas"], [T.laberinto, "repetía el laberinto"], [T.reviven, "reviven su día"], [T.perseguir, "correr o perseguir"]]}
      piezas={[
        { e: "🐀", x: 330, y: 1000, s: 135, d: T.ratas, mov: "sube" },
        { e: "🌀", x: 750, y: 1000, s: 135, d: T.laberinto, mov: "izq" },
        { e: "🔁", x: 330, y: 1290, s: 135, d: T.reviven, mov: "der" },
        { e: "🎾", x: 750, y: 1290, s: 135, d: T.perseguir, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.perseguir, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.perseguir, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Chicosygra: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y qué perros sueñan más?"], [T.cachorros, "los cachorros y pequeños"], [T.grandes, "los grandes, menos"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🐶", x: 750, y: 1000, s: 150, d: T.cachorros },
        { e: "🐕", x: 540, y: 1290, s: 150, d: T.grandes, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.grandes, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.grandes+0.8, texto: "🐶 sueña con su día" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
