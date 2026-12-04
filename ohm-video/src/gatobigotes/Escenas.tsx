import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/gatobigotes/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Vibrisas: pelos más gruesos y profundos con folículos muy inervados; detectan corrientes de aire; miden aproximadamente el ancho del cuerpo; los adelantan al cazar (hipermetropía de cerca); también en cejas, barbilla y patas delanteras. Cortarlas no duele pero desorienta.
export const T = {
  gato: 2.76, // gato
  normales: 3.93, // normales
  final: 5.02, // final
  vibrisas: 8.00, // vibrisas
  gruesos: 9.42, // gruesos
  profundo: 11.35, // profundo
  terminaciones: 13.82, // terminaciones
  aire: 17.67, // aire
  ancho: 19.34, // ancho
  cabe: 21.67, // cabe
  borroso: 23.78, // borroso
  presa: 27.49, // presa
  cejas: 29.09, // cejas
  patas: 30.62, // patas
  yp: 31.86, // ¿Y
  duele: 33.45, // duele
  desorientado: 34.40, // desorientado
  crecer: 38.11, // crecer
  eso: 38.95, // eso
  fin: 40.44, // FIN
};

const FONDO = "#26201A";
const P: Pieza[] = [
  { e: "🐱", x: 540, y: 1060, s: 340 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.gato], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.gato, T.vibrisas], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🐱", x: 540, y: 1060, s: 300, d: T.gato, mov: "late" },
        { e: "🔍", x: 820, y: 900, s: 130, d: T.normales, mov: "izq" },
      ]}
      fx={[{ k: "destello", d: T.normales, x: 820, y: 900, color: C.yellow }]}
      bucle={{ d: T.final, hasta: T.vibrisas, texto: "qué pasa si se los cortas: al final" }}
    />
  );
};

export const Vibrisas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.vibrisas, T.ancho], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.vibrisas, "se llaman vibrisas"], [T.gruesos, "más gruesas"], [T.profundo, "ancladas mucho más profundo"], [T.terminaciones, "con montones de terminaciones nerviosas"], [T.aire, "sienten el más leve movimiento del aire"]]}
      piezas={[
        { e: "🐱", x: 540, y: 1000, s: 240, d: T.vibrisas },
        { e: "⚡", x: 300, y: 1240, s: 110, d: T.terminaciones, mov: "late" },
        { e: "⚡", x: 780, y: 1240, s: 110, d: T.terminaciones+0.3, mov: "late" },
        { e: "🌬️", x: 540, y: 1270, s: 130, d: T.aire, mov: "der" },
      ]}
      fx={[{ k: "rayo", d: T.terminaciones, x: 540, y: 900, color: C.cyan }, { k: "onda", d: T.aire, x: 540, y: 1270, color: C.white }]}
    >
      <path d="M 420 1040 L 200 1000 M 420 1060 L 190 1070 M 660 1040 L 880 1000 M 660 1060 L 890 1070" stroke="#E8E6F0" strokeWidth={5} strokeLinecap="round" opacity={0.85} />
    </Escena>
  );
};

export const Medida: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.ancho, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.ancho, "miden lo ancho de su cuerpo"], [T.cabe, "le dicen si cabe por un hueco"], [T.borroso, "de cerca ve borroso"], [T.presa, "al cazar los apunta hacia delante"], [T.cejas, "también en cejas, barbilla y patas"]]}
      piezas={[
        { e: "📏", x: 540, y: 960, s: 180, d: T.ancho, h: T.borroso },
        { e: "🕳️", x: 780, y: 1220, s: 140, d: T.cabe, h: T.borroso, mov: "late" },
        { e: "👓", x: 300, y: 1000, s: 140, d: T.borroso },
        { e: "🐭", x: 780, y: 1100, s: 130, d: T.presa, mov: "izq" },
        { e: "🐾", x: 540, y: 1280, s: 110, d: T.patas, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.presa, x: 780, y: 1100, color: C.orange }]}
    />
  );
};

export const Cortar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      golpe={T.desorientado}
      titulos={[[T.yp, "¿y si se los cortas?"], [T.duele, "no le duele..."], [T.desorientado, "pero queda desorientado"]]}
      piezas={[
        { e: "✂️", x: 540, y: 960, s: 180, d: T.yp+0.5, h: T.duele, mov: "gira" },
        { e: "😿", x: 540, y: 1060, s: 240, d: T.desorientado, mov: "late" },
        { e: "💥", x: 820, y: 900, s: 120, d: T.desorientado+1 },
      ]}
      fx={[{ k: "onda", d: T.desorientado, x: 540, y: 1060, color: C.red }]}
      tarjeta={{ d: T.crecer, texto: "🌱 hasta que le vuelven a crecer" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
