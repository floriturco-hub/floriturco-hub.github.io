import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/brujulanorte/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Geodinamo: corrientes de hierro líquido en el núcleo externo generan el campo magnético terrestre. El polo norte magnético se desplazaba ~50 km/año hacia Siberia (principios de los 2000-2020). El polo norte de la aguja apunta al polo geográfico Norte, que magnéticamente es un polo sur.
export const T = {
  pilas: 2.47, // pilas
  aguja: 3.71, // aguja
  final: 6.62, // final
  secreto: 7.42, // secreto
  polo: 8.36, // polo
  realidad: 9.89, // realidad
  funciona: 12.44, // funciona
  gigante: 13.67, // gigante
  nucleo: 14.87, // núcleo
  hierro: 15.42, // hierro
  corrientes: 17.60, // corrientes
  rodea: 19.86, // rodea
  pequeno: 22.76, // pequeño
  libre: 23.49, // libre
  alinea: 24.76, // alinea
  avanzaba: 28.07, // avanzaba
  cincuenta: 28.80, // cincuenta
  siberia: 30.47, // Siberia
  yp: 31.42, // ¿Y
  opuestos: 33.74, // opuestos
  atraen: 34.47, // atraen
  artico: 37.36, // Ártico
  eso: 40.73, // eso
  fin: 42.47, // FIN
};

const FONDO = "#1E2626";
const P: Pieza[] = [
  { e: "🧭", x: 540, y: 1060, s: 320 },
  { e: "❓", x: 820, y: 860, s: 110 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.pilas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.pilas, T.funciona], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🔋", x: 300, y: 960, s: 110, d: T.pilas },
        { e: "📶", x: 300, y: 1160, s: 110, d: T.pilas+0.4 },
        { e: "❌", x: 300, y: 1060, s: 200, d: T.pilas+0.8 },
        { e: "🧭", x: 720, y: 1060, s: 220, d: T.aguja, mov: "late" },
      ]}
      bucle={{ d: T.final, hasta: T.funciona, texto: "el norte magnético es en realidad un polo sur: al final" }}
    />
  );
};

export const Iman: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.funciona, T.libre], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.funciona, "la Tierra funciona como un imán"], [T.gigante, "gigante"], [T.nucleo, "en su núcleo, hierro líquido"], [T.corrientes, "esas corrientes generan el campo"], [T.rodea, "que rodea el planeta"]]}
      piezas={[
        { e: "🌍", x: 540, y: 1080, s: 260, d: T.funciona },
        { e: "🧲", x: 540, y: 1080, s: 130, d: T.gigante, mov: "late" },
        { e: "🔥", x: 540, y: 1340, s: 110, d: T.hierro, mov: "gira" },
      ]}
      fx={[{ k: "onda", d: T.rodea, x: 540, y: 1080, color: C.cyan }]}
    />
  );
};

export const Aguja: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.libre, T.avanzaba], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.libre, "la aguja es un imán libre para girar"], [T.alinea, "y se alinea con el campo"]]}
      piezas={[
        { e: "🧭", x: 540, y: 1080, s: 260, d: T.libre, mov: "gira" },
        { e: "⬆️", x: 540, y: 1340, s: 110, d: T.alinea },
      ]}
      fx={[{ k: "destello", d: T.alinea, x: 540, y: 1080, color: C.yellow }]}
    />
  );
};

export const Siberia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.avanzaba, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.avanzaba, "el polo magnético se mueve"], [T.cincuenta, "unos 50 km por año"], [T.siberia, "hacia Siberia"]]}
      piezas={[
        { e: "📍", x: 340, y: 1060, s: 150, d: T.avanzaba, mov: "der" },
        { e: "50 km/año", x: 540, y: 1260, s: 100, d: T.cincuenta, mov: "crece", txt: true, color: C.yellow },
        { e: "🗺️", x: 760, y: 1060, s: 140, d: T.siberia },
      ]}
    />
  );
};

export const Opuestos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el secreto?"], [T.opuestos, "los polos opuestos se atraen"], [T.atraen, "si atrae el norte de la aguja..."], [T.artico, "el Ártico es magnéticamente un polo sur"]]}
      piezas={[
        { e: "🧲", x: 340, y: 1060, s: 170, d: T.opuestos },
        { e: "🧲", x: 740, y: 1060, s: 170, d: T.opuestos+0.3, mov: "izq" },
        { e: "N", x: 540, y: 1300, s: 120, d: T.artico, mov: "crece", txt: true, color: C.red },
        { e: "= S", x: 700, y: 1300, s: 120, d: T.artico+0.6, mov: "crece", txt: true, color: C.cyan },
      ]}
      fx={[{ k: "destello", d: T.artico+0.6, x: 640, y: 1300, color: C.purpleLight }]}
      tarjeta={{ d: T.artico+1.2, texto: "🧭 el norte de la aguja busca un sur" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
