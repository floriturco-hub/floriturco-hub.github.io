import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/trencurvas/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  eje: 4.11, // eje
  juntas: 6.33, // juntas
  final: 7.49, // final
  curva: 10.40, // curva
  distancia: 12.58, // distancia
  diferencial: 15.64, // diferencial
  tren: 16.80, // tren
  conos: 21.89, // conos
  ancha: 28.98, // ancha
  estrecha: 30.47, // estrecha
  yp: 34.47, // ¿Y
  patinarian: 35.71, // patinarían
  gastarian: 37.38, // gastarían
  eso: 38.76, // eso
  fin: 40.66, // FIN
};

const FONDO = "#22201E";
const P: Pieza[] = [
  { e: "🚆", x: 540, y: 1060, s: 300 },
  { e: "↪️", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.eje], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Ejerigido: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.eje, T.curva], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🔩", x: 330, y: 1080, s: 170, d: T.eje, mov: "late" },
        { e: "🔗", x: 750, y: 1080, s: 170, d: T.juntas },
      ]}
      bucle={{ d: T.final, hasta: T.curva, texto: "qué pasaría con ruedas planas: al final" }}
    />
  );
};

export const E1Elproblema: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.curva, T.conos], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.curva, "en una curva"], [T.distancia, "la de fuera recorre más"], [T.diferencial, "el auto tiene diferencial"], [T.tren, "el tren no"]]}
      piezas={[
        { e: "↪️", x: 330, y: 1000, s: 135, d: T.curva, mov: "flota" },
        { e: "📏", x: 750, y: 1000, s: 135, d: T.distancia, mov: "crece" },
        { e: "⚙️", x: 330, y: 1290, s: 135, d: T.diferencial, mov: "cae" },
        { e: "🚆", x: 750, y: 1290, s: 135, d: T.tren, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.tren, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Ruedasconi: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.conos, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.conos, "las ruedas son conos"], [T.ancha, "la de fuera apoya en lo ancho"], [T.estrecha, "la de dentro, en lo estrecho"]]}
      piezas={[
        { e: "🔺", x: 330, y: 1000, s: 150, d: T.conos, mov: "izq" },
        { e: "📐", x: 750, y: 1000, s: 150, d: T.ancha, mov: "der" },
        { e: "📏", x: 540, y: 1290, s: 150, d: T.estrecha, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.estrecha, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.estrecha, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Patinarian: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y con ruedas planas?"], [T.patinarian, "patinarían en cada curva"], [T.gastarian, "y se gastarían"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🛞", x: 750, y: 1000, s: 150, d: T.patinarian },
        { e: "🔧", x: 540, y: 1290, s: 150, d: T.gastarian, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.gastarian, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.gastarian+0.8, texto: "🚆 conos en vez de cilindros" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
