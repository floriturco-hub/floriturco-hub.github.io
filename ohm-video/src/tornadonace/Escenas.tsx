import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/tornadonace/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  trescientos: 3.56, // trescientos
  minutos: 6.33, // minutos
  final: 7.42, // final
  supercelulas: 11.27, // supercélulas
  suelo: 14.40, // suelo
  rodillo: 18.25, // rodillo
  caliente: 21.31, // caliente
  pie: 24.36, // pie
  patinadora: 27.78, // patinadora
  yp: 29.75, // ¿Y
  canada: 32.44, // Canadá
  golfo: 34.40, // golfo
  eso: 35.56, // eso
  fin: 37.02, // FIN
};

const FONDO = "#22262A";
const P: Pieza[] = [
  { e: "🌪️", x: 540, y: 1060, s: 300 },
  { e: "⛈️", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.trescientos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Enminutos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.trescientos, T.supercelulas], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "300 km/h", x: 330, y: 1080, s: 127, d: T.trescientos, mov: "crece", txt: true, color: C.white },
        { e: "⏱️", x: 750, y: 1080, s: 170, d: T.minutos },
      ]}
      bucle={{ d: T.final, hasta: T.supercelulas, texto: "por qué tantos en EE. UU.: al final" }}
    />
  );
};

export const E1Unrodillo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.supercelulas, T.caliente], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.supercelulas, "en supercélulas"], [T.suelo, "abajo el viento va más lento"], [T.rodillo, "crea un rodillo de aire acostado"]]}
      piezas={[
        { e: "⛈️", x: 330, y: 1000, s: 150, d: T.supercelulas, mov: "flota" },
        { e: "🌾", x: 750, y: 1000, s: 150, d: T.suelo, mov: "crece" },
        { e: "🌀", x: 540, y: 1290, s: 150, d: T.rodillo, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.rodillo, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Seponedepi: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.caliente, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.caliente, "una corriente caliente sube"], [T.pie, "y lo pone de pie"], [T.patinadora, "como una patinadora"]]}
      piezas={[
        { e: "🔥", x: 330, y: 1000, s: 150, d: T.caliente, mov: "sube" },
        { e: "🌪️", x: 750, y: 1000, s: 150, d: T.pie, mov: "izq" },
        { e: "⛸️", x: 540, y: 1290, s: 150, d: T.patinadora, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.patinadora, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.patinadora, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Choquedeai: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y Estados Unidos?"], [T.canada, "el aire frío de Canadá"], [T.golfo, "y el cálido del golfo de México"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🥶", x: 750, y: 1000, s: 150, d: T.canada, mov: "late" },
        { e: "🌊", x: 540, y: 1290, s: 150, d: T.golfo },
      ]}
      fx={[{ k: "destello", d: T.golfo, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.golfo+0.8, texto: "🌪️ un rodillo de aire puesto de pie" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
