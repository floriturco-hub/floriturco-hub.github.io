import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/globohelio/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  normal: 2.47, // normal
  suelo: 5.38, // suelo
  final: 6.40, // final
  ligero: 11.42, // ligero
  diminutos: 12.62, // diminutos
  sueltos: 13.74, // sueltos
  latex: 16.33, // látex
  red: 18.18, // red
  huecos: 19.13, // huecos
  escapa: 21.16, // escapa
  yp: 27.05, // ¿Y
  aluminio: 29.27, // aluminio
  porosa: 30.55, // porosa
  retienen: 31.20, // retienen
  eso: 32.58, // eso
  fin: 34.33, // FIN
};

const FONDO = "#2A1A2A";
const P: Pieza[] = [
  { e: "🎈", x: 540, y: 1060, s: 300 },
  { e: "💨", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.normal], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Aldiasigui: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.normal, T.ligero], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🎈", x: 330, y: 1080, s: 170, d: T.normal, mov: "late" },
        { e: "⬇️", x: 750, y: 1080, s: 170, d: T.suelo },
      ]}
      bucle={{ d: T.final, hasta: T.ligero, texto: "por qué los metalizados duran: al final" }}
    />
  );
};

export const E1Atomosdimi: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.ligero, T.latex], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.ligero, "el segundo más ligero"], [T.diminutos, "átomos diminutos"], [T.sueltos, "viajan sueltos"]]}
      piezas={[
        { e: "🪶", x: 330, y: 1000, s: 150, d: T.ligero, mov: "flota" },
        { e: "🔬", x: 750, y: 1000, s: 150, d: T.diminutos, mov: "crece" },
        { e: "⚪", x: 540, y: 1290, s: 150, d: T.sueltos, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.sueltos, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Huecosenel: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.latex, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.latex, "el látex del globo"], [T.red, "es una red de cadenas"], [T.huecos, "con huecos microscópicos"], [T.escapa, "y el helio escapa"]]}
      piezas={[
        { e: "🎈", x: 330, y: 1000, s: 135, d: T.latex, mov: "sube" },
        { e: "🕸️", x: 750, y: 1000, s: 135, d: T.red, mov: "izq" },
        { e: "🕳️", x: 330, y: 1290, s: 135, d: T.huecos, mov: "der" },
        { e: "💨", x: 750, y: 1290, s: 135, d: T.escapa, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.escapa, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.escapa, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Aluminio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y los metalizados?"], [T.aluminio, "llevan una capa de aluminio"], [T.porosa, "mucho menos porosa"], [T.retienen, "y retienen el helio"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "✨", x: 750, y: 1000, s: 135, d: T.aluminio },
        { e: "🛡️", x: 330, y: 1290, s: 135, d: T.porosa, mov: "flota" },
        { e: "🎈", x: 750, y: 1290, s: 135, d: T.retienen, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.retienen, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.retienen+0.8, texto: "🎈 el helio se cuela" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
