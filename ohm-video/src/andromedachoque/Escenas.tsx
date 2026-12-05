import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/andromedachoque/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  vecina: 2.87, // vecina
  cuatrocientos: 4.80, // cuatrocientos
  final: 7.56, // final
  andromeda: 10.76, // Andrómeda
  medio: 14.26, // medio
  simple: 16.00, // simple
  quinientos: 20.22, // quinientos
  eliptica: 25.09, // elíptica
  cincuenta: 28.25, // cincuenta
  yp: 29.77, // ¿Y
  espacio: 33.02, // espacio
  enjambres: 35.56, // enjambres
  eso: 37.24, // eso
  fin: 39.27, // FIN
};

const FONDO = "#14102A";
const P: Pieza[] = [
  { e: "🌌", x: 540, y: 1060, s: 300 },
  { e: "💥", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.vecina], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Unavecina: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.vecina, T.andromeda], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🌌", x: 330, y: 1080, s: 170, d: T.vecina, mov: "late" },
        { e: "400.000 km/h", x: 750, y: 1080, s: 127, d: T.cuatrocientos, mov: "crece", txt: true, color: C.white },
      ]}
      bucle={{ d: T.final, hasta: T.andromeda, texto: "qué pasará con las estrellas: al final" }}
    />
  );
};

export const E1Andromeda: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.andromeda, T.quinientos], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.andromeda, "es Andrómeda"], [T.medio, "de años luz"], [T.simple, "a simple vista"]]}
      piezas={[
        { e: "🌀", x: 330, y: 1000, s: 150, d: T.andromeda, mov: "flota" },
        { e: "2,5 millones", x: 750, y: 1000, s: 112, d: T.medio, mov: "crece", txt: true, color: C.yellow },
        { e: "👁️", x: 540, y: 1290, s: 150, d: T.simple, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.simple, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Elchoque: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.quinientos, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.quinientos, "de años"], [T.eliptica, "una galaxia elíptica"], [T.cincuenta, "un cincuenta por ciento"]]}
      piezas={[
        { e: "4.500 millones", x: 330, y: 1000, s: 112, d: T.quinientos, mov: "crece", txt: true, color: C.cyan },
        { e: "🥚", x: 750, y: 1000, s: 150, d: T.eliptica, mov: "izq" },
        { e: "50 %", x: 540, y: 1290, s: 112, d: T.cincuenta, mov: "crece", txt: true, color: C.cyan },
      ]}
      fx={[{ k: "destello", d: T.cincuenta, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.cincuenta, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Pasandelar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y las estrellas?"], [T.espacio, "tanto espacio"], [T.enjambres, "como dos enjambres"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🌌", x: 750, y: 1000, s: 150, d: T.espacio, mov: "late" },
        { e: "🐝", x: 540, y: 1290, s: 150, d: T.enjambres },
      ]}
      fx={[{ k: "destello", d: T.enjambres, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.enjambres+0.8, texto: "🌌 un choque sin golpes" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
