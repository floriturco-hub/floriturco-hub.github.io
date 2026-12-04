import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/olorespacio/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Olor del espacio: tras las caminatas espaciales, los trajes huelen a carne asada, metal caliente o pólvora; hipótesis del oxígeno atómico adherido que reacciona dentro (ozono). Sagitario B2 contiene formiato de etilo (sabor de frambuesa, olor a ron).
export const T = {
  puede: 2.76, // puede
  astronautas: 4.22, // astronautas
  final: 6.47, // final
  caminata: 10.22, // caminata
  casco: 13.20, // casco
  traje: 13.89, // traje
  carne: 16.80, // carne
  metal: 17.82, // metal
  polvora: 18.80, // pólvora
  explicacion: 20.51, // explicación
  oxigeno: 23.05, // oxígeno
  ozono: 27.96, // ozono
  yp: 29.75, // ¿Y
  nube: 32.07, // nube
  frambuesas: 34.11, // frambuesas
  ron: 35.34, // ron
  eso: 36.15, // eso
  fin: 37.67, // FIN
};

const FONDO = "#12122A";
const P: Pieza[] = [
  { e: "🧑‍🚀", x: 540, y: 1060, s: 300 },
  { e: "👃", x: 820, y: 900, s: 120 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.puede], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.puede, T.caminata], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🌌", x: 540, y: 1000, s: 240, d: T.puede },
        { e: "🚫", x: 820, y: 880, s: 110, d: T.puede+0.5 },
        { e: "🧑‍🚀", x: 540, y: 1260, s: 160, d: T.astronautas, mov: "sube" },
      ]}
      bucle={{ d: T.final, hasta: T.caminata, texto: "a qué huele el centro de nuestra galaxia: al final" }}
    />
  );
};

export const Traje: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.caminata, T.carne], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.caminata, "tras una caminata espacial"], [T.casco, "al quitarse el casco en la nave"], [T.traje, "el traje desprende un olor raro"]]}
      piezas={[
        { e: "🛰️", x: 540, y: 1000, s: 200, d: T.caminata, mov: "flota" },
        { e: "⛑️", x: 340, y: 1250, s: 120, d: T.casco },
        { e: "👃", x: 740, y: 1250, s: 120, d: T.traje, mov: "late" },
      ]}
      fx={[{ k: "particulas", d: T.traje, x: 740, y: 1250, color: C.cyan }]}
    />
  );
};

export const Olor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.carne, T.explicacion], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.carne, "carne asada"], [T.metal, "metal caliente"], [T.polvora, "pólvora o soldadura"]]}
      piezas={[
        { e: "🥩", x: 300, y: 1060, s: 160, d: T.carne, mov: "sube" },
        { e: "🔩", x: 540, y: 1060, s: 160, d: T.metal, mov: "sube" },
        { e: "🧨", x: 780, y: 1060, s: 160, d: T.polvora, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.polvora, x: 780, y: 1060, color: C.orange }]}
    />
  );
};

export const Quimica: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.explicacion, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.explicacion, "una explicación:"], [T.oxigeno, "átomos de oxígeno sueltos se pegan al traje"], [T.ozono, "y al entrar reaccionan: ozono y otros compuestos"]]}
      piezas={[
        { e: "⚛️", x: 540, y: 1000, s: 200, d: T.oxigeno, mov: "gira" },
        { e: "🧑‍🚀", x: 540, y: 1250, s: 130, d: T.oxigeno+0.6 },
        { e: "💨", x: 800, y: 1250, s: 120, d: T.ozono, mov: "der" },
      ]}
      fx={[{ k: "particulas", d: T.oxigeno, x: 540, y: 1000, color: C.yellow }]}
    />
  );
};

export const Galaxia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el centro de la galaxia?"], [T.nube, "una nube con una sustancia..."], [T.frambuesas, "...que da el sabor a las frambuesas"], [T.ron, "y huele a ron"]]}
      piezas={[
        { e: "🌌", x: 540, y: 1000, s: 220, d: T.nube, mov: "gira" },
        { e: "🍓", x: 360, y: 1260, s: 120, d: T.frambuesas, mov: "sube" },
        { e: "🥃", x: 720, y: 1260, s: 120, d: T.ron, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.frambuesas, x: 360, y: 1260, color: C.red }]}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
