import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/polillaluz/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  lampara: 3.16, // lámpara
  vueltas: 4.95, // vueltas
  final: 6.62, // final
  luna: 11.86, // Luna
  bombillas: 13.13, // bombillas
  veinticuatro: 14.69, // veinticuatro
  dimensiones: 16.58, // dimensiones
  espalda: 18.84, // espalda
  cielo: 21.67, // cielo
  torcidas: 26.25, // torcidas
  circulos: 27.13, // círculos
  yp: 28.02, // ¿Y
  debajo: 30.07, // debajo
  suelo: 32.80, // suelo
  eso: 33.64, // eso
  fin: 35.64, // FIN
};

const FONDO = "#1A1824";
const P: Pieza[] = [
  { e: "🦋", x: 540, y: 1060, s: 300 },
  { e: "💡", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.lampara], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Dandovuelt: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.lampara, T.luna], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "💡", x: 330, y: 1080, s: 170, d: T.lampara, mov: "late" },
        { e: "🔄", x: 750, y: 1080, s: 170, d: T.vueltas },
      ]}
      bucle={{ d: T.final, hasta: T.luna, texto: "qué vieron con cámaras rápidas: al final" }}
    />
  );
};

export const E1Lateoriavi: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.luna, T.espalda], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.luna, "se orientaban con la Luna"], [T.bombillas, "confundían las bombillas"], [T.veinticuatro, "en dos mil veinticuatro"], [T.dimensiones, "en tres dimensiones"]]}
      piezas={[
        { e: "🌙", x: 330, y: 1000, s: 135, d: T.luna, mov: "flota" },
        { e: "💡", x: 750, y: 1000, s: 135, d: T.bombillas, mov: "crece" },
        { e: "2024", x: 330, y: 1290, s: 101, d: T.veinticuatro, mov: "crece", txt: true, color: C.yellow },
        { e: "🎥", x: 750, y: 1290, s: 135, d: T.dimensiones, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.dimensiones, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Laespaldaa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.espalda, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.espalda, "inclinan la espalda"], [T.cielo, "el cielo está arriba"], [T.torcidas, "vuelan torcidas"], [T.circulos, "en círculos"]]}
      piezas={[
        { e: "🦋", x: 330, y: 1000, s: 135, d: T.espalda, mov: "izq" },
        { e: "☁️", x: 750, y: 1000, s: 135, d: T.cielo, mov: "der" },
        { e: "🌀", x: 330, y: 1290, s: 135, d: T.torcidas, mov: "gira" },
        { e: "⭕", x: 750, y: 1290, s: 135, d: T.circulos, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.circulos, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.circulos, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Bocaabajo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y lo que descubrieron?"], [T.debajo, "si la luz está debajo"], [T.suelo, "se estrellan contra el suelo"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "⬇️", x: 750, y: 1000, s: 150, d: T.debajo, mov: "flota" },
        { e: "💥", x: 540, y: 1290, s: 150, d: T.suelo, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.suelo, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.suelo+0.8, texto: "🦋 el cielo equivocado" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
