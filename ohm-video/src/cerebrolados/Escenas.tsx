import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cerebrolados/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  logicos: 2.91, // lógicos
  creativos: 4.80, // creativos
  final: 6.58, // final
  funciones: 10.04, // funciones
  lenguaje: 13.05, // lenguaje
  espacio: 15.86, // espacio
  epilepsia: 18.84, // epilepsia
  salto: 24.14, // salto
  compleja: 25.45, // compleja
  dos: 26.55, // dos
  yp: 27.20, // ¿Y
  trece: 28.58, // trece
  mil: 30.04, // mil
  nadie: 31.05, // nadie
  eso: 33.05, // eso
  fin: 35.56, // FIN
};

const FONDO = "#221A2A";
const P: Pieza[] = [
  { e: "🧠", x: 540, y: 1060, s: 300 },
  { e: "🎨", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.logicos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Logicosycr: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.logicos, T.funciones], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🧮", x: 330, y: 1080, s: 170, d: T.logicos, mov: "late" },
        { e: "🎨", x: 750, y: 1080, s: 170, d: T.creativos },
      ]}
      bucle={{ d: T.final, hasta: T.funciones, texto: "qué dijo un estudio de 1000 cerebros: al final" }}
    />
  );
};

export const E1Sihayfunci: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.funciones, T.salto], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.funciones, "algunas funciones sí"], [T.lenguaje, "el lenguaje, a la izquierda"], [T.espacio, "el espacio, a la derecha"], [T.epilepsia, "pacientes de epilepsia"]]}
      piezas={[
        { e: "🧠", x: 330, y: 1000, s: 135, d: T.funciones, mov: "flota" },
        { e: "🗣️", x: 750, y: 1000, s: 135, d: T.lenguaje, mov: "crece" },
        { e: "🗺️", x: 330, y: 1290, s: 135, d: T.espacio, mov: "cae" },
        { e: "✂️", x: 750, y: 1290, s: 135, d: T.epilepsia, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.epilepsia, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Ungransalt: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.salto, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.salto, "hay un gran salto"], [T.compleja, "una tarea compleja"], [T.dos, "usa los dos"]]}
      piezas={[
        { e: "🦘", x: 330, y: 1000, s: 150, d: T.salto, mov: "izq" },
        { e: "🧩", x: 750, y: 1000, s: 150, d: T.compleja, mov: "der" },
        { e: "2", x: 540, y: 1290, s: 112, d: T.dos, mov: "crece", txt: true, color: C.cyan },
      ]}
      fx={[{ k: "destello", d: T.dos, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.dos, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Milcerebro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el estudio?"], [T.trece, "en 2013"], [T.mil, "más de mil cerebros"], [T.nadie, "nadie usaba más un lado"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🗓️", x: 750, y: 1000, s: 135, d: T.trece },
        { e: "1000+", x: 330, y: 1290, s: 101, d: T.mil, mov: "crece", txt: true, color: C.white },
        { e: "🚫", x: 750, y: 1290, s: 135, d: T.nadie, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.nadie, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.nadie+0.8, texto: "🧠 usas los dos" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
