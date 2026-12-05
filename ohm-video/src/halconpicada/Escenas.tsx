import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/halconpicada/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  guepardo: 2.25, // guepardo
  cien: 3.64, // cien
  final: 5.42, // final
  peregrino: 9.60, // peregrino
  alas: 13.02, // alas
  bala: 14.26, // bala
  ochenta: 15.86, // ochenta
  membrana: 17.82, // membrana
  piloto: 23.05, // piloto
  garras: 25.38, // garras
  yp: 26.57, // ¿Y
  conos: 28.87, // conos
  reaccion: 32.22, // reacción
  eso: 33.20, // eso
  fin: 35.49, // FIN
};

const FONDO = "#1A2230";
const P: Pieza[] = [
  { e: "🦅", x: 540, y: 1060, s: 300 },
  { e: "💨", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.guepardo], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Noeselguep: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.guepardo, T.peregrino], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🐆", x: 330, y: 1080, s: 170, d: T.guepardo, mov: "late" },
        { e: "100 km/h", x: 750, y: 1080, s: 127, d: T.cien, mov: "crece", txt: true, color: C.white },
      ]}
      bucle={{ d: T.final, hasta: T.peregrino, texto: "cómo respira tan rápido: al final" }}
    />
  );
};

export const E1Enpicada: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.peregrino, T.membrana], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.peregrino, "el halcón peregrino"], [T.alas, "pliega las alas"], [T.bala, "cae como una bala"], [T.ochenta, "trescientos ochenta"]]}
      piezas={[
        { e: "🦅", x: 330, y: 1000, s: 135, d: T.peregrino, mov: "flota" },
        { e: "🪽", x: 750, y: 1000, s: 135, d: T.alas, mov: "crece" },
        { e: "💨", x: 330, y: 1290, s: 135, d: T.bala, mov: "cae" },
        { e: "380 km/h", x: 750, y: 1290, s: 101, d: T.ochenta, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.ochenta, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Preparado: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.membrana, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.membrana, "una tercera membrana"], [T.piloto, "dejarían inconsciente a un piloto"], [T.garras, "con las garras cerradas"]]}
      piezas={[
        { e: "👁️", x: 330, y: 1000, s: 150, d: T.membrana, mov: "izq" },
        { e: "🧑‍✈️", x: 750, y: 1000, s: 150, d: T.piloto, mov: "der" },
        { e: "🦶", x: 540, y: 1290, s: 150, d: T.garras, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.garras, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.garras, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Conos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la respiración?"], [T.conos, "unos conos de hueso"], [T.reaccion, "los motores a reacción"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🔺", x: 750, y: 1000, s: 150, d: T.conos },
        { e: "✈️", x: 540, y: 1290, s: 150, d: T.reaccion, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.reaccion, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.reaccion+0.8, texto: "🦅 una bala con plumas" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
