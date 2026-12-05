import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/martefobos/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  papas: 5.09, // papas
  deimos: 7.05, // Deimos
  final: 8.00, // final
  seis: 12.73, // seis
  vueltas: 15.49, // vueltas
  gravedad: 16.76, // gravedad
  frena: 21.38, // frena
  siglo: 23.05, // siglo
  grietas: 27.45, // grietas
  aleja: 31.56, // aleja
  yp: 32.80, // ¿Y
  cincuenta: 34.26, // cincuenta
  rompera: 36.36, // romperá
  anillo: 37.67, // anillo
  eso: 39.53, // eso
  fin: 41.53, // FIN
};

const FONDO = "#2A1814";
const P: Pieza[] = [
  { e: "🔴", x: 540, y: 1060, s: 300 },
  { e: "🌑", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.papas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Doslunas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.papas, T.seis], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🥔", x: 330, y: 1080, s: 170, d: T.papas, mov: "late" },
        { e: "🌑", x: 750, y: 1080, s: 170, d: T.deimos },
      ]}
      bucle={{ d: T.final, hasta: T.seis, texto: "qué le pasará a Fobos: al final" }}
    />
  );
};

export const E1Demasiadoc: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.seis, T.frena], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.seis, "a seis mil kilómetros"], [T.vueltas, "tres vueltas al día"], [T.gravedad, "la gravedad tira"]]}
      piezas={[
        { e: "6.000 km", x: 330, y: 1000, s: 112, d: T.seis, mov: "crece", txt: true, color: C.yellow },
        { e: "🔄", x: 750, y: 1000, s: 150, d: T.vueltas, mov: "crece" },
        { e: "🧲", x: 540, y: 1290, s: 150, d: T.gravedad, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.gravedad, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Cadavezmas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.frena, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.frena, "lo frena poco a poco"], [T.siglo, "cada siglo, dos metros"], [T.grietas, "largas grietas"], [T.aleja, "nuestra Luna se aleja"]]}
      piezas={[
        { e: "🛑", x: 330, y: 1000, s: 135, d: T.frena, mov: "sube" },
        { e: "2 m", x: 750, y: 1000, s: 101, d: T.siglo, mov: "crece", txt: true, color: C.cyan },
        { e: "〰️", x: 330, y: 1290, s: 135, d: T.grietas, mov: "der" },
        { e: "🌙", x: 750, y: 1290, s: 135, d: T.aleja, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.aleja, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.aleja, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Unanillo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y su final?"], [T.cincuenta, "de años"], [T.rompera, "se romperá"], [T.anillo, "formará un anillo"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "50 millones", x: 750, y: 1000, s: 101, d: T.cincuenta, mov: "crece", txt: true, color: C.white },
        { e: "💥", x: 330, y: 1290, s: 135, d: T.rompera, mov: "flota" },
        { e: "💍", x: 750, y: 1290, s: 135, d: T.anillo, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.anillo, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.anillo+0.8, texto: "🔴 Marte tendrá anillos" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
