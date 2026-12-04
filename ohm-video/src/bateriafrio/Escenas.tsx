import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/bateriafrio/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// En las baterías de ion litio el electrolito se vuelve más viscoso con el frío y las reacciones se frenan; la resistencia interna sube y el voltaje cae bajo carga, así que el teléfono se apaga para protegerse aunque quede carga. Al volver a temperatura normal, el porcentaje suele recuperarse.
export const T = {
  helado: 2.62, // helado
  celular: 3.20, // celular
  cuarenta: 4.07, // cuarenta
  apagarse: 5.24, // apagarse
  final: 6.91, // final
  calentarse: 8.68, // calentarse
  litio: 10.40, // litio
  iones: 11.56, // iones
  viajan: 12.00, // viajan
  espeso: 15.71, // espeso
  reacciones: 16.47, // reacciones
  frenan: 17.60, // frenan
  mueven: 19.13, // mueven
  dificultad: 19.49, // dificultad
  energia: 21.96, // energía
  mide: 24.22, // mide
  repente: 25.89, // repente
  protegerse: 27.27, // protegerse
  carga: 29.02, // carga
  yp: 29.82, // ¿Y
  perdio: 32.00, // perdió
  temperatura: 33.31, // temperatura
  porcentaje: 34.55, // porcentaje
  recuperarse: 35.42, // recuperarse
  eso: 36.66, // eso
  fin: 38.62, // FIN
};

const FONDO = "#142430";
const P: Pieza[] = [
  { e: "🔋", x: 540, y: 1060, s: 300 },
  { e: "🥶", x: 800, y: 860, s: 120 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.helado], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.helado, T.litio], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "❄️", x: 300, y: 920, s: 120, d: T.helado, mov: "gira" },
        { e: "📱", x: 540, y: 1080, s: 220, d: T.celular },
        { e: "40%", x: 540, y: 1080, s: 80, d: T.cuarenta, mov: "crece", txt: true, color: C.yellow },
        { e: "⚫", x: 780, y: 1280, s: 110, d: T.apagarse },
      ]}
      bucle={{ d: T.final, hasta: T.litio, texto: "qué pasa cuando el celular se vuelve a calentar: al final" }}
    />
  );
};

export const Iones: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.litio, T.espeso], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.litio, "una batería de litio funciona"], [T.iones, "con iones"], [T.viajan, "que viajan a través de un líquido"]]}
      piezas={[
        { e: "🔋", x: 540, y: 1080, s: 260, d: T.litio },
        { e: "⚪", x: 400, y: 1080, s: 60, d: T.viajan, mov: "der" },
        { e: "⚪", x: 480, y: 1140, s: 60, d: T.viajan+0.3, mov: "der" },
      ]}
    />
  );
};

export const Espeso: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.espeso, T.mide], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.espeso, "con frío el líquido se vuelve espeso"], [T.reacciones, "las reacciones químicas"], [T.frenan, "se frenan"], [T.dificultad, "los iones se mueven con dificultad"], [T.energia, "no da la energía que pide el teléfono"]]}
      piezas={[
        { e: "🍯", x: 340, y: 1060, s: 160, d: T.espeso },
        { e: "🐢", x: 740, y: 1060, s: 160, d: T.frenan, mov: "der" },
        { e: "⚡", x: 540, y: 1300, s: 120, d: T.energia },
        { e: "❌", x: 540, y: 1300, s: 140, d: T.energia+0.3 },
      ]}
    />
  );
};

export const Apaga: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.mide, T.yp], [1, 1.05])}
      fondo={FONDO}
      golpe={T.repente+0.8}
      titulos={[[T.mide, "el celular mide el voltaje"], [T.repente, "ve que cae y de repente"], [T.protegerse, "se apaga para protegerse"], [T.carga, "aunque todavía quede carga"]]}
      piezas={[
        { e: "📱", x: 540, y: 1060, s: 200, d: T.mide },
        { e: "📉", x: 800, y: 940, s: 110, d: T.repente, mov: "cae" },
        { e: "🛡️", x: 300, y: 940, s: 110, d: T.protegerse, mov: "late" },
        { e: "🔋", x: 540, y: 1320, s: 110, d: T.carga },
      ]}
    />
  );
};

export const Vuelve: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y al calentarse?"], [T.perdio, "la energía no se perdió"], [T.temperatura, "cuando vuelve a temperatura normal"], [T.porcentaje, "el porcentaje suele recuperarse"]]}
      piezas={[
        { e: "☀️", x: 340, y: 980, s: 140, d: T.temperatura, mov: "gira" },
        { e: "📱", x: 640, y: 1080, s: 200, d: T.temperatura+0.3 },
        { e: "🔋", x: 640, y: 1320, s: 110, d: T.porcentaje, mov: "late" },
        { e: "↗️", x: 860, y: 1080, s: 110, d: T.recuperarse, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.recuperarse, x: 640, y: 1080, color: C.yellow }]}
      tarjeta={{ d: T.recuperarse+0.6, texto: "🧤 guárdalo en un bolsillo interior" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
