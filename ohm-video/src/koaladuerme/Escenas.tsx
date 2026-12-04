import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/koaladuerme/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Koalas: el eucalipto es pobre en energía, fibroso y con compuestos tóxicos; digestión lenta en un ciego enorme con microbios; duermen 18-22 h. Las crías comen "pap", heces especiales de la madre con microbios.
export const T = {
  puede: 2.54, // puede
  veinte: 3.64, // veinte
  final: 5.60, // final
  hojas: 9.71, // hojas
  fibra: 12.29, // fibra
  toxicas: 13.31, // tóxicas
  digiere: 16.51, // digiere
  bacterias: 19.23, // bacterias
  ahorrar: 23.96, // ahorrar
  rama: 27.78, // rama
  yp: 28.51, // ¿Y
  papilla: 30.91, // papilla
  heces: 32.80, // heces
  eucalipto: 35.76, // eucalipto
  eso: 36.87, // eso
  fin: 38.55, // FIN
};

const FONDO = "#22261E";
const P: Pieza[] = [
  { e: "🐨", x: 540, y: 1060, s: 320 },
  { e: "💤", x: 800, y: 860, s: 130 },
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
      zoom={interpolate(t, [T.puede, T.hojas], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🐨", x: 540, y: 1060, s: 260, d: T.puede, mov: "late" },
        { e: "20 h", x: 800, y: 900, s: 100, d: T.veinte, mov: "crece", txt: true, color: C.yellow },
        { e: "💤", x: 300, y: 900, s: 120, d: T.veinte+0.3, mov: "flota" },
      ]}
      bucle={{ d: T.final, hasta: T.hojas, texto: "qué come un koala bebé para poder comer eucalipto: al final" }}
    />
  );
};

export const Hojas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.hojas, T.digiere], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.hojas, "el eucalipto tiene poca energía"], [T.fibra, "mucha fibra"], [T.toxicas, "y sustancias tóxicas para otros animales"]]}
      piezas={[
        { e: "🍃", x: 540, y: 1000, s: 200, d: T.hojas, mov: "flota" },
        { e: "🔋", x: 300, y: 1250, s: 110, d: T.hojas+0.8 },
        { e: "🌾", x: 540, y: 1250, s: 110, d: T.fibra },
        { e: "☠️", x: 780, y: 1250, s: 110, d: T.toxicas, mov: "late" },
      ]}
      fx={[{ k: "onda", d: T.toxicas, x: 780, y: 1250, color: C.red }]}
    />
  );
};

export const Digestion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.digiere, T.ahorrar], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.digiere, "lo digiere despacio en un intestino larguísimo"], [T.bacterias, "con bacterias que desactivan los tóxicos"]]}
      piezas={[
        { e: "🌀", x: 540, y: 1000, s: 220, d: T.digiere, mov: "gira" },
        { e: "🦠", x: 360, y: 1260, s: 110, d: T.bacterias, mov: "flota" },
        { e: "🦠", x: 720, y: 1260, s: 110, d: T.bacterias+0.3, mov: "flota" },
      ]}
      fx={[{ k: "particulas", d: T.bacterias, x: 540, y: 1260, color: C.cyan }]}
    />
  );
};

export const Ahorro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.ahorrar, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.ahorrar, "tan poca energía que tiene que ahorrar"], [T.rama, "duerme abrazado a la rama"]]}
      piezas={[
        { e: "🪫", x: 340, y: 1000, s: 150, d: T.ahorrar, mov: "late" },
        { e: "🌳", x: 720, y: 1060, s: 220, d: T.rama },
        { e: "🐨", x: 720, y: 1060, s: 120, d: T.rama+0.3 },
      ]}
      fx={[{ k: "onda", d: T.ahorrar, x: 340, y: 1000, color: C.yellow }]}
    />
  );
};

export const Bebe: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el bebé?"], [T.papilla, "una papilla especial de su mamá"], [T.heces, "hecha de sus propias heces"]]}
      piezas={[
        { e: "🐨", x: 360, y: 1040, s: 220, d: T.yp+0.3 },
        { e: "🐨", x: 600, y: 1120, s: 110, d: T.yp+0.6 },
        { e: "🥣", x: 780, y: 1000, s: 120, d: T.papilla, mov: "sube" },
        { e: "💩", x: 780, y: 1220, s: 110, d: T.heces, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.heces, x: 780, y: 1220, color: C.orange }]}
      tarjeta={{ d: T.eucalipto, texto: "🦠 con las bacterias para digerir eucalipto" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
