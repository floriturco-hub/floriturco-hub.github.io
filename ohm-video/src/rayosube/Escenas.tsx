import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/rayosube/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  cielo: 4.07, // cielo
  fotos: 5.53, // fotos
  final: 6.40, // final
  guia: 10.76, // guía
  saltos: 12.65, // saltos
  zigzag: 14.33, // zigzag
  edificios: 17.38, // edificios
  chispa: 20.44, // chispa
  circuito: 23.71, // circuito
  tercio: 29.60, // tercio
  yp: 33.24, // ¿Y
  brillar: 34.69, // brillar
  retorno: 36.29, // retorno
  eso: 38.69, // eso
  fin: 40.51, // FIN
};

const FONDO = "#14142A";
const P: Pieza[] = [
  { e: "⚡", x: 540, y: 1060, s: 300 },
  { e: "⬆️", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.cielo], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Caedelciel: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cielo, T.guia], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "☁️", x: 330, y: 1080, s: 170, d: T.cielo, mov: "late" },
        { e: "📸", x: 750, y: 1080, s: 170, d: T.fotos },
      ]}
      bucle={{ d: T.final, hasta: T.guia, texto: "qué destello ves realmente: al final" }}
    />
  );
};

export const E1Laguia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.guia, T.edificios], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.guia, "baja una guía invisible"], [T.saltos, "a saltos"], [T.zigzag, "un camino en zigzag"]]}
      piezas={[
        { e: "⬇️", x: 330, y: 1000, s: 150, d: T.guia, mov: "flota" },
        { e: "🦘", x: 750, y: 1000, s: 150, d: T.saltos, mov: "crece" },
        { e: "⚡", x: 540, y: 1290, s: 150, d: T.zigzag, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.zigzag, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Elencuentr: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.edificios, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.edificios, "desde edificios"], [T.chispa, "sube una chispa"], [T.circuito, "el circuito se cierra"], [T.tercio, "un tercio de la velocidad de la luz"]]}
      piezas={[
        { e: "🏢", x: 330, y: 1000, s: 135, d: T.edificios, mov: "sube" },
        { e: "✨", x: 750, y: 1000, s: 135, d: T.chispa, mov: "izq" },
        { e: "🔌", x: 330, y: 1290, s: 135, d: T.circuito, mov: "der" },
        { e: "💨", x: 750, y: 1290, s: 135, d: T.tercio, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.tercio, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.tercio, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Haciaarrib: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el destello?"], [T.brillar, "lo que ves brillar"], [T.retorno, "la descarga de retorno"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "⚡", x: 750, y: 1000, s: 150, d: T.brillar },
        { e: "⬆️", x: 540, y: 1290, s: 150, d: T.retorno, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.retorno, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.retorno+0.8, texto: "⚡ el rayo que sube" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
