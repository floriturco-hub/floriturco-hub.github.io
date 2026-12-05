import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/nucleotierra/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  nucleo: 2.47, // núcleo
  quinientos: 4.07, // quinientos
  final: 7.34, // final
  formo: 10.47, // formó
  fundida: 12.80, // fundida
  atrapada: 14.69, // atrapada
  conductor: 16.73, // conductor
  radiactivos: 19.05, // radiactivos
  uranio: 20.07, // uranio
  liberan: 21.31, // liberan
  yp: 23.05, // ¿Y
  hierro: 24.51, // hierro
  magnetico: 27.78, // magnético
  atmosfera: 29.31, // atmósfera
  eso: 31.31, // eso
  fin: 33.53, // FIN
};

const FONDO = "#2A1A14";
const P: Pieza[] = [
  { e: "🌍", x: 540, y: 1060, s: 300 },
  { e: "🔥", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.nucleo], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Comoelsol: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.nucleo, T.formo], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🔥", x: 330, y: 1080, s: 170, d: T.nucleo, mov: "late" },
        { e: "5500 °C", x: 750, y: 1080, s: 127, d: T.quinientos, mov: "crece", txt: true, color: C.white },
      ]}
      bucle={{ d: T.final, hasta: T.formo, texto: "qué pasaría si se enfriara: al final" }}
    />
  );
};

export const E1Calororigi: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.formo, T.radiactivos], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.formo, "se formó por choques"], [T.fundida, "que la dejaron fundida"], [T.atrapada, "ese calor sigue atrapado"], [T.conductor, "la roca conduce muy mal"]]}
      piezas={[
        { e: "🌍", x: 330, y: 1000, s: 135, d: T.formo, mov: "flota" },
        { e: "🔥", x: 750, y: 1000, s: 135, d: T.fundida, mov: "crece" },
        { e: "🔒", x: 330, y: 1290, s: 135, d: T.atrapada, mov: "cae" },
        { e: "🪨", x: 750, y: 1290, s: 135, d: T.conductor, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.conductor, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Radiactivi: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.radiactivos, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.radiactivos, "y por elementos radiactivos"], [T.uranio, "el uranio y el torio"], [T.liberan, "liberan calor sin parar"]]}
      piezas={[
        { e: "☢️", x: 330, y: 1000, s: 150, d: T.radiactivos, mov: "izq" },
        { e: "U", x: 750, y: 1000, s: 112, d: T.uranio, mov: "crece", txt: true, color: C.cyan },
        { e: "🔥", x: 540, y: 1290, s: 150, d: T.liberan, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.liberan, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.liberan, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elescudo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y si se enfriara?"], [T.hierro, "el hierro dejaría de moverse"], [T.magnetico, "se apagaría el campo magnético"], [T.atmosfera, "y la atmósfera escaparía"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🌀", x: 750, y: 1000, s: 135, d: T.hierro },
        { e: "🧲", x: 330, y: 1290, s: 135, d: T.magnetico, mov: "flota" },
        { e: "💨", x: 750, y: 1290, s: 135, d: T.atmosfera, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.atmosfera, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.atmosfera+0.8, texto: "🌍 calor de origen y radiactivo" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
