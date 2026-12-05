import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/hervireverest/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  cima: 2.58, // cima
  setenta: 4.91, // setenta
  final: 6.33, // final
  temperatura: 10.47, // temperatura
  presion: 15.31, // presión
  cien: 18.55, // cien
  subir: 19.64, // subir
  burbujea: 22.98, // burbujea
  bogota: 25.27, // Bogotá
  noventa: 27.38, // noventa
  yp: 28.39, // ¿Y
  fria: 30.69, // fría
  tarda: 31.64, // tarda
  eso: 33.53, // eso
  fin: 35.71, // FIN
};

const FONDO = "#1E2430";
const P: Pieza[] = [
  { e: "🏔️", x: 540, y: 1060, s: 300 },
  { e: "🍝", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.cima], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E070grados: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cima, T.temperatura], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🏔️", x: 330, y: 1080, s: 170, d: T.cima, mov: "late" },
        { e: "70 °C", x: 750, y: 1080, s: 127, d: T.setenta, mov: "crece", txt: true, color: C.white },
      ]}
      bucle={{ d: T.final, hasta: T.temperatura, texto: "qué le pasa a tu pasta: al final" }}
    />
  );
};

export const E1Vencerlapr: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.temperatura, T.subir], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.temperatura, "no solo depende de la temperatura"], [T.presion, "hay que vencer la presión del aire"], [T.cien, "a nivel del mar, a 100"]]}
      piezas={[
        { e: "🌡️", x: 330, y: 1000, s: 150, d: T.temperatura, mov: "flota" },
        { e: "🎈", x: 750, y: 1000, s: 150, d: T.presion, mov: "crece" },
        { e: "100 °C", x: 540, y: 1290, s: 112, d: T.cien, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.cien, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Elairepesa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.subir, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.subir, "al subir, el aire empuja menos"], [T.burbujea, "y burbujea antes"], [T.bogota, "en Bogotá"], [T.noventa, "hierve a unos 92"]]}
      piezas={[
        { e: "⬆️", x: 330, y: 1000, s: 135, d: T.subir, mov: "sube" },
        { e: "🫧", x: 750, y: 1000, s: 135, d: T.burbujea, mov: "izq" },
        { e: "🇨🇴", x: 330, y: 1290, s: 135, d: T.bogota, mov: "der" },
        { e: "92 °C", x: 750, y: 1290, s: 101, d: T.noventa, mov: "crece", txt: true, color: C.cyan },
      ]}
      fx={[{ k: "destello", d: T.noventa, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.noventa, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Pastacruda: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la pasta?"], [T.fria, "el agua hirviendo está más fría"], [T.tarda, "la comida tarda más"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🌡️", x: 750, y: 1000, s: 150, d: T.fria },
        { e: "🍝", x: 540, y: 1290, s: 150, d: T.tarda, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.tarda, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.tarda+0.8, texto: "🍝 olla a presión = nivel del mar" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
