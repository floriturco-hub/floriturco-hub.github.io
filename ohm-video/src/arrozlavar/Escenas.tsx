import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/arrozlavar/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  enjuaga: 1.82, // enjuaga
  directo: 3.49, // directo
  final: 4.84, // final
  turbia: 7.78, // turbia
  almidon: 9.49, // almidón
  pulirlos: 12.33, // pulirlos
  pegamento: 16.51, // pegamento
  pastoso: 18.11, // pastoso
  sueltos: 21.45, // sueltos
  risotto: 22.66, // risotto
  yp: 28.14, // ¿Y
  arsenico: 30.95, // arsénico
  arrozales: 32.95, // arrozales
  eso: 33.96, // eso
  fin: 35.56, // FIN
};

const FONDO = "#26241E";
const P: Pieza[] = [
  { e: "🍚", x: 540, y: 1060, s: 300 },
  { e: "💧", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.enjuaga], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Enjuagar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.enjuaga, T.turbia], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "💧", x: 330, y: 1080, s: 170, d: T.enjuaga, mov: "late" },
        { e: "🍲", x: 750, y: 1080, s: 170, d: T.directo },
      ]}
      bucle={{ d: T.final, hasta: T.turbia, texto: "qué más se va: al final" }}
    />
  );
};

export const E1Aguaturbia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.turbia, T.pegamento], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.turbia, "el agua turbia"], [T.almidon, "es almidón suelto"], [T.pulirlos, "se forma al pulirlos"]]}
      piezas={[
        { e: "🥛", x: 330, y: 1000, s: 150, d: T.turbia, mov: "flota" },
        { e: "🌾", x: 750, y: 1000, s: 150, d: T.almidon, mov: "crece" },
        { e: "⚙️", x: 540, y: 1290, s: 150, d: T.pulirlos, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.pulirlos, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Pegamento: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.pegamento, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.pegamento, "actúa como pegamento"], [T.pastoso, "queda pastoso"], [T.sueltos, "lavado, sale suelto"], [T.risotto, "para risotto, no lo laves"]]}
      piezas={[
        { e: "🧴", x: 330, y: 1000, s: 135, d: T.pegamento, mov: "sube" },
        { e: "😖", x: 750, y: 1000, s: 135, d: T.pastoso, mov: "izq" },
        { e: "🍚", x: 330, y: 1290, s: 135, d: T.sueltos, mov: "der" },
        { e: "🥘", x: 750, y: 1290, s: 135, d: T.risotto, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.risotto, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.risotto, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elarsenico: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y qué más se va?"], [T.arsenico, "reduce un poco el arsénico"], [T.arrozales, "que absorbe en los arrozales"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "⚠️", x: 750, y: 1000, s: 150, d: T.arsenico },
        { e: "🌾", x: 540, y: 1290, s: 150, d: T.arrozales, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.arrozales, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.arrozales+0.8, texto: "🍚 lávalo, salvo para risotto" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
