import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/perromiedo/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  ladran: 4.07, // ladran
  ignoran: 5.60, // ignoran
  final: 6.66, // final
  adrenalina: 11.93, // adrenalina
  sudor: 13.20, // sudor
  quimicas: 14.54, // químicas
  olfato: 16.87, // olfato
  italia: 21.31, // Italia
  peliculas: 23.71, // películas
  yp: 27.13, // ¿Y
  estresaban: 29.38, // estresaban
  dueno: 30.98, // dueño
  desconocidos: 32.15, // desconocidos
  eso: 33.45, // eso
  fin: 35.34, // FIN
};

const FONDO = "#2A2018";
const P: Pieza[] = [
  { e: "🐶", x: 540, y: 1060, s: 300 },
  { e: "😰", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.ladran], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Ladranauno: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.ladran, T.adrenalina], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🐕", x: 330, y: 1080, s: 170, d: T.ladran, mov: "late" },
        { e: "🙄", x: 750, y: 1080, s: 170, d: T.ignoran },
      ]}
      bucle={{ d: T.final, hasta: T.adrenalina, texto: "qué hace al oler miedo: al final" }}
    />
  );
};

export const E1Sudordemie: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.adrenalina, T.olfato], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.adrenalina, "libera adrenalina"], [T.sudor, "cambia tu sudor"], [T.quimicas, "sustancias químicas"]]}
      piezas={[
        { e: "⚡", x: 330, y: 1000, s: 150, d: T.adrenalina, mov: "flota" },
        { e: "💦", x: 750, y: 1000, s: 150, d: T.sudor, mov: "crece" },
        { e: "🧪", x: 540, y: 1290, s: 150, d: T.quimicas, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.quimicas, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Elexperime: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.olfato, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.olfato, "su olfato"], [T.italia, "un estudio en Italia"], [T.peliculas, "películas de miedo y de risa"]]}
      piezas={[
        { e: "👃", x: 330, y: 1000, s: 150, d: T.olfato, mov: "sube" },
        { e: "🇮🇹", x: 750, y: 1000, s: 150, d: T.italia, mov: "izq" },
        { e: "🎬", x: 540, y: 1290, s: 150, d: T.peliculas, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.peliculas, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.peliculas, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Estresados: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y qué hacían?"], [T.estresaban, "se estresaban"], [T.dueno, "buscaban a su dueño"], [T.desconocidos, "evitaban desconocidos"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "😰", x: 750, y: 1000, s: 135, d: T.estresaban, mov: "late" },
        { e: "🧍", x: 330, y: 1290, s: 135, d: T.dueno },
        { e: "🚶", x: 750, y: 1290, s: 135, d: T.desconocidos, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.desconocidos, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.desconocidos+0.8, texto: "🐶 el miedo tiene olor" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
