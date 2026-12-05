import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cucarachacabeza/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  caminando: 4.00, // caminando
  semana: 5.89, // semana
  final: 7.49, // final
  respira: 11.86, // respira
  agujeros: 15.05, // agujeros
  espiraculos: 17.31, // espiráculos
  presion: 19.93, // presión
  sella: 21.34, // sella
  ganglios: 25.89, // ganglios
  patas: 27.78, // patas
  yp: 29.96, // ¿Y
  beber: 32.18, // beber
  sed: 33.85, // sed
  eso: 35.85, // eso
  fin: 38.11, // FIN
};

const FONDO = "#2A1E14";
const P: Pieza[] = [
  { e: "🪳", x: 540, y: 1060, s: 300 },
  { e: "🧠", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.caminando], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Unasemana: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.caminando, T.respira], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🪳", x: 330, y: 1080, s: 170, d: T.caminando, mov: "late" },
        { e: "🗓️", x: 750, y: 1080, s: 170, d: T.semana },
      ]}
      bucle={{ d: T.final, hasta: T.respira, texto: "de qué muere: al final" }}
    />
  );
};

export const E1Respirapor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.respira, T.presion], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.respira, "no respira por la boca"], [T.agujeros, "por pequeños agujeros"], [T.espiraculos, "llamados espiráculos"]]}
      piezas={[
        { e: "💨", x: 330, y: 1000, s: 150, d: T.respira, mov: "flota" },
        { e: "🕳️", x: 750, y: 1000, s: 150, d: T.agujeros, mov: "crece" },
        { e: "🫁", x: 540, y: 1290, s: 150, d: T.espiraculos, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.espiraculos, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Nosedesang: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.presion, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.presion, "su sangre no va a presión"], [T.sella, "el cuello se sella"], [T.ganglios, "ganglios por el cuerpo"], [T.patas, "controlan las patas"]]}
      piezas={[
        { e: "🩸", x: 330, y: 1000, s: 135, d: T.presion, mov: "sube" },
        { e: "🔒", x: 750, y: 1000, s: 135, d: T.sella, mov: "izq" },
        { e: "⚡", x: 330, y: 1290, s: 135, d: T.ganglios, mov: "der" },
        { e: "🦵", x: 750, y: 1290, s: 135, d: T.patas, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.patas, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.patas, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Desed: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y de qué muere?"], [T.beber, "no puede beber"], [T.sed, "muere de sed"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "💧", x: 750, y: 1000, s: 150, d: T.beber },
        { e: "🏜️", x: 540, y: 1290, s: 150, d: T.sed, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.sed, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.sed+0.8, texto: "🪳 el cerebro no es imprescindible" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
