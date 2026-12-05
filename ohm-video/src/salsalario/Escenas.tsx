import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/salsalario/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  palabra: 3.42, // palabra
  soldados: 5.56, // soldados
  final: 7.20, // final
  latin: 11.89, // latín
  valiosisima: 15.64, // valiosísima
  conservar: 17.49, // conservar
  salaria: 22.33, // Salaria
  documento: 24.80, // documento
  pagaba: 26.98, // pagaba
  yp: 28.29, // ¿Y
  comprar: 33.02, // comprar
  comercio: 35.56, // comercio
  eso: 36.44, // eso
  fin: 38.26, // FIN
};

const FONDO = "#26262A";
const P: Pieza[] = [
  { e: "🧂", x: 540, y: 1060, s: 300 },
  { e: "💰", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.palabra], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Pagarconsa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.palabra, T.latin], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "📖", x: 330, y: 1080, s: 170, d: T.palabra, mov: "late" },
        { e: "⚔️", x: 750, y: 1080, s: 170, d: T.soldados },
      ]}
      bucle={{ d: T.final, hasta: T.latin, texto: "qué dicen los historiadores: al final" }}
    />
  );
};

export const E1Sivienedes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.latin, T.documento], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.latin, "en latín, salarium"], [T.valiosisima, "la sal era valiosísima"], [T.conservar, "para conservar la carne"], [T.salaria, "la Vía Salaria de Roma"]]}
      piezas={[
        { e: "🏛️", x: 330, y: 1000, s: 135, d: T.latin, mov: "flota" },
        { e: "💎", x: 750, y: 1000, s: 135, d: T.valiosisima, mov: "crece" },
        { e: "🥩", x: 330, y: 1290, s: 135, d: T.conservar, mov: "cae" },
        { e: "🛣️", x: 750, y: 1290, s: 135, d: T.salaria, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.salaria, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Sindocumen: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.documento, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.documento, "no hay ningún documento"], [T.pagaba, "que diga que se pagaba con sal"]]}
      piezas={[
        { e: "📜", x: 330, y: 1080, s: 170, d: T.documento, mov: "izq" },
        { e: "🚫", x: 750, y: 1080, s: 170, d: T.pagaba, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.pagaba, x: 750, y: 1080, color: C.cyan }, { k: "particulas", d: T.pagaba, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Dineropara: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y los historiadores?"], [T.comprar, "dinero para comprar sal"], [T.comercio, "o por su comercio"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "💰", x: 750, y: 1000, s: 150, d: T.comprar, mov: "late" },
        { e: "⚖️", x: 540, y: 1290, s: 150, d: T.comercio },
      ]}
      fx={[{ k: "destello", d: T.comercio, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.comercio+0.8, texto: "🧂 la palabra sí, el pago no" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
