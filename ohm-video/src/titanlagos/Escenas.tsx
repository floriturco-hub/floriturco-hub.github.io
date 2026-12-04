import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/titanlagos/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Titán: ~-180 °C; el hielo de agua es roca; ciclo de metano y etano líquidos con nubes, lluvia, ríos y mares (Kraken Mare, Ligeia Mare); único cuerpo además de la Tierra con líquidos estables en superficie. Dragonfly (NASA), llegada prevista en 2034.
export const T = {
  titan: 1.96, // Titán
  lluvia: 4.58, // lluvia
  final: 6.22, // final
  frio: 9.53, // frío
  roca: 13.16, // roca
  llueve: 14.33, // llueve
  metano: 15.86, // metano
  combustible: 18.29, // combustible
  nubes: 20.66, // nubes
  valles: 22.91, // valles
  unico: 26.87, // único
  superficie: 30.25, // superficie
  yp: 31.13, // ¿Y
  dragonfly: 32.73, // Dragonfly
  dron: 33.71, // dron
  n2034: 36.51, // 2034
  eso: 38.11, // eso
  fin: 40.07, // FIN
};

const FONDO = "#2A2210";
const P: Pieza[] = [
  { e: "🌙", x: 540, y: 1000, s: 260 },
  { e: "🌊", x: 540, y: 1260, s: 160 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.titan], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.titan, T.frio], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🪐", x: 300, y: 940, s: 140, d: T.titan },
        { e: "🌙", x: 600, y: 1060, s: 220, d: T.titan+0.6, mov: "late" },
        { e: "🌧️", x: 820, y: 900, s: 110, d: T.lluvia, mov: "cae" },
        { e: "🌊", x: 600, y: 1300, s: 120, d: T.lluvia+0.6, mov: "sube" },
      ]}
      bucle={{ d: T.final, hasta: T.frio, texto: "qué piensa enviar la NASA allá: al final" }}
    />
  );
};

export const Frio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.frio, T.llueve], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.frio, "unos 180 grados bajo cero"], [T.roca, "el agua es roca dura"]]}
      piezas={[
        { e: "-180 °C", x: 540, y: 1000, s: 110, d: T.frio, mov: "crece", txt: true, color: C.cyan },
        { e: "🧊", x: 540, y: 1240, s: 180, d: T.roca, mov: "cae" },
      ]}
      fx={[{ k: "particulas", d: T.frio, x: 540, y: 1000, color: C.white }, { k: "onda", d: T.roca+0.5, x: 540, y: 1240, color: C.cyan }]}
    />
  );
};

export const Metano: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.llueve, T.nubes], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.llueve, "lo que llueve y llena sus lagos"], [T.metano, "es metano y etano"], [T.combustible, "gases combustibles, pero líquidos"]]}
      piezas={[
        { e: "🌧️", x: 540, y: 960, s: 200, d: T.llueve, mov: "cae" },
        { e: "🔥", x: 340, y: 1250, s: 120, d: T.combustible },
        { e: "💧", x: 740, y: 1250, s: 120, d: T.combustible+0.6, mov: "late" },
      ]}
      fx={[{ k: "particulas", d: T.metano, x: 540, y: 1050, color: C.orange }]}
    />
  );
};

export const Mundo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.nubes, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.nubes, "nubes, lluvias y ríos"], [T.valles, "que bajan por valles hasta mares enormes"], [T.unico, "el único lugar, además de la Tierra,"], [T.superficie-1, "con líquido en la superficie"]]}
      piezas={[
        { e: "☁️", x: 300, y: 960, s: 130, d: T.nubes, mov: "flota" },
        { e: "🏞️", x: 540, y: 1100, s: 200, d: T.valles, mov: "late" },
        { e: "🌍", x: 800, y: 960, s: 120, d: T.unico },
        { e: "🌙", x: 800, y: 1260, s: 120, d: T.unico+0.4 },
      ]}
      fx={[{ k: "destello", d: T.superficie, x: 540, y: 1100, color: C.yellow }]}
    />
  );
};

export const Dron: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la NASA?"], [T.dragonfly, "planea enviar Dragonfly"], [T.dron, "un dron que volará de un sitio a otro"], [T.n2034, "llegada prevista: 2034"]]}
      piezas={[
        { e: "🚁", x: 540, y: 1020, s: 220, d: T.dragonfly, mov: "flota" },
        { e: "2034", x: 540, y: 1280, s: 110, d: T.n2034, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.n2034, x: 540, y: 1280, color: C.yellow }]}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
