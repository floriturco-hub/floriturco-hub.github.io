import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/ballenacanto/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  machos: 2.84, // machos
  veinte: 6.33, // veinte
  final: 7.78, // final
  azar: 12.51, // azar
  temas: 13.31, // temas
  estrofas: 15.20, // estrofas
  zona: 17.31, // zona
  misma: 18.33, // misma
  temporada: 21.16, // temporada
  hembras: 23.49, // hembras
  yp: 25.82, // ¿Y
  australia: 27.64, // Australia
  polinesia: 31.93, // Polinesia
  contagia: 34.73, // contagia
  eso: 35.56, // eso
  fin: 37.89, // FIN
};

const FONDO = "#14202E";
const P: Pieza[] = [
  { e: "🐋", x: 540, y: 1060, s: 300 },
  { e: "🎵", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.machos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E020minutos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.machos, T.azar], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🐋", x: 330, y: 1080, s: 170, d: T.machos, mov: "late" },
        { e: "20 min", x: 750, y: 1080, s: 127, d: T.veinte, mov: "crece", txt: true, color: C.white },
      ]}
      bucle={{ d: T.final, hasta: T.azar, texto: "cómo cruzó un océano: al final" }}
    />
  );
};

export const E1Estrofas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.azar, T.zona], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.azar, "no son sonidos al azar"], [T.temas, "temas que se repiten"], [T.estrofas, "como estrofas"]]}
      piezas={[
        { e: "🎲", x: 330, y: 1000, s: 150, d: T.azar, mov: "flota" },
        { e: "🎼", x: 750, y: 1000, s: 150, d: T.temas, mov: "crece" },
        { e: "📜", x: 540, y: 1290, s: 150, d: T.estrofas, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.estrofas, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Lamismacan: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.zona, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.zona, "los de una zona"], [T.misma, "cantan la misma canción"], [T.temporada, "y la cambian cada temporada"], [T.hembras, "para atraer hembras"]]}
      piezas={[
        { e: "🗺️", x: 330, y: 1000, s: 135, d: T.zona, mov: "sube" },
        { e: "🎵", x: 750, y: 1000, s: 135, d: T.misma, mov: "izq" },
        { e: "🗓️", x: 330, y: 1290, s: 135, d: T.temporada, mov: "der" },
        { e: "💕", x: 750, y: 1290, s: 135, d: T.hembras, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.hembras, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.hembras, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Unexitovir: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y cómo cruzó el océano?"], [T.australia, "desde Australia"], [T.polinesia, "hasta la Polinesia"], [T.contagia, "como un éxito que se contagia"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🇦🇺", x: 750, y: 1000, s: 135, d: T.australia },
        { e: "🏝️", x: 330, y: 1290, s: 135, d: T.polinesia, mov: "flota" },
        { e: "🔥", x: 750, y: 1290, s: 135, d: T.contagia, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.contagia, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.contagia+0.8, texto: "🐋 un hit de océano a océano" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
