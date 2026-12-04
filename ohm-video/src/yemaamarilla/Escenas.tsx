import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/yemaamarilla/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// El color de la yema depende de los carotenoides (xantofilas como luteína y zeaxantina) de la dieta de la gallina: el maíz y el pasto dan yemas intensas; el trigo o la cebada, pálidas. El color no indica más proteína. A los piensos se les añaden extractos de caléndula (tagetes) o pimentón para obtener yemas naranjas.
export const T = {
  algunas: 1.89, // Algunas
  palido: 3.27, // pálido
  naranjas: 4.66, // naranjas
  final: 5.89, // final
  gallinas: 7.20, // gallinas
  pintarlas: 7.75, // pintarlas
  color: 9.05, // color
  comida: 11.05, // comida
  maiz: 12.00, // maíz
  carotenoides: 14.54, // carotenoides
  zanahoria: 16.29, // zanahoria
  fabrica: 18.04, // fabrica
  guarda: 19.64, // guarda
  intensa: 23.24, // intensa
  trigo: 24.44, // trigo
  palida: 25.82, // pálida
  proteina: 28.51, // proteína
  yp: 29.45, // ¿Y
  alimento: 31.16, // alimento
  petalos: 32.19, // pétalos
  calendula: 33.31, // caléndula
  pimenton: 34.04, // pimentón
  vuelve: 35.53, // vuelve
  eso: 36.73, // eso
  fin: 38.40, // FIN
};

const FONDO = "#2A2414";
const P: Pieza[] = [
  { e: "🥚", x: 400, y: 1060, s: 240 },
  { e: "🟡", x: 720, y: 1060, s: 200, mov: "late" },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.algunas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.algunas, T.color], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🍳", x: 340, y: 1060, s: 190, d: T.algunas },
        { e: "🍳", x: 740, y: 1060, s: 190, d: T.naranjas },
        { e: "🐔", x: 540, y: 1320, s: 130, d: T.gallinas },
      ]}
      bucle={{ d: T.final, hasta: T.color, texto: "qué le dan a las gallinas para pintarlas: al final" }}
    />
  );
};

export const Comida: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.color, T.fabrica], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.color, "el color no viene de la gallina"], [T.comida, "sino de su comida"], [T.maiz, "el maíz y las plantas verdes"], [T.carotenoides, "tienen carotenoides"], [T.zanahoria, "los mismos de la zanahoria"]]}
      piezas={[
        { e: "🐔", x: 340, y: 980, s: 150, d: T.color },
        { e: "🌽", x: 740, y: 980, s: 140, d: T.maiz },
        { e: "🌿", x: 740, y: 1180, s: 120, d: T.maiz+0.4 },
        { e: "🥕", x: 540, y: 1340, s: 130, d: T.zanahoria, mov: "late" },
      ]}
    />
  );
};

export const Guarda: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.fabrica, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.fabrica, "la gallina no los fabrica"], [T.guarda, "los come y los guarda en la yema"], [T.intensa, "con maíz o pasto: yema intensa"], [T.trigo, "con trigo o cebada"], [T.palida, "sale pálida"], [T.proteina, "una yema naranja no tiene más proteína"]]}
      piezas={[
        { e: "🌽", x: 300, y: 1000, s: 120, d: T.intensa },
        { e: "🟠", x: 300, y: 1200, s: 110, d: T.intensa+0.3 },
        { e: "🌾", x: 780, y: 1000, s: 120, d: T.trigo },
        { e: "🟡", x: 780, y: 1200, s: 90, d: T.palida },
        { e: "💪", x: 540, y: 1350, s: 110, d: T.proteina },
        { e: "🟰", x: 540, y: 1100, s: 100, d: T.proteina+0.3 },
      ]}
    />
  );
};

export const Pintar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y para pintarlas?"], [T.alimento, "a su alimento le añaden"], [T.petalos, "pétalos de flores como la caléndula"], [T.pimenton, "o pimentón"], [T.vuelve, "y la yema se vuelve naranja"]]}
      piezas={[
        { e: "🌼", x: 340, y: 1000, s: 150, d: T.calendula },
        { e: "🌶️", x: 740, y: 1000, s: 140, d: T.pimenton },
        { e: "🍳", x: 540, y: 1260, s: 190, d: T.vuelve, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.vuelve, x: 540, y: 1260, color: C.orange }]}
      tarjeta={{ d: T.vuelve+0.8, texto: "🌼 el color depende del menú" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
