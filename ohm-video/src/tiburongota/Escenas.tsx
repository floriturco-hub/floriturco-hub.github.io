import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/tiburongota/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  detecta: 3.02, // detecta
  kilometros: 4.44, // kilómetros
  final: 6.40, // final
  olfato: 9.82, // olfato
  olores: 12.73, // olores
  millon: 15.93, // millón
  piscina: 17.75, // piscina
  teletransporta: 19.86, // teletransporta
  corrientes: 21.60, // corrientes
  diluye: 24.84, // diluye
  desaparece: 26.84, // desaparece
  yp: 27.86, // ¿Y
  cientos: 30.62, // cientos
  segundos: 34.47, // segundos
  eso: 35.42, // eso
  fin: 38.40, // FIN
};

const FONDO = "#14202E";
const P: Pieza[] = [
  { e: "🦈", x: 540, y: 1060, s: 300 },
  { e: "🩸", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.detecta], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Unasolagot: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.detecta, T.olfato], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🦈", x: 330, y: 1080, s: 170, d: T.detecta, mov: "late" },
        { e: "📏", x: 750, y: 1080, s: 170, d: T.kilometros },
      ]}
      bucle={{ d: T.final, hasta: T.olfato, texto: "cuánto de cierto hay: al final" }}
    />
  );
};

export const E1Olfatofino: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.olfato, T.teletransporta], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.olfato, "tienen un olfato muy fino"], [T.olores, "su cerebro procesa olores"], [T.millon, "una parte por millón"], [T.piscina, "una gota en una piscina"]]}
      piezas={[
        { e: "👃", x: 330, y: 1000, s: 135, d: T.olfato, mov: "flota" },
        { e: "🧠", x: 750, y: 1000, s: 135, d: T.olores, mov: "crece" },
        { e: "1 ppm", x: 330, y: 1290, s: 101, d: T.millon, mov: "crece", txt: true, color: C.yellow },
        { e: "🏊", x: 750, y: 1290, s: 135, d: T.piscina, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.piscina, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Elolorviaj: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.teletransporta, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.teletransporta, "el olor no se teletransporta"], [T.corrientes, "viaja con las corrientes"], [T.diluye, "se diluye"], [T.desaparece, "y desaparece"]]}
      piezas={[
        { e: "🚫", x: 330, y: 1000, s: 135, d: T.teletransporta, mov: "izq" },
        { e: "🌊", x: 750, y: 1000, s: 135, d: T.corrientes, mov: "der" },
        { e: "💧", x: 330, y: 1290, s: 135, d: T.diluye, mov: "gira" },
        { e: "💨", x: 750, y: 1290, s: 135, d: T.desaparece, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.desaparece, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.desaparece, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Cientosdem: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y cuánto de cierto?"], [T.cientos, "a unos cientos de metros"], [T.segundos, "no a kilómetros en segundos"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "100s m", x: 750, y: 1000, s: 112, d: T.cientos, mov: "crece", txt: true, color: C.white },
        { e: "⏱️", x: 540, y: 1290, s: 150, d: T.segundos, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.segundos, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.segundos+0.8, texto: "🦈 buen olfato, no superpoder" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
