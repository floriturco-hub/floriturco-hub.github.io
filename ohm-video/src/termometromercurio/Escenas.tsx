import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/termometromercurio/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  hilo: 2.62, // hilo
  vidrio: 4.36, // vidrio
  final: 6.62, // final
  metal: 9.96, // metal
  expande: 12.04, // expande
  bulbo: 15.35, // bulbo
  delgado: 16.87, // delgado
  decima: 22.33, // décima
  fahrenheit: 23.78, // Fahrenheit
  catorce: 25.96, // catorce
  toxicos: 30.40, // tóxicos
  yp: 31.27, // ¿Y
  estrechamiento: 32.76, // estrechamiento
  solo: 35.85, // solo
  eso: 36.58, // eso
  fin: 38.11, // FIN
};

const FONDO = "#22262A";
const P: Pieza[] = [
  { e: "🌡️", x: 540, y: 1060, s: 300 },
  { e: "💧", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.hilo], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Unhiloplat: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.hilo, T.metal], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🪡", x: 330, y: 1080, s: 170, d: T.hilo, mov: "late" },
        { e: "🧪", x: 750, y: 1080, s: 170, d: T.vidrio },
      ]}
      bucle={{ d: T.final, hasta: T.metal, texto: "por qué había que sacudirlo: al final" }}
    />
  );
};

export const E1Metalliqui: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.metal, T.decima], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.metal, "un metal líquido"], [T.expande, "se expande"], [T.bulbo, "en el bulbo"], [T.delgado, "tan delgado"]]}
      piezas={[
        { e: "💧", x: 330, y: 1000, s: 135, d: T.metal, mov: "flota" },
        { e: "↔️", x: 750, y: 1000, s: 135, d: T.expande, mov: "crece" },
        { e: "🌡️", x: 330, y: 1290, s: 135, d: T.bulbo, mov: "cae" },
        { e: "📏", x: 750, y: 1290, s: 135, d: T.delgado, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.delgado, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Ladecima: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.decima, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.decima, "una décima de grado"], [T.fahrenheit, "Gabriel Fahrenheit"], [T.catorce, "en 1714"], [T.toxicos, "vapores tóxicos"]]}
      piezas={[
        { e: "0,1 °C", x: 330, y: 1000, s: 101, d: T.decima, mov: "crece", txt: true, color: C.cyan },
        { e: "👨‍🔬", x: 750, y: 1000, s: 135, d: T.fahrenheit, mov: "der" },
        { e: "📅", x: 330, y: 1290, s: 135, d: T.catorce, mov: "gira" },
        { e: "☠️", x: 750, y: 1290, s: 135, d: T.toxicos, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.toxicos, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.toxicos, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Eltruco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y sacudirlo?"], [T.estrechamiento, "un estrechamiento"], [T.solo, "no bajaba solo"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "⏳", x: 750, y: 1000, s: 150, d: T.estrechamiento, mov: "flota" },
        { e: "⬇️", x: 540, y: 1290, s: 150, d: T.solo, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.solo, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.solo+0.8, texto: "🌡️ la fiebre plateada" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
