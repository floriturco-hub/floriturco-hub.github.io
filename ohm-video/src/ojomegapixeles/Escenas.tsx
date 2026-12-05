import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/ojomegapixeles/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  internet: 2.47, // internet
  setenta: 5.24, // setenta
  final: 7.20, // final
  suponer: 10.91, // suponer
  fovea: 15.56, // fóvea
  centro: 17.42, // centro
  conos: 20.80, // conos
  borrosa: 23.49, // borrosa
  color: 24.80, // color
  yp: 25.38, // ¿Y
  pocos: 28.80, // pocos
  cerebro: 30.22, // cerebro
  eso: 32.76, // eso
  fin: 34.62, // FIN
};

const FONDO = "#1A1E2E";
const P: Pieza[] = [
  { e: "👁️", x: 540, y: 1060, s: 300 },
  { e: "📷", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.internet], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0576mp: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.internet, T.suponer], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🌐", x: 330, y: 1080, s: 170, d: T.internet, mov: "late" },
        { e: "576 MP", x: 750, y: 1080, s: 127, d: T.setenta, mov: "crece", txt: true, color: C.white },
      ]}
      bucle={{ d: T.final, hasta: T.suponer, texto: "cuántos de verdad: al final" }}
    />
  );
};

export const E1Notodoesni: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.suponer, T.conos], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.suponer, "supone que todo es nítido"], [T.fovea, "solo la fóvea ve con detalle"], [T.centro, "un punto en el centro de la retina"]]}
      piezas={[
        { e: "🤔", x: 330, y: 1000, s: 150, d: T.suponer, mov: "flota" },
        { e: "🎯", x: 750, y: 1000, s: 150, d: T.fovea, mov: "crece" },
        { e: "👁️", x: 540, y: 1290, s: 150, d: T.centro, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.centro, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Elrestobor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.conos, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.conos, "120 conos por grado"], [T.borrosa, "fuera de ella todo es borroso"], [T.color, "y casi sin color"]]}
      piezas={[
        { e: "🔬", x: 330, y: 1000, s: 150, d: T.conos, mov: "sube" },
        { e: "🌫️", x: 750, y: 1000, s: 150, d: T.borrosa, mov: "izq" },
        { e: "🎨", x: 540, y: 1290, s: 150, d: T.color, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.color, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.color, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Pocosmegap: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y de verdad?"], [T.pocos, "unos pocos megapíxeles"], [T.cerebro, "tu cerebro arma el resto"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "pocos MP", x: 750, y: 1000, s: 112, d: T.pocos, mov: "crece", txt: true, color: C.white },
        { e: "🧠", x: 540, y: 1290, s: 150, d: T.cerebro },
      ]}
      fx={[{ k: "destello", d: T.cerebro, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.cerebro+0.8, texto: "👁️ tu ojo no es una cámara" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
