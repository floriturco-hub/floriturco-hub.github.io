import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/ballenacorazon/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  ballena: 4.22, // ballena
  enorme: 6.18, // enorme
  final: 7.42, // final
  catorce: 10.33, // catorce
  canada: 12.58, // Canadá
  ochenta: 16.07, // ochenta
  metro: 18.76, // metro
  sumergirse: 20.00, // sumergirse
  dos: 21.31, // dos
  kilometros: 24.29, // kilómetros
  yp: 25.31, // ¿Y
  aorta: 27.53, // aorta
  plato: 28.73, // plato
  nino: 29.89, // niño
  eso: 31.60, // eso
  fin: 34.18, // FIN
};

const FONDO = "#101C2E";
const P: Pieza[] = [
  { e: "🐋", x: 540, y: 1060, s: 300 },
  { e: "❤️", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.ballena], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Elmasgrand: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.ballena, T.catorce], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🐋", x: 330, y: 1080, s: 170, d: T.ballena, mov: "late" },
        { e: "❤️", x: 750, y: 1080, s: 170, d: T.enorme },
      ]}
      bucle={{ d: T.final, hasta: T.catorce, texto: "si cabrías en sus arterias: al final" }}
    />
  );
};

export const E1180kilos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.catorce, T.sumergirse], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.catorce, "en 2014"], [T.canada, "una ballena en Canadá"], [T.ochenta, "pesaba 180 kilos"], [T.metro, "metro y medio"]]}
      piezas={[
        { e: "🗓️", x: 330, y: 1000, s: 135, d: T.catorce, mov: "flota" },
        { e: "🇨🇦", x: 750, y: 1000, s: 135, d: T.canada, mov: "crece" },
        { e: "180 kg", x: 330, y: 1290, s: 101, d: T.ochenta, mov: "crece", txt: true, color: C.yellow },
        { e: "📏", x: 750, y: 1290, s: 135, d: T.metro, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.metro, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Doslatidos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.sumergirse, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.sumergirse, "al sumergirse"], [T.dos, "late dos veces por minuto"], [T.kilometros, "se oye a kilómetros"]]}
      piezas={[
        { e: "🌊", x: 330, y: 1000, s: 150, d: T.sumergirse, mov: "izq" },
        { e: "2/min", x: 750, y: 1000, s: 112, d: T.dos, mov: "crece", txt: true, color: C.cyan },
        { e: "🔊", x: 540, y: 1290, s: 150, d: T.kilometros, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.kilometros, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.kilometros, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Unmito: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y las arterias?"], [T.aorta, "la aorta"], [T.plato, "ancha como un plato"], [T.nino, "un niño no cabría"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "❤️", x: 750, y: 1000, s: 135, d: T.aorta },
        { e: "🍽️", x: 330, y: 1290, s: 135, d: T.plato, mov: "flota" },
        { e: "🚫", x: 750, y: 1290, s: 135, d: T.nino, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.nino, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.nino+0.8, texto: "❤️ el corazón más grande" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
