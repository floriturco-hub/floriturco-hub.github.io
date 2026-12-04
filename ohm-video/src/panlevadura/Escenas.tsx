import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/panlevadura/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Fermentación: la levadura (Saccharomyces cerevisiae) consume azúcares y produce CO2 y etanol; la red de gluten atrapa el gas y la masa sube. En el horno el gas se expande, la levadura muere y la miga cuaja; el etanol se evapora casi por completo.
export const T = {
  masa: 2.04, // masa
  harina: 2.76, // harina
  esponjoso: 5.16, // esponjoso
  final: 6.33, // final
  alcohol: 7.86, // alcohol
  levadura: 9.67, // levadura
  hongo: 10.47, // hongo
  microscopico: 10.84, // microscópico
  come: 12.44, // come
  azucares: 12.80, // azúcares
  suelta: 13.93, // suelta
  carbonico: 14.54, // carbónico
  amasar: 16.95, // amasar
  gluten: 17.53, // gluten
  globo: 19.60, // globo
  atrapa: 20.14, // atrapa
  crece: 21.96, // crece
  horno: 22.95, // horno
  expande: 23.86, // expande
  muere: 25.67, // muere
  endurece: 26.76, // endurece
  agujeros: 28.07, // agujeros
  yp: 29.16, // ¿Y
  evapora: 31.20, // evapora
  olor: 33.34, // olor
  recien: 33.85, // recién
  eso: 34.84, // eso
  fin: 36.29, // FIN
};

const FONDO = "#2A2216";
const P: Pieza[] = [
  { e: "🍞", x: 540, y: 1060, s: 320 },
  { e: "🫧", x: 800, y: 880, s: 120, mov: "flota" },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.masa], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.masa, T.levadura], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🌾", x: 300, y: 1060, s: 130, d: T.harina },
        { e: "💧", x: 480, y: 1060, s: 110, d: T.harina+0.4 },
        { e: "➡️", x: 640, y: 1060, s: 100, d: T.esponjoso-0.6, mov: "der" },
        { e: "🍞", x: 820, y: 1060, s: 170, d: T.esponjoso, mov: "crece" },
      ]}
      bucle={{ d: T.final, hasta: T.levadura, texto: "a dónde se va el alcohol que produce la masa: al final" }}
    />
  );
};

export const Levadura: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.levadura, T.amasar], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.levadura, "la levadura es un hongo"], [T.microscopico, "microscópico y vivo"], [T.come, "se come los azúcares de la harina"], [T.suelta, "y suelta gas carbónico"], [T.carbonico, "y un poquito de alcohol"]]}
      piezas={[
        { e: "🦠", x: 540, y: 980, s: 170, d: T.hongo, mov: "late" },
        { e: "🍬", x: 340, y: 1250, s: 110, d: T.azucares },
        { e: "🫧", x: 740, y: 1250, s: 120, d: T.carbonico, mov: "sube" },
      ]}
      fx={[{ k: "particulas", d: T.carbonico, x: 740, y: 1250, color: C.white }]}
    />
  );
};

export const Gluten: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.amasar, T.horno], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.amasar, "al amasar, el gluten forma una red"], [T.globo, "elástica, como un globo"], [T.atrapa, "que atrapa las burbujas"], [T.crece, "y la masa crece"]]}
      piezas={[
        { e: "🕸️", x: 340, y: 1060, s: 160, d: T.gluten },
        { e: "🎈", x: 740, y: 1060, s: 160, d: T.globo, mov: "crece" },
        { e: "🍞", x: 540, y: 1300, s: 150, d: T.crece, mov: "crece" },
      ]}
    />
  );
};

export const Horno: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.horno, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.horno, "en el horno"], [T.expande, "el gas se expande con el calor"], [T.muere, "la levadura muere"], [T.endurece, "y la miga se endurece"], [T.agujeros, "con todos esos agujeros dentro"]]}
      piezas={[
        { e: "🔥", x: 540, y: 960, s: 150, d: T.horno, mov: "late" },
        { e: "🫧", x: 340, y: 1220, s: 120, d: T.expande, mov: "crece" },
        { e: "💀", x: 540, y: 1220, s: 100, d: T.muere },
        { e: "🧽", x: 740, y: 1220, s: 120, d: T.agujeros },
      ]}
    />
  );
};

export const Alcohol: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el alcohol?"], [T.evapora, "con el calor del horno se evapora casi todo"], [T.olor, "es parte del olor a pan recién hecho"]]}
      piezas={[
        { e: "🍺", x: 340, y: 1060, s: 150, d: T.yp },
        { e: "💨", x: 340, y: 880, s: 120, d: T.evapora, mov: "sube" },
        { e: "🍞", x: 740, y: 1100, s: 190, d: T.olor },
        { e: "👃", x: 740, y: 1320, s: 110, d: T.recien, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.olor, x: 740, y: 1100, color: C.yellow }]}
      tarjeta={{ d: T.recien+0.8, texto: "🍞 ese aroma es parte del alcohol" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
