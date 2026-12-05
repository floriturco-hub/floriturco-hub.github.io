import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/wifinombre/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  gente: 2.04, // gente
  fidelidad: 3.42, // fidelidad
  final: 5.24, // final
  realidad: 7.27, // realidad
  noventa: 9.96, // noventa
  agencia: 13.38, // agencia
  pegadizo: 15.42, // pegadizo
  propuso: 16.91, // propuso
  musica: 21.02, // música
  eslogan: 24.14, // eslogan
  mito: 27.56, // mito
  yp: 30.28, // ¿Y
  tecnico: 31.56, // técnico
  ocho: 33.38, // ocho
  eso: 35.74, // eso
  fin: 37.82, // FIN
};

const FONDO = "#14222A";
const P: Pieza[] = [
  { e: "📶", x: 540, y: 1060, s: 300 },
  { e: "🤔", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.gente], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Fidelidad: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.gente, T.realidad], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "👥", x: 330, y: 1080, s: 170, d: T.gente, mov: "late" },
        { e: "🎧", x: 750, y: 1080, s: 170, d: T.fidelidad },
      ]}
      bucle={{ d: T.final, hasta: T.realidad, texto: "cómo se llamaba antes: al final" }}
    />
  );
};

export const E1Nada: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.realidad, T.propuso], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.realidad, "no significa nada"], [T.noventa, "en 1999"], [T.agencia, "una agencia de marcas"], [T.pegadizo, "un nombre pegadizo"]]}
      piezas={[
        { e: "❌", x: 330, y: 1000, s: 135, d: T.realidad, mov: "flota" },
        { e: "📅", x: 750, y: 1000, s: 135, d: T.noventa, mov: "crece" },
        { e: "💼", x: 330, y: 1290, s: 135, d: T.agencia, mov: "cae" },
        { e: "🎵", x: 750, y: 1290, s: 135, d: T.pegadizo, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.pegadizo, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Hifi: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.propuso, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.propuso, "la agencia propuso"], [T.musica, "equipos de música"], [T.eslogan, "un eslogan"], [T.mito, "nació el mito"]]}
      piezas={[
        { e: "💡", x: 330, y: 1000, s: 135, d: T.propuso, mov: "izq" },
        { e: "🎶", x: 750, y: 1000, s: 135, d: T.musica, mov: "der" },
        { e: "📢", x: 330, y: 1290, s: 135, d: T.eslogan, mov: "gira" },
        { e: "🤥", x: 750, y: 1290, s: 135, d: T.mito, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.mito, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.mito, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elnombrete: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y antes?"], [T.tecnico, "su nombre técnico"], [T.ocho, "ocho cero dos punto once b"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🔧", x: 750, y: 1000, s: 150, d: T.tecnico, mov: "flota" },
        { e: "802.11b", x: 540, y: 1290, s: 112, d: T.ocho, mov: "crece", txt: true, color: C.white },
      ]}
      fx={[{ k: "destello", d: T.ocho, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.ocho+0.8, texto: "📶 un nombre sin sentido" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
