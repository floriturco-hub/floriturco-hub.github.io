import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/vialactea/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  ciudades: 2.58, // ciudades
  franja: 4.14, // franja
  final: 6.91, // final
  leche: 11.56, // leche
  hera: 14.18, // Hera
  gotas: 17.67, // gotas
  latin: 19.60, // latín
  galaxia: 24.36, // galaxia
  gala: 25.82, // gala
  disco: 30.47, // disco
  yp: 31.56, // ¿Y
  telescopio: 33.13, // telescopio
  incontables: 35.42, // incontables
  eso: 37.09, // eso
  fin: 38.84, // FIN
};

const FONDO = "#12122A";
const P: Pieza[] = [
  { e: "🌌", x: 540, y: 1060, s: 300 },
  { e: "🥛", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.ciudades], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Franjablan: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.ciudades, T.leche], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🏙️", x: 330, y: 1080, s: 170, d: T.ciudades, mov: "late" },
        { e: "🌌", x: 750, y: 1080, s: 170, d: T.franja },
      ]}
      bucle={{ d: T.final, hasta: T.leche, texto: "qué descubrió Galileo: al final" }}
    />
  );
};

export const E1Lechederra: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.leche, T.latin], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.leche, "leche derramada"], [T.hera, "la diosa Hera"], [T.gotas, "unas gotas salpicaron"]]}
      piezas={[
        { e: "🥛", x: 330, y: 1000, s: 150, d: T.leche, mov: "flota" },
        { e: "👸", x: 750, y: 1000, s: 150, d: T.hera, mov: "crece" },
        { e: "💧", x: 540, y: 1290, s: 150, d: T.gotas, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.gotas, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Caminodele: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.latin, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.latin, "en latín"], [T.galaxia, "la palabra galaxia"], [T.gala, "gala, leche"], [T.disco, "un disco de canto"]]}
      piezas={[
        { e: "📜", x: 330, y: 1000, s: 135, d: T.latin, mov: "sube" },
        { e: "🌌", x: 750, y: 1000, s: 135, d: T.galaxia, mov: "izq" },
        { e: "🥛", x: 330, y: 1290, s: 135, d: T.gala, mov: "der" },
        { e: "💿", x: 750, y: 1290, s: 135, d: T.disco, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.disco, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.disco, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Estrellas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y Galileo?"], [T.telescopio, "apuntó su telescopio"], [T.incontables, "incontables estrellas"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🔭", x: 750, y: 1000, s: 150, d: T.telescopio },
        { e: "✨", x: 540, y: 1290, s: 150, d: T.incontables, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.incontables, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.incontables+0.8, texto: "🌌 un camino de leche" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
