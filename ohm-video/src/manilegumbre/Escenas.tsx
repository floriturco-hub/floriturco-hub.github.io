import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/manilegumbre/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// El maní (cacahuete, Arachis hypogaea) es una legumbre, pariente del frijol, la lenteja y la arveja; la cáscara es la vaina y comemos las semillas. Tras la polinización, el ginóforo (clavo) se alarga, se dobla hacia el suelo y entierra el ovario, que madura bajo tierra (geocarpia).
export const T = {
  comemos: 2.18, // comemos
  nueces: 2.98, // nueces
  almendras: 3.64, // almendras
  final: 6.76, // final
  entierra: 7.78, // entierra
  propias: 8.51, // propias
  legumbre: 10.54, // legumbre
  pariente: 11.27, // pariente
  frijol: 11.78, // frijol
  lenteja: 12.51, // lenteja
  arveja: 13.31, // arveja
  cascara: 14.26, // cáscara
  vaina: 15.64, // vaina
  semillas: 18.55, // semillas
  diferencia: 19.45, // diferencia
  arboles: 21.16, // árboles
  planta: 22.76, // planta
  vainas: 24.00, // vainas
  maduran: 24.44, // maduran
  bajo: 24.85, // bajo
  yp: 25.75, // ¿Y
  polinizarse: 26.98, // polinizarse
  tallo: 28.00, // tallo
  alarga: 28.80, // alarga
  dobla: 29.60, // dobla
  suelo: 30.11, // suelo
  forma: 32.18, // forma
  eso: 33.16, // eso
  fin: 35.42, // FIN
};

const FONDO = "#2A2216";
const P: Pieza[] = [
  { e: "🥜", x: 540, y: 1060, s: 320 },
  { e: "❓", x: 820, y: 860, s: 110 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.comemos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.comemos, T.legumbre], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🌰", x: 300, y: 1060, s: 140, d: T.nueces },
        { e: "🥜", x: 540, y: 1060, s: 170, d: T.comemos },
        { e: "🌰", x: 780, y: 1060, s: 140, d: T.almendras },
        { e: "❌", x: 540, y: 1300, s: 120, d: T.almendras+0.8 },
      ]}
      bucle={{ d: T.final, hasta: T.legumbre, texto: "por qué entierra sus propias flores: al final" }}
    />
  );
};

export const Legumbre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.legumbre, T.diferencia], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.legumbre, "el maní es una legumbre"], [T.pariente, "pariente del frijol"], [T.lenteja, "la lenteja y la arveja"], [T.cascara, "la cáscara es una vaina"], [T.semillas, "y comemos las semillas"]]}
      piezas={[
        { e: "🥜", x: 540, y: 900, s: 140, d: T.legumbre },
        { e: "🫘", x: 300, y: 1130, s: 110, d: T.frijol },
        { e: "🟤", x: 540, y: 1130, s: 90, d: T.lenteja },
        { e: "🫛", x: 780, y: 1130, s: 110, d: T.arveja },
        { e: "🥜", x: 540, y: 1340, s: 120, d: T.semillas, mov: "late" },
      ]}
    />
  );
};

export const Tierra: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.diferencia, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.diferencia, "a diferencia de las nueces"], [T.arboles, "que crecen en árboles"], [T.planta, "el maní crece en una planta pequeña"], [T.maduran, "y sus vainas maduran bajo tierra"]]}
      piezas={[
        { e: "🌳", x: 340, y: 1060, s: 170, d: T.arboles },
        { e: "🌱", x: 740, y: 1000, s: 130, d: T.planta },
        { e: "🟫", x: 740, y: 1220, s: 180, d: T.bajo },
        { e: "🥜", x: 740, y: 1240, s: 90, d: T.maduran, mov: "late" },
      ]}
    />
  );
};

export const Entierra: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y las flores?"], [T.polinizarse, "tras polinizarse"], [T.alarga, "el tallo de la flor se alarga"], [T.dobla, "se dobla hacia el suelo y se entierra"], [T.forma, "ahí se forma el maní"]]}
      piezas={[
        { e: "🌼", x: 540, y: 940, s: 150, d: T.polinizarse },
        { e: "⤵️", x: 540, y: 1120, s: 120, d: T.dobla, mov: "cae" },
        { e: "🟫", x: 540, y: 1320, s: 200, d: T.suelo },
        { e: "🥜", x: 540, y: 1320, s: 100, d: T.forma, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.forma, x: 540, y: 1320, color: C.yellow }]}
      tarjeta={{ d: T.forma+0.6, texto: "🥜 fruto bajo tierra: geocarpia" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
