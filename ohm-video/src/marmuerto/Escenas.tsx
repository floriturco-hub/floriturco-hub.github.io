import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/marmuerto/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  tumbas: 1.96, // tumbas
  colchoneta: 4.36, // colchoneta
  final: 5.53, // final
  israel: 9.67, // Israel
  cuatrocientos: 11.53, // cuatrocientos
  salida: 15.53, // salida
  evapora: 16.51, // evapora
  treinta: 19.27, // treinta
  diez: 21.20, // diez
  densa: 23.89, // densa
  arriba: 25.64, // arriba
  yp: 26.35, // ¿Y
  regar: 29.75, // regar
  llega: 31.05, // llega
  eso: 31.71, // eso
  fin: 33.45, // FIN
};

const FONDO = "#2A2618";
const P: Pieza[] = [
  { e: "🌊", x: 540, y: 1060, s: 300 },
  { e: "🧂", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.tumbas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Comocolcho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.tumbas, T.israel], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🛌", x: 330, y: 1080, s: 170, d: T.tumbas, mov: "late" },
        { e: "🛟", x: 750, y: 1080, s: 170, d: T.colchoneta },
      ]}
      bucle={{ d: T.final, hasta: T.israel, texto: "por qué baja cada año: al final" }}
    />
  );
};

export const E1Notienesal: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.israel, T.treinta], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.israel, "entre Israel y Jordania"], [T.cuatrocientos, "a 400 metros bajo el mar"], [T.salida, "no tiene salida"], [T.evapora, "solo se evapora"]]}
      piezas={[
        { e: "🗺️", x: 330, y: 1000, s: 135, d: T.israel, mov: "flota" },
        { e: "−400 m", x: 750, y: 1000, s: 101, d: T.cuatrocientos, mov: "crece", txt: true, color: C.yellow },
        { e: "🚫", x: 330, y: 1290, s: 135, d: T.salida, mov: "cae" },
        { e: "☀️", x: 750, y: 1290, s: 135, d: T.evapora, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.evapora, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E234desal: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.treinta, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.treinta, "casi un 34 % de sal"], [T.diez, "diez veces el océano"], [T.densa, "más densa que tu cuerpo"], [T.arriba, "te empuja hacia arriba"]]}
      piezas={[
        { e: "34 %", x: 330, y: 1000, s: 101, d: T.treinta, mov: "crece", txt: true, color: C.cyan },
        { e: "×10", x: 750, y: 1000, s: 101, d: T.diez, mov: "crece", txt: true, color: C.cyan },
        { e: "⚖️", x: 330, y: 1290, s: 135, d: T.densa, mov: "gira" },
        { e: "⬆️", x: 750, y: 1290, s: 135, d: T.arriba, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.arriba, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.arriba, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Seestaseca: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y por qué baja?"], [T.regar, "el agua se usa para beber y regar"], [T.llega, "y casi no le llega"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🚿", x: 750, y: 1000, s: 150, d: T.regar, mov: "flota" },
        { e: "🚫", x: 540, y: 1290, s: 150, d: T.llega, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.llega, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.llega+0.8, texto: "🌊 más de 1 metro al año" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
