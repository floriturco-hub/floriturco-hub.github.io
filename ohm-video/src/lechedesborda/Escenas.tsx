import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/lechedesborda/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  distraes: 1.93, // distraes
  olla: 4.29, // olla
  final: 5.82, // final
  agua: 8.62, // agua
  revientan: 10.98, // revientan
  proteinas: 13.64, // proteínas
  nata: 18.04, // nata
  elastica: 19.05, // elástica
  atrapadas: 21.16, // atrapadas
  globo: 23.71, // globo
  yp: 27.20, // ¿Y
  remover: 28.14, // remover
  madera: 30.47, // madera
  eso: 34.11, // eso
  fin: 36.22, // FIN
};

const FONDO = "#2A2620";
const P: Pieza[] = [
  { e: "🥛", x: 540, y: 1060, s: 300 },
  { e: "🔥", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.distraes], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Subeyseder: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.distraes, T.agua], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "📱", x: 330, y: 1080, s: 170, d: T.distraes, mov: "late" },
        { e: "🍲", x: 750, y: 1080, s: 170, d: T.olla },
      ]}
      bucle={{ d: T.final, hasta: T.agua, texto: "un truco para evitarlo: al final" }}
    />
  );
};

export const E1Elagua: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.agua, T.nata], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.agua, "en el agua"], [T.revientan, "las burbujas revientan arriba"], [T.proteinas, "pero la leche tiene proteínas"]]}
      piezas={[
        { e: "💧", x: 330, y: 1000, s: 150, d: T.agua, mov: "flota" },
        { e: "🫧", x: 750, y: 1000, s: 150, d: T.revientan, mov: "crece" },
        { e: "🥛", x: 540, y: 1290, s: 150, d: T.proteinas, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.proteinas, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Lanata: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.nata, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.nata, "forman una nata"], [T.elastica, "una capa elástica"], [T.atrapadas, "las burbujas quedan atrapadas"], [T.globo, "la empujan como un globo"]]}
      piezas={[
        { e: "🧈", x: 330, y: 1000, s: 135, d: T.nata, mov: "sube" },
        { e: "🪢", x: 750, y: 1000, s: 135, d: T.elastica, mov: "izq" },
        { e: "🫧", x: 330, y: 1290, s: 135, d: T.atrapadas, mov: "der" },
        { e: "🎈", x: 750, y: 1290, s: 135, d: T.globo, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.globo, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.globo, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Cucharadem: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el truco?"], [T.remover, "remover rompe la nata"], [T.madera, "una cuchara de madera encima"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🥄", x: 750, y: 1000, s: 150, d: T.remover },
        { e: "🪵", x: 540, y: 1290, s: 150, d: T.madera, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.madera, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.madera+0.8, texto: "🥛 la nata es una tapa" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
