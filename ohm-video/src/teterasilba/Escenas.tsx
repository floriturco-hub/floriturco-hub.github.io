import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/teterasilba/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// El silbato de la tetera tiene dos placas con orificios; el chorro de vapor del primero se vuelve inestable al cruzar la cavidad y forma vórtices al salir por el segundo, que generan el sonido. Explicado por Henrywood y Agarwal (Universidad de Cambridge, 2013); el modelo ayuda a entender y reducir ruidos en tuberías y escapes.
export const T = {
  cuando: 1.60, // Cuando
  hierve: 2.18, // hierve
  empieza: 3.16, // empieza
  pitar: 3.64, // pitar
  final: 4.95, // final
  estudiar: 6.25, // estudiar
  silbato: 7.78, // silbato
  tapas: 8.73, // tapas
  agujero: 9.38, // agujero
  hervir: 10.81, // hervir
  vapor: 11.42, // vapor
  presion: 12.26, // presión
  chorro: 14.11, // chorro
  cruzar: 14.91, // cruzar
  segundo: 17.16, // segundo
  enrosca: 18.87, // enrosca
  remolinos: 19.86, // remolinos
  vibrar: 21.89, // vibrar
  cientos: 22.62, // cientos
  cuanto: 25.67, // Cuanto
  agudo: 27.34, // agudo
  yp: 28.44, // ¿Y
  n2013: 29.96, // 2013
  cientificos: 31.02, // científicos
  cambridge: 31.56, // Cambridge
  reducir: 33.96, // reducir
  tuberias: 34.87, // tuberías
  eso: 36.55, // eso
  fin: 37.67, // FIN
};

const FONDO = "#1A2430";
const P: Pieza[] = [
  { e: "🫖", x: 540, y: 1060, s: 300 },
  { e: "🎵", x: 800, y: 880, s: 120, mov: "flota" },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.cuando], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cuando, T.silbato], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🫖", x: 540, y: 1080, s: 220, d: T.cuando },
        { e: "♨️", x: 540, y: 860, s: 120, d: T.hierve, mov: "sube" },
        { e: "🎵", x: 780, y: 900, s: 110, d: T.pitar, mov: "flota" },
      ]}
      bucle={{ d: T.final, hasta: T.silbato, texto: "para qué sirvió estudiar ese silbido: al final" }}
    />
  );
};

export const Silbato: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.silbato, T.cruzar], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.silbato, "el silbato tiene dos tapas"], [T.agujero, "con un agujero cada una"], [T.vapor, "el vapor sale a presión"], [T.chorro, "y forma un chorro"]]}
      piezas={[
        { e: "⭕", x: 400, y: 1060, s: 140, d: T.tapas },
        { e: "⭕", x: 680, y: 1060, s: 140, d: T.tapas+0.3 },
        { e: "💨", x: 400, y: 1280, s: 120, d: T.vapor, mov: "der" },
        { e: "➡️", x: 680, y: 1280, s: 110, d: T.chorro, mov: "der" },
      ]}
    />
  );
};

export const Remolinos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cruzar, T.cuanto], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cruzar, "al cruzar entre las tapas"], [T.segundo, "y salir por el segundo agujero"], [T.enrosca, "el chorro se enrosca en remolinos"], [T.vibrar, "que hacen vibrar el aire"], [T.cientos, "cientos de veces por segundo"]]}
      piezas={[
        { e: "💨", x: 340, y: 1060, s: 130, d: T.cruzar, mov: "der" },
        { e: "🌀", x: 640, y: 1060, s: 160, d: T.enrosca, mov: "gira" },
        { e: "🌀", x: 820, y: 1000, s: 100, d: T.remolinos, mov: "gira" },
        { e: "🔊", x: 540, y: 1320, s: 130, d: T.vibrar, mov: "late" },
      ]}
      fx={[{ k: "onda", d: T.vibrar, x: 640, y: 1060, color: C.orange }]}
    />
  );
};

export const Agudo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cuanto, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cuanto, "cuanto más fuerte hierve"], [T.agudo, "más agudo suena"]]}
      piezas={[
        { e: "🔥", x: 340, y: 1080, s: 150, d: T.cuanto, mov: "late" },
        { e: "🎶", x: 740, y: 1080, s: 160, d: T.agudo, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.agudo, x: 740, y: 1080, color: C.yellow }]}
    />
  );
};

export const Cambridge: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y para qué sirvió?"], [T.n2013, "en 2013, científicos de Cambridge"], [T.cambridge, "lo explicaron"], [T.reducir, "la idea ayuda a reducir ruidos"], [T.tuberias, "en tuberías y motores"]]}
      piezas={[
        { e: "2013", x: 540, y: 900, s: 110, d: T.n2013, mov: "crece", txt: true, color: C.yellow },
        { e: "🎓", x: 540, y: 1100, s: 150, d: T.cambridge },
        { e: "🔧", x: 340, y: 1320, s: 120, d: T.tuberias },
        { e: "🚗", x: 740, y: 1320, s: 120, d: T.tuberias+0.4 },
      ]}
      fx={[{ k: "destello", d: T.reducir, x: 540, y: 1100, color: C.cyan }]}
      tarjeta={{ d: T.tuberias+1.2, texto: "🫖 un silbido que ayuda a la ingeniería" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
