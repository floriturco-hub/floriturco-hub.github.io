import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/semanasiete/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Semana de siete días: origen babilónico (fases lunares de ~7 días en un mes de ~29,5) y siete astros visibles en movimiento; pasó por los judíos y Roma. Nombres en español: lunes (Luna), martes (Marte), miércoles (Mercurio), jueves (Júpiter), viernes (Venus).
export const T = {
  vienen: 3.27, // vienen
  encaja: 5.82, // encaja
  final: 7.34, // final
  babilonia: 11.71, // Babilonia
  lunar: 14.14, // lunar
  cuatro: 16.58, // cuatro
  fases: 16.87, // fases
  nueva: 19.05, // nueva
  menguante: 21.45, // menguante
  astros: 24.44, // astros
  planetas: 27.56, // planetas
  romanos: 29.31, // romanos
  yp: 31.20, // ¿Y
  lunes: 34.11, // lunes
  martes: 35.64, // martes
  miercoles: 37.09, // miércoles
  jueves: 38.55, // jueves
  viernes: 39.85, // viernes
  eso: 41.45, // eso
  fin: 43.42, // FIN
};

const FONDO = "#1A1E36";
const P: Pieza[] = [
  { e: "🗓️", x: 540, y: 1060, s: 300 },
  { e: "7", x: 830, y: 870, s: 140, txt: true, color: C.yellow },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.vienen], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.vienen, T.babilonia], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "☀️", x: 300, y: 1000, s: 150, d: T.vienen },
        { e: "🌙", x: 540, y: 1000, s: 150, d: T.vienen+0.6 },
        { e: "🗓️", x: 780, y: 1000, s: 150, d: T.encaja, mov: "late" },
        { e: "❓", x: 780, y: 1200, s: 120, d: T.encaja+0.4 },
      ]}
      bucle={{ d: T.final, hasta: T.babilonia, texto: "de dónde salen los nombres de los días: al final" }}
    />
  );
};

export const Babilonia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.babilonia, T.astros], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.babilonia, "la idea viene de Babilonia"], [T.lunar, "el mes lunar: unos 29 días y medio"], [T.cuatro, "en cuatro fases de unos 7 días"]]}
      piezas={[
        { e: "🏛️", x: 540, y: 1000, s: 200, d: T.babilonia, h: T.cuatro, mov: "late" },
        { e: "🌑", x: 240, y: 1060, s: 110, d: T.nueva },
        { e: "🌓", x: 420, y: 1060, s: 110, d: T.nueva+0.6 },
        { e: "🌕", x: 600, y: 1060, s: 110, d: T.nueva+1.2 },
        { e: "🌗", x: 780, y: 1060, s: 110, d: T.menguante },
        { e: "7 días", x: 540, y: 1280, s: 90, d: T.fases, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.menguante, x: 780, y: 1060, color: C.white }]}
    />
  );
};

export const Astros: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.astros, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.astros, "siete astros que se movían en el cielo"], [T.planetas, "el Sol, la Luna y cinco planetas"], [T.romanos, "pasó a los romanos y a todo el mundo"]]}
      piezas={[
        { e: "☀️", x: 220, y: 1000, s: 90, d: T.astros },
        { e: "🌙", x: 330, y: 1000, s: 90, d: T.astros+0.15 },
        { e: "🔴", x: 440, y: 1000, s: 80, d: T.planetas },
        { e: "⚪", x: 550, y: 1000, s: 80, d: T.planetas+0.15 },
        { e: "🟠", x: 660, y: 1000, s: 80, d: T.planetas+0.3 },
        { e: "🟡", x: 770, y: 1000, s: 80, d: T.planetas+0.45 },
        { e: "🪐", x: 880, y: 1000, s: 90, d: T.planetas+0.6 },
        { e: "🌍", x: 540, y: 1260, s: 150, d: T.romanos, mov: "gira" },
      ]}
      fx={[{ k: "particulas", d: T.planetas+0.6, x: 540, y: 1000, color: C.yellow }]}
    />
  );
};

export const Nombres: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y los nombres?"], [T.lunes, "lunes: la Luna"], [T.martes, "martes: Marte"], [T.miercoles, "miércoles: Mercurio"], [T.jueves, "jueves: Júpiter"], [T.viernes, "viernes: Venus"]]}
      piezas={[
        { e: "🌙", x: 540, y: 1060, s: 200, d: T.lunes, h: T.martes, mov: "late" },
        { e: "🔴", x: 540, y: 1060, s: 180, d: T.martes, h: T.miercoles, mov: "late" },
        { e: "⚪", x: 540, y: 1060, s: 180, d: T.miercoles, h: T.jueves, mov: "late" },
        { e: "🪐", x: 540, y: 1060, s: 200, d: T.jueves, h: T.viernes, mov: "late" },
        { e: "🟡", x: 540, y: 1060, s: 180, d: T.viernes, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.lunes, x: 540, y: 1060, color: C.white }, { k: "destello", d: T.martes, x: 540, y: 1060, color: C.red }, { k: "destello", d: T.jueves, x: 540, y: 1060, color: C.orange }, { k: "destello", d: T.viernes, x: 540, y: 1060, color: C.yellow }]}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
