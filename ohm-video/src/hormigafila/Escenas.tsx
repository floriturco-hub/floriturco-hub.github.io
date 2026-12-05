import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/hormigafila/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  miga: 2.65, // miga
  hilera: 4.58, // hilera
  final: 6.84, // final
  exploradora: 10.51, // exploradora
  rastro: 13.27, // rastro
  feromonas: 13.74, // feromonas
  antenas: 16.36, // antenas
  refuerzan: 20.00, // refuerzan
  corto: 21.53, // corto
  fuerte: 24.14, // fuerte
  dirija: 28.22, // dirija
  yp: 28.97, // ¿Y
  confundidas: 31.60, // confundidas
  vueltas: 32.55, // vueltas
  eso: 35.02, // eso
  fin: 36.87, // FIN
};

const FONDO = "#2A2018";
const P: Pieza[] = [
  { e: "🐜", x: 540, y: 1060, s: 300 },
  { e: "➡️", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.miga], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Unahilera: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.miga, T.exploradora], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🍪", x: 330, y: 1080, s: 170, d: T.miga, mov: "late" },
        { e: "🐜", x: 750, y: 1080, s: 170, d: T.hilera },
      ]}
      bucle={{ d: T.final, hasta: T.exploradora, texto: "qué pasa si borras el camino: al final" }}
    />
  );
};

export const E1Feromonas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.exploradora, T.refuerzan], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.exploradora, "la primera exploradora"], [T.rastro, "deja un rastro"], [T.feromonas, "de feromonas"], [T.antenas, "que huelen con las antenas"]]}
      piezas={[
        { e: "🐜", x: 330, y: 1000, s: 135, d: T.exploradora, mov: "flota" },
        { e: "〰️", x: 750, y: 1000, s: 135, d: T.rastro, mov: "crece" },
        { e: "🧪", x: 330, y: 1290, s: 135, d: T.feromonas, mov: "cae" },
        { e: "📡", x: 750, y: 1290, s: 135, d: T.antenas, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.antenas, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Elcaminoma: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.refuerzan, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.refuerzan, "las demás lo refuerzan"], [T.corto, "el camino más corto"], [T.fuerte, "huele más fuerte"], [T.dirija, "sin que nadie dirija"]]}
      piezas={[
        { e: "➕", x: 330, y: 1000, s: 135, d: T.refuerzan, mov: "izq" },
        { e: "📏", x: 750, y: 1000, s: 135, d: T.corto, mov: "der" },
        { e: "👃", x: 330, y: 1290, s: 135, d: T.fuerte, mov: "gira" },
        { e: "🚫", x: 750, y: 1290, s: 135, d: T.dirija, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.dirija, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.dirija, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Perdidas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y si borras el camino?"], [T.confundidas, "se detienen confundidas"], [T.vueltas, "hasta encontrar el rastro"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "😵", x: 750, y: 1000, s: 150, d: T.confundidas, mov: "flota" },
        { e: "🔄", x: 540, y: 1290, s: 150, d: T.vueltas, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.vueltas, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.vueltas+0.8, texto: "🐜 una autopista de olor" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
