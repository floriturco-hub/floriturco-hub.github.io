import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pinguinorodillas/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  pies: 3.06, // pies
  cuerda: 5.09, // cuerda
  final: 6.04, // final
  plumas: 9.27, // plumas
  muslo: 12.11, // muslo
  escondida: 17.24, // escondida
  cuclillas: 20.51, // cuclillas
  asoman: 21.60, // asoman
  calientes: 23.93, // calientes
  torpedo: 25.31, // torpedo
  yp: 26.64, // ¿Y
  ahorrar: 31.01, // ahorrar
  pendulo: 32.29, // péndulo
  eso: 33.09, // eso
  fin: 35.49, // FIN
};

const FONDO = "#1A2430";
const P: Pieza[] = [
  { e: "🐧", x: 540, y: 1060, s: 300 },
  { e: "🦵", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.pies], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Sinpiernas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.pies, T.plumas], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🐾", x: 330, y: 1080, s: 170, d: T.pies, mov: "late" },
        { e: "🧸", x: 750, y: 1080, s: 170, d: T.cuerda },
      ]}
      bucle={{ d: T.final, hasta: T.plumas, texto: "por qué se balancean: al final" }}
    />
  );
};

export const E1Piernascom: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.plumas, T.asoman], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.plumas, "debajo de las plumas"], [T.muslo, "muslo, rodilla y tobillo"], [T.escondida, "la pierna está escondida"], [T.cuclillas, "como en cuclillas"]]}
      piezas={[
        { e: "🪶", x: 330, y: 1000, s: 135, d: T.plumas, mov: "flota" },
        { e: "🍗", x: 750, y: 1000, s: 135, d: T.muslo, mov: "crece" },
        { e: "🙈", x: 330, y: 1290, s: 135, d: T.escondida, mov: "cae" },
        { e: "🧎", x: 750, y: 1290, s: 135, d: T.cuclillas, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.cuclillas, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Formadetor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.asoman, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.asoman, "solo asoman los pies"], [T.calientes, "los mantiene calientes"], [T.torpedo, "forma de torpedo"]]}
      piezas={[
        { e: "🐾", x: 330, y: 1000, s: 150, d: T.asoman, mov: "izq" },
        { e: "🔥", x: 750, y: 1000, s: 150, d: T.calientes, mov: "der" },
        { e: "🚀", x: 540, y: 1290, s: 150, d: T.torpedo, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.torpedo, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.torpedo, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Unpendulo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el balanceo?"], [T.ahorrar, "ahorran energía"], [T.pendulo, "como un péndulo"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🔋", x: 750, y: 1000, s: 150, d: T.ahorrar },
        { e: "🕰️", x: 540, y: 1290, s: 150, d: T.pendulo, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.pendulo, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.pendulo+0.8, texto: "🐧 siempre en cuclillas" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
