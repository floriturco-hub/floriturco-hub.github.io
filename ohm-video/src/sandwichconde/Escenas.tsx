import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/sandwichconde/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  simples: 2.87, // simples
  panes: 4.44, // panes
  final: 5.38, // final
  montagu: 10.04, // Montagu
  conde: 11.13, // conde
  dieciocho: 13.49, // dieciocho
  juego: 17.21, // juego
  rebanadas: 18.76, // rebanadas
  cartas: 20.95, // cartas
  escritorio: 28.14, // escritorio
  yp: 29.11, // ¿Y
  cook: 32.15, // Cook
  hawai: 34.07, // Hawái
  eso: 35.71, // eso
  fin: 36.87, // FIN
};

const FONDO = "#2A2216";
const P: Pieza[] = [
  { e: "🥪", x: 540, y: 1060, s: 300 },
  { e: "🃏", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.simples], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Entredospa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.simples, T.montagu], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🥪", x: 330, y: 1080, s: 170, d: T.simples, mov: "late" },
        { e: "🍞", x: 750, y: 1080, s: 170, d: T.panes },
      ]}
      bucle={{ d: T.final, hasta: T.montagu, texto: "qué tiene que ver Hawái: al final" }}
    />
  );
};

export const E1Elconde: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.montagu, T.juego], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.montagu, "John Montagu"], [T.conde, "conde de Sandwich"], [T.dieciocho, "en el siglo XVIII"]]}
      piezas={[
        { e: "🎩", x: 330, y: 1000, s: 150, d: T.montagu, mov: "flota" },
        { e: "👑", x: 750, y: 1000, s: 150, d: T.conde, mov: "crece" },
        { e: "🗓️", x: 540, y: 1290, s: 150, d: T.dieciocho, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.dieciocho, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Sinsoltarl: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.juego, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.juego, "horas en la mesa de juego"], [T.rebanadas, "carne entre dos rebanadas"], [T.cartas, "sin soltar las cartas"], [T.escritorio, "o en su escritorio"]]}
      piezas={[
        { e: "🃏", x: 330, y: 1000, s: 135, d: T.juego, mov: "sube" },
        { e: "🍞", x: 750, y: 1000, s: 135, d: T.rebanadas, mov: "izq" },
        { e: "🃏", x: 330, y: 1290, s: 135, d: T.cartas, mov: "der" },
        { e: "📝", x: 750, y: 1290, s: 135, d: T.escritorio, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.escritorio, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.escritorio, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Islassandw: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el mapa?"], [T.cook, "los viajes del capitán Cook"], [T.hawai, "llamó islas Sandwich a Hawái"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "⛵", x: 750, y: 1000, s: 150, d: T.cook },
        { e: "🏝️", x: 540, y: 1290, s: 150, d: T.hawai, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.hawai, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.hawai+0.8, texto: "🥪 comida con nombre de conde" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
