import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pupilainteres/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  pupilas: 2.25, // pupilas
  luz: 4.07, // luz
  final: 5.53, // final
  oscuridad: 9.38, // oscuridad
  interesa: 11.53, // interesa
  automatico: 14.62, // automático
  fingirlo: 18.00, // fingirlo
  atrae: 20.22, // atrae
  problema: 21.45, // problema
  cancion: 22.95, // canción
  psicologos: 24.33, // psicólogos
  yp: 27.73, // ¿Y
  belladona: 29.38, // belladona
  atractivas: 32.00, // atractivas
  eso: 33.13, // eso
  fin: 35.20, // FIN
};

const FONDO = "#1E1A2A";
const P: Pieza[] = [
  { e: "👁️", x: 540, y: 1060, s: 300 },
  { e: "💘", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.pupilas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Sincambiar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.pupilas, T.oscuridad], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "👁️", x: 330, y: 1080, s: 170, d: T.pupilas, mov: "late" },
        { e: "💡", x: 750, y: 1080, s: 170, d: T.luz },
      ]}
      bucle={{ d: T.final, hasta: T.oscuridad, texto: "el truco del Renacimiento: al final" }}
    />
  );
};

export const E1Seabre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.oscuridad, T.atrae], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.oscuridad, "se abre en la oscuridad"], [T.interesa, "cuando algo te interesa"], [T.automatico, "el sistema automático"], [T.fingirlo, "no puedes fingirlo"]]}
      piezas={[
        { e: "🌑", x: 330, y: 1000, s: 135, d: T.oscuridad, mov: "flota" },
        { e: "✨", x: 750, y: 1000, s: 135, d: T.interesa, mov: "crece" },
        { e: "🤖", x: 330, y: 1290, s: 135, d: T.automatico, mov: "cae" },
        { e: "🎭", x: 750, y: 1290, s: 135, d: T.fingirlo, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.fingirlo, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Sedilata: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.atrae, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.atrae, "alguien que te atrae"], [T.problema, "un problema difícil"], [T.cancion, "tu canción favorita"], [T.psicologos, "los psicólogos la miden"]]}
      piezas={[
        { e: "💘", x: 330, y: 1000, s: 135, d: T.atrae, mov: "izq" },
        { e: "🧩", x: 750, y: 1000, s: 135, d: T.problema, mov: "der" },
        { e: "🎵", x: 330, y: 1290, s: 135, d: T.cancion, mov: "gira" },
        { e: "🔬", x: 750, y: 1290, s: 135, d: T.psicologos, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.psicologos, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.psicologos, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Belladona: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el truco?"], [T.belladona, "gotas de belladona"], [T.atractivas, "parecer más atractivas"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🌿", x: 750, y: 1000, s: 150, d: T.belladona, mov: "flota" },
        { e: "💃", x: 540, y: 1290, s: 150, d: T.atractivas, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.atractivas, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.atractivas+0.8, texto: "👁️ tus ojos hablan" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
