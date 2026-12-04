import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/jupitermancha/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Gran Mancha Roja: anticiclón con vientos de más de 400 km/h, observada continuamente desde 1830 (quizá desde 1665); dura siglos porque no hay superficie sólida que la frene. Se encoge: a finales del siglo XIX cabían ~3 Tierras, hoy ~1,3.
export const T = {
  roja: 2.33, // roja
  tormenta: 3.06, // tormenta
  final: 5.56, // final
  anticiclon: 8.95, // anticiclón
  remolino: 10.54, // remolino
  vientos: 11.69, // vientos
  cuatrocientos: 12.44, // cuatrocientos
  doscientos: 15.71, // doscientos
  trescientos: 18.18, // trescientos
  tormentas: 20.00, // tormentas
  firme: 21.75, // firme
  gas: 23.78, // gas
  siglos: 26.80, // siglos
  yp: 27.64, // ¿Y
  encogiendo: 29.24, // encogiendo
  tres: 31.31, // tres
  cabe: 32.47, // cabe
  eso: 34.04, // eso
  fin: 35.93, // FIN
};

const FONDO = "#2A1A14";
const P: Pieza[] = [
  { e: "🪐", x: 540, y: 1060, s: 320 },
  { e: "🔴", x: 620, y: 1120, s: 70 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.roja], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.roja, T.anticiclon], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🔴", x: 380, y: 1060, s: 240, d: T.roja, mov: "late" },
        { e: "🌍", x: 780, y: 1060, s: 120, d: T.tormenta, mov: "izq" },
      ]}
      fx={[{ k: "onda", d: T.tormenta, x: 380, y: 1060, color: C.red }]}
      bucle={{ d: T.final, hasta: T.anticiclon, texto: "qué le está pasando: al final" }}
    />
  );
};

export const Remolino: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.anticiclon, T.doscientos], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.anticiclon, "un anticiclón gigante"], [T.remolino, "un remolino de nubes"], [T.vientos, "con vientos de más de 400 km/h"]]}
      piezas={[
        { e: "🌀", x: 540, y: 1040, s: 260, d: T.anticiclon, mov: "gira" },
        { e: "400 km/h", x: 540, y: 1300, s: 90, d: T.cuatrocientos, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "particulas", d: T.vientos, x: 540, y: 1040, color: C.orange }]}
    />
  );
};

export const Edad: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.doscientos, T.tormentas], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.doscientos, "se observa desde hace casi 200 años"], [T.trescientos, "quizá desde hace más de 300"]]}
      piezas={[
        { e: "🔭", x: 340, y: 1060, s: 160, d: T.doscientos },
        { e: "200", x: 740, y: 980, s: 110, d: T.doscientos+0.4, h: T.trescientos, txt: true, color: C.cyan },
        { e: "300+", x: 740, y: 980, s: 110, d: T.trescientos, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.trescientos, x: 740, y: 980, color: C.yellow }]}
    />
  );
};

export const Gas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.tormentas, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.tormentas, "en la Tierra, las tormentas se debilitan al tocar tierra"], [T.gas, "Júpiter es una bola de gas: no hay suelo"], [T.siglos, "puede durar siglos"]]}
      piezas={[
        { e: "🌀", x: 340, y: 1000, s: 140, d: T.tormentas, mov: "gira" },
        { e: "⛰️", x: 340, y: 1220, s: 120, d: T.firme },
        { e: "🪐", x: 760, y: 1060, s: 200, d: T.gas, mov: "late" },
      ]}
      fx={[{ k: "onda", d: T.siglos, x: 760, y: 1060, color: C.cyan }]}
    />
  );
};

export const Encoge: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y qué le pasa?"], [T.encogiendo, "se está encogiendo"], [T.tres, "hace un siglo cabían tres Tierras"], [T.cabe, "hoy cabe poco más de una"]]}
      piezas={[
        { e: "🔴", x: 540, y: 1020, s: 260, d: T.encogiendo, h: T.cabe, mov: "late" },
        { e: "🌍", x: 340, y: 1300, s: 90, d: T.tres },
        { e: "🌍", x: 540, y: 1300, s: 90, d: T.tres+0.2 },
        { e: "🌍", x: 740, y: 1300, s: 90, d: T.tres+0.4, h: T.cabe },
        { e: "🔴", x: 540, y: 1020, s: 140, d: T.cabe, mov: "late" },
      ]}
      fx={[{ k: "onda", d: T.cabe, x: 540, y: 1020, color: C.purpleLight }]}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
