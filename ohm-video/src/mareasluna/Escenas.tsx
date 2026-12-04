import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/mareasluna/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Mareas: la gravedad lunar disminuye con la distancia; el océano del lado de la Luna es atraído más que el centro de la Tierra (abultamiento), y la Tierra más que el océano del lado opuesto (segundo abultamiento). Por eso hay dos mareas altas al día.
export const T = {
  veces: 2.15, // veces
  sube: 3.42, // sube
  baja: 3.93, // baja
  playas: 4.51, // playas
  final: 5.46, // final
  altas: 7.16, // altas
  atrae: 9.16, // atrae
  gravedad: 9.67, // gravedad
  fuerte: 12.44, // fuerte
  cerca: 13.60, // cerca
  oceano: 14.47, // océano
  jalado: 16.00, // jalado
  resto: 17.42, // resto
  amontona: 19.05, // amontona
  abultamiento: 20.29, // abultamiento
  marea: 21.38, // marea
  mientras: 22.62, // Mientras
  playa: 24.14, // playa
  debajo: 24.95, // debajo
  yp: 27.71, // ¿Y
  opuesto: 29.38, // opuesto
  jalada: 30.55, // jalada
  lejana: 31.71, // lejana
  atras: 32.76, // atrás
  otro: 33.67, // otro
  eso: 35.20, // eso
  fin: 36.80, // FIN
};

const FONDO = "#0F1E34";
const P: Pieza[] = [
  { e: "🌙", x: 760, y: 880, s: 180 },
  { e: "🌊", x: 440, y: 1120, s: 280 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.veces], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.veces, T.atrae], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🌊", x: 540, y: 1060, s: 200, d: T.veces },
        { e: "⬆️", x: 300, y: 1060, s: 110, d: T.sube, mov: "sube" },
        { e: "⬇️", x: 780, y: 1060, s: 110, d: T.baja, mov: "cae" },
        { e: "🏖️", x: 540, y: 1300, s: 140, d: T.playas },
      ]}
      bucle={{ d: T.final, hasta: T.atrae, texto: "por qué hay dos mareas altas y no una: al final" }}
    />
  );
};

export const Gravedad: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.atrae, T.oceano], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.atrae, "la Luna atrae con su gravedad"], [T.fuerte, "pero atrae más fuerte"], [T.cerca, "lo que está más cerca"]]}
      piezas={[
        { e: "🌙", x: 800, y: 1000, s: 150, d: T.atrae },
        { e: "🌍", x: 340, y: 1100, s: 220, d: T.gravedad },
        { e: "🧲", x: 600, y: 1300, s: 110, d: T.fuerte, mov: "late" },
      ]}
      fx={[{ k: "onda", d: T.atrae, x: 800, y: 1000, color: C.yellow }]}
    />
  );
};

export const Bulto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.oceano, T.mientras], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.oceano, "el océano del lado de la Luna"], [T.jalado, "es jalado un poco más"], [T.amontona, "el agua se amontona"], [T.marea, "marea alta"]]}
      piezas={[
        { e: "🌍", x: 400, y: 1100, s: 220, d: T.oceano },
        { e: "🌊", x: 600, y: 1100, s: 130, d: T.amontona, mov: "der" },
        { e: "🌙", x: 860, y: 1100, s: 120, d: T.oceano+0.3 },
      ]}
      fx={[{ k: "destello", d: T.marea, x: 600, y: 1100, color: C.cyan }]}
    />
  );
};

export const Gira: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.mientras, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.mientras, "mientras la Tierra gira"], [T.playa, "cada playa pasa"], [T.debajo, "debajo del abultamiento: sube"]]}
      piezas={[
        { e: "🌍", x: 540, y: 1080, s: 240, d: T.mientras, mov: "gira" },
        { e: "🏖️", x: 540, y: 1320, s: 120, d: T.playa },
        { e: "⬆️", x: 760, y: 1320, s: 100, d: T.debajo, mov: "sube" },
      ]}
    />
  );
};

export const Dos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y por qué dos?"], [T.opuesto, "en el lado opuesto"], [T.jalada, "la Tierra es jalada más"], [T.lejana, "que el agua lejana"], [T.otro, "que se queda atrás: otro abultamiento"]]}
      piezas={[
        { e: "🌊", x: 220, y: 1100, s: 120, d: T.atras, mov: "izq" },
        { e: "🌍", x: 470, y: 1100, s: 220, d: T.opuesto },
        { e: "🌊", x: 700, y: 1100, s: 120, d: T.opuesto+0.3 },
        { e: "🌙", x: 900, y: 1100, s: 110, d: T.opuesto+0.3 },
      ]}
      fx={[{ k: "destello", d: T.otro, x: 220, y: 1100, color: C.cyan }]}
      tarjeta={{ d: T.otro+0.8, texto: "🌊 dos bultos = dos mareas altas" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
