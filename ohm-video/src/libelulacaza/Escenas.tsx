import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/libelulacaza/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  leon: 2.47, // león
  tiburon: 2.98, // tiburón
  final: 6.66, // final
  libelula: 9.53, // libélula
  noventa: 12.44, // noventa
  lentes: 16.44, // lentes
  calcula: 20.55, // calcula
  misil: 24.00, // misil
  alas: 26.33, // alas
  atras: 27.93, // atrás
  yp: 29.99, // ¿Y
  trescientos: 31.49, // trescientos
  setenta: 34.55, // setenta
  eso: 36.15, // eso
  fin: 39.05, // FIN
};

const FONDO = "#14222A";
const P: Pieza[] = [
  { e: "🪰", x: 540, y: 1060, s: 300 },
  { e: "🎯", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.leon], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Noeselleon: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.leon, T.libelula], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🦁", x: 330, y: 1080, s: 170, d: T.leon, mov: "late" },
        { e: "🦈", x: 750, y: 1080, s: 170, d: T.tiburon },
      ]}
      bucle={{ d: T.final, hasta: T.libelula, texto: "cuánto tiempo cazan así: al final" }}
    />
  );
};

export const E1Lalibelula: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.libelula, T.calcula], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.libelula, "es la libélula"], [T.noventa, "más del noventa por ciento"], [T.lentes, "treinta mil lentes"]]}
      piezas={[
        { e: "🪰", x: 330, y: 1000, s: 150, d: T.libelula, mov: "flota" },
        { e: "90 %", x: 750, y: 1000, s: 112, d: T.noventa, mov: "crece", txt: true, color: C.yellow },
        { e: "👁️", x: 540, y: 1290, s: 150, d: T.lentes, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.lentes, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Unmisil: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.calcula, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.calcula, "calcula hacia dónde va"], [T.misil, "como un misil"], [T.alas, "sus cuatro alas"], [T.atras, "volar hacia atrás"]]}
      piezas={[
        { e: "🧮", x: 330, y: 1000, s: 135, d: T.calcula, mov: "sube" },
        { e: "🚀", x: 750, y: 1000, s: 135, d: T.misil, mov: "izq" },
        { e: "🪽", x: 330, y: 1290, s: 135, d: T.alas, mov: "der" },
        { e: "⏪", x: 750, y: 1290, s: 135, d: T.atras, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.atras, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.atras, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Prehistori: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y cuánto tiempo?"], [T.trescientos, "de años"], [T.setenta, "alas de setenta centímetros"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "300 millones", x: 750, y: 1000, s: 112, d: T.trescientos, mov: "crece", txt: true, color: C.white },
        { e: "70 cm", x: 540, y: 1290, s: 112, d: T.setenta, mov: "crece", txt: true, color: C.white },
      ]}
      fx={[{ k: "destello", d: T.setenta, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.setenta+0.8, texto: "🪰 un misil con alas" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
