import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pantostado/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Pan tostado: por encima de ~140 °C, azúcares reductores y aminoácidos dan la reacción de Maillard (Louis-Camille Maillard, 1912): cientos de compuestos de color, aroma y sabor; la misma de la carne asada, galletas y café. Quemado: más acrilamida.
export const T = {
  cuando: 2.47, // cuando
  sabor: 5.46, // sabor
  final: 6.33, // final
  calentarse: 8.95, // calentarse
  azucares: 11.56, // azúcares
  reaccionan: 13.60, // reaccionan
  maillard: 16.14, // Maillard
  quimico: 17.09, // químico
  crea: 20.87, // crea
  dorado: 23.31, // dorado
  aroma: 24.00, // aroma
  misma: 26.91, // misma
  carne: 27.64, // carne
  cafe: 29.38, // café
  yp: 30.47, // ¿Y
  acrilamida: 33.09, // acrilamida
  evitar: 35.13, // evitar
  eso: 36.11, // eso
  fin: 38.18, // FIN
};

const FONDO = "#2C1E12";
const P: Pieza[] = [
  { e: "🍞", x: 540, y: 1060, s: 320 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.cuando], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cuando, T.calentarse], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🍞", x: 340, y: 1060, s: 200, d: T.cuando },
        { e: "🔥", x: 340, y: 1260, s: 100, d: T.cuando+0.4, mov: "late" },
        { e: "🎨", x: 640, y: 960, s: 100, d: T.cuando+1.2 },
        { e: "👃", x: 780, y: 1060, s: 100, d: T.cuando+1.8 },
        { e: "😋", x: 640, y: 1160, s: 100, d: T.sabor },
      ]}
      bucle={{ d: T.final, hasta: T.calentarse, texto: "por qué no conviene quemarlo: al final" }}
    />
  );
};

export const Reaccion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.calentarse, T.crea], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.calentarse, "por encima de unos 140 grados"], [T.azucares, "azúcares y proteínas reaccionan"], [T.maillard, "reacción de Maillard"], [T.quimico, "por el químico francés que la describió en 1912"]]}
      piezas={[
        { e: "140 °C", x: 540, y: 960, s: 100, d: T.calentarse, mov: "crece", txt: true, color: C.red },
        { e: "🍬", x: 340, y: 1180, s: 130, d: T.azucares, mov: "der" },
        { e: "🥚", x: 740, y: 1180, s: 130, d: T.azucares+0.4, mov: "izq" },
        { e: "🧪", x: 540, y: 1180, s: 140, d: T.maillard, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.maillard, x: 540, y: 1180, color: C.yellow, r: 200 }]}
    />
  );
};

export const Sabor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.crea, T.misma], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.crea, "crea cientos de moléculas nuevas"], [T.dorado, "color dorado"], [T.aroma, "aroma tostado y sabor intenso"]]}
      piezas={[
        { e: "⚛️", x: 540, y: 980, s: 160, d: T.crea, mov: "gira" },
        { e: "🍞", x: 540, y: 1240, s: 160, d: T.dorado, mov: "late" },
      ]}
      fx={[{ k: "particulas", d: T.crea, x: 540, y: 980, color: C.orange }, { k: "destello", d: T.aroma, x: 540, y: 1240, color: C.yellow }]}
    />
  );
};

export const Igual: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.misma, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.misma, "es la misma que dora"], [T.carne, "la carne asada, las galletas"], [T.cafe, "y el café tostado"]]}
      piezas={[
        { e: "🥩", x: 300, y: 1060, s: 150, d: T.carne, mov: "sube" },
        { e: "🍪", x: 540, y: 1060, s: 150, d: T.carne+0.6, mov: "sube" },
        { e: "☕", x: 780, y: 1060, s: 150, d: T.cafe, mov: "sube" },
      ]}
    />
  );
};

export const Quemar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      golpe={T.acrilamida}
      titulos={[[T.yp, "¿y quemarlo?"], [T.acrilamida, "se forma más acrilamida"], [T.evitar, "una sustancia que conviene evitar"]]}
      piezas={[
        { e: "🍞", x: 540, y: 1040, s: 220, d: T.yp+0.3 },
        { e: "⬛", x: 540, y: 1040, s: 160, d: T.acrilamida, mov: "crece" },
        { e: "⚠️", x: 800, y: 900, s: 130, d: T.evitar, mov: "late" },
      ]}
      fx={[{ k: "onda", d: T.acrilamida, x: 540, y: 1040, color: C.red }]}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
