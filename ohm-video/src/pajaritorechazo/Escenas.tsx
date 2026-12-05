import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pajaritorechazo/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  cria: 3.20, // cría
  humano: 6.11, // humano
  final: 7.20, // final
  olfato: 11.35, // olfato
  vista: 14.69, // vista
  sonido: 15.35, // sonido
  invertido: 17.89, // invertido
  toque: 20.14, // toque
  peligro: 25.16, // peligro
  yp: 25.96, // ¿Y
  nido: 28.69, // nido
  salta: 30.47, // salta
  vigilan: 33.67, // vigilan
  eso: 34.62, // eso
  fin: 37.38, // FIN
};

const FONDO = "#1E2A22";
const P: Pieza[] = [
  { e: "🐣", x: 540, y: 1060, s: 300 },
  { e: "✋", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.cria], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Oleraahuma: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cria, T.olfato], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🐣", x: 330, y: 1080, s: 170, d: T.cria, mov: "late" },
        { e: "🧍", x: 750, y: 1080, s: 170, d: T.humano },
      ]}
      bucle={{ d: T.final, hasta: T.olfato, texto: "qué hacer de verdad: al final" }}
    />
  );
};

export const E1Malolfato: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.olfato, T.invertido], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.olfato, "tienen un olfato muy pobre"], [T.vista, "las reconocen por la vista"], [T.sonido, "y el sonido"]]}
      piezas={[
        { e: "👃", x: 330, y: 1000, s: 150, d: T.olfato, mov: "flota" },
        { e: "👀", x: 750, y: 1000, s: 150, d: T.vista, mov: "crece" },
        { e: "🔊", x: 540, y: 1290, s: 150, d: T.sonido, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.sonido, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Noabandona: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.invertido, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.invertido, "tienen mucho invertido"], [T.toque, "no la dejan por un toque"], [T.peligro, "pero tu presencia sí asusta"]]}
      piezas={[
        { e: "💪", x: 330, y: 1000, s: 150, d: T.invertido, mov: "sube" },
        { e: "✋", x: 750, y: 1000, s: 150, d: T.toque, mov: "izq" },
        { e: "⚠️", x: 540, y: 1290, s: 150, d: T.peligro, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.peligro, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.peligro, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Quehacer: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y qué hacer?"], [T.nido, "sin plumas, al nido"], [T.salta, "si salta, déjala"], [T.vigilan, "sus padres la vigilan"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🪺", x: 750, y: 1000, s: 135, d: T.nido, mov: "late" },
        { e: "🐦", x: 330, y: 1290, s: 135, d: T.salta },
        { e: "👀", x: 750, y: 1290, s: 135, d: T.vigilan, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.vigilan, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.vigilan+0.8, texto: "🐣 el olor humano no importa" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
