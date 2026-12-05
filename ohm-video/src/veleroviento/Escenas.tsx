import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/veleroviento/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  imposible: 2.54, // imposible
  frente: 4.56, // frente
  final: 6.91, // final
  sabana: 10.40, // sábana
  curvada: 13.60, // curvada
  ala: 14.91, // ala
  presion: 18.33, // presión
  fuerza: 19.64, // fuerza
  quilla: 22.69, // quilla
  deslice: 23.64, // deslice
  delante: 26.04, // delante
  yp: 26.91, // ¿Y
  directo: 28.66, // directo
  diagonal: 30.47, // diagonal
  eso: 33.09, // eso
  fin: 35.49, // FIN
};

const FONDO = "#14243A";
const P: Pieza[] = [
  { e: "⛵", x: 540, y: 1060, s: 300 },
  { e: "🌬️", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.imposible], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Defrente: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.imposible, T.sabana], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🤯", x: 330, y: 1080, s: 170, d: T.imposible, mov: "late" },
        { e: "🌬️", x: 750, y: 1080, s: 170, d: T.frente },
      ]}
      bucle={{ d: T.final, hasta: T.sabana, texto: "por qué va en zigzag: al final" }}
    />
  );
};

export const E1Comounala: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.sabana, T.fuerza], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.sabana, "no es solo una sábana"], [T.curvada, "la vela curvada"], [T.ala, "funciona como un ala"], [T.presion, "baja la presión"]]}
      piezas={[
        { e: "🛏️", x: 330, y: 1000, s: 135, d: T.sabana, mov: "flota" },
        { e: "⛵", x: 750, y: 1000, s: 135, d: T.curvada, mov: "crece" },
        { e: "✈️", x: 330, y: 1290, s: 135, d: T.ala, mov: "cae" },
        { e: "📉", x: 750, y: 1290, s: 135, d: T.presion, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.presion, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Laquilla: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.fuerza, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.fuerza, "aparece una fuerza"], [T.quilla, "la quilla"], [T.deslice, "impide que se deslice"], [T.delante, "solo queda hacia delante"]]}
      piezas={[
        { e: "➡️", x: 330, y: 1000, s: 135, d: T.fuerza, mov: "izq" },
        { e: "🔻", x: 750, y: 1000, s: 135, d: T.quilla, mov: "der" },
        { e: "🚫", x: 330, y: 1290, s: 135, d: T.deslice, mov: "gira" },
        { e: "⬆️", x: 750, y: 1290, s: 135, d: T.delante, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.delante, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.delante, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Zigzag: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el zigzag?"], [T.directo, "nadie va directo"], [T.diagonal, "se navega en diagonal"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🚫", x: 750, y: 1000, s: 150, d: T.directo, mov: "flota" },
        { e: "↗️", x: 540, y: 1290, s: 150, d: T.diagonal, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.diagonal, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.diagonal+0.8, texto: "⛵ la vela es un ala" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
