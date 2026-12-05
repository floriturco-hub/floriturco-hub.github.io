import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/vasossangre/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  capilares: 3.85, // capilares
  rincon: 5.38, // rincón
  final: 7.86, // final
  arterias: 11.05, // arterias
  dedo: 12.80, // dedo
  ramifican: 13.67, // ramifican
  pelo: 17.89, // pelo
  globulos: 19.27, // glóbulos
  fila: 20.62, // fila
  celula: 23.56, // célula
  corazon: 28.47, // corazón
  minuto: 31.56, // minuto
  yp: 32.39, // ¿Y
  cien: 34.98, // cien
  tierra: 37.96, // Tierra
  eso: 38.95, // eso
  fin: 41.38, // FIN
};

const FONDO = "#2A1418";
const P: Pieza[] = [
  { e: "🩸", x: 540, y: 1060, s: 300 },
  { e: "🌍", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.capilares], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Unaredesco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.capilares, T.arterias], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🩸", x: 330, y: 1080, s: 170, d: T.capilares, mov: "late" },
        { e: "🧍", x: 750, y: 1080, s: 170, d: T.rincon },
      ]}
      bucle={{ d: T.final, hasta: T.arterias, texto: "cuántas vueltas a la Tierra: al final" }}
    />
  );
};

export const E1Ramasyrama: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.arterias, T.globulos], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.arterias, "las arterias grandes"], [T.dedo, "gruesas como un dedo"], [T.ramifican, "se ramifican"], [T.pelo, "más finos que un pelo"]]}
      piezas={[
        { e: "🔴", x: 330, y: 1000, s: 135, d: T.arterias, mov: "flota" },
        { e: "☝️", x: 750, y: 1000, s: 135, d: T.dedo, mov: "crece" },
        { e: "🌳", x: 330, y: 1290, s: 135, d: T.ramifican, mov: "cae" },
        { e: "🧵", x: 750, y: 1290, s: 135, d: T.pelo, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.pelo, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Enfila: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.globulos, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.globulos, "los glóbulos rojos"], [T.fila, "pasan en fila"], [T.celula, "a cada célula"], [T.corazon, "tu corazón bombea"], [T.minuto, "en menos de un minuto"]]}
      piezas={[
        { e: "🔴", x: 290, y: 1000, s: 120, d: T.globulos, mov: "izq" },
        { e: "🚶", x: 540, y: 1000, s: 120, d: T.fila, mov: "der" },
        { e: "🦠", x: 790, y: 1000, s: 120, d: T.celula, mov: "gira" },
        { e: "❤️", x: 400, y: 1290, s: 120, d: T.corazon, mov: "late" },
        { e: "⏱️", x: 680, y: 1290, s: 120, d: T.minuto },
      ]}
      fx={[{ k: "destello", d: T.minuto, x: 680, y: 1290, color: C.cyan }, { k: "particulas", d: T.minuto, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Lavueltaal: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y las vueltas?"], [T.cien, "cien mil kilómetros"], [T.tierra, "la vuelta a la Tierra"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "100.000 km", x: 750, y: 1000, s: 112, d: T.cien, mov: "crece", txt: true, color: C.white },
        { e: "🌍", x: 540, y: 1290, s: 150, d: T.tierra, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.tierra, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.tierra+0.8, texto: "🩸 una autopista de 100.000 km" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
