import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/tomatefruta/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  botanico: 2.69, // botánico
  tribunal: 4.80, // tribunal
  final: 6.91, // final
  botanica: 9.74, // botánica
  semillas: 13.67, // semillas
  pepino: 17.31, // pepino
  aguacate: 18.04, // aguacate
  cocina: 20.14, // cocina
  hojas: 21.75, // hojas
  saladas: 24.00, // saladas
  yp: 24.87, // ¿Y
  noventa: 26.69, // noventa
  impuestos: 30.14, // impuestos
  supremo: 32.44, // Supremo
  eso: 35.16, // eso
  fin: 37.89, // FIN
};

const FONDO = "#2A1418";
const P: Pieza[] = [
  { e: "🍅", x: 540, y: 1060, s: 300 },
  { e: "⚖️", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.botanico], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Frutaoverd: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.botanico, T.botanica], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🔬", x: 330, y: 1080, s: 170, d: T.botanico, mov: "late" },
        { e: "⚖️", x: 750, y: 1080, s: 170, d: T.tribunal },
      ]}
      bucle={{ d: T.final, hasta: T.botanica, texto: "por qué decidió un juez: al final" }}
    />
  );
};

export const E1Nacedelafl: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.botanica, T.cocina], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.botanica, "en botánica"], [T.semillas, "nace de la flor y lleva semillas"], [T.pepino, "como el pepino"], [T.aguacate, "y el aguacate"]]}
      piezas={[
        { e: "🌸", x: 330, y: 1000, s: 135, d: T.botanica, mov: "flota" },
        { e: "🌱", x: 750, y: 1000, s: 135, d: T.semillas, mov: "crece" },
        { e: "🥒", x: 330, y: 1290, s: 135, d: T.pepino, mov: "cae" },
        { e: "🥑", x: 750, y: 1290, s: 135, d: T.aguacate, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.aguacate, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Palabradec: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cocina, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cocina, "verdura es una palabra de cocina"], [T.hojas, "hojas, tallos o raíces"], [T.saladas, "que comemos saladas"]]}
      piezas={[
        { e: "🍳", x: 330, y: 1000, s: 150, d: T.cocina, mov: "izq" },
        { e: "🥬", x: 750, y: 1000, s: 150, d: T.hojas, mov: "der" },
        { e: "🧂", x: 540, y: 1290, s: 150, d: T.saladas, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.saladas, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.saladas, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Eljuez: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el juez?"], [T.noventa, "en 1893"], [T.impuestos, "las verduras pagaban impuestos"], [T.supremo, "el Supremo dijo «verdura»"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🗓️", x: 750, y: 1000, s: 135, d: T.noventa },
        { e: "💰", x: 330, y: 1290, s: 135, d: T.impuestos, mov: "flota" },
        { e: "⚖️", x: 750, y: 1290, s: 135, d: T.supremo, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.supremo, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.supremo+0.8, texto: "🍅 fruta en ciencia, verdura en ley" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
