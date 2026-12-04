import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/serpientelengua/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Serpientes: la lengua recoge partículas de olor y las lleva al órgano vomeronasal (de Jacobson) en el paladar; la lengua bífida muestrea dos puntos y permite seguir rastros (olfato estereoscópico).
export const T = {
  serpiente: 1.75, // serpiente
  amenazar: 5.13, // amenazar
  final: 6.33, // final
  huele: 9.46, // huele
  atrapa: 11.86, // atrapa
  suelo: 13.74, // suelo
  organo: 16.55, // órgano
  jacobson: 19.05, // Jacobson
  presas: 21.75, // presas
  explorando: 25.24, // explorando
  yp: 26.33, // ¿Y
  punta: 28.29, // punta
  izquierda: 31.93, // izquierda
  estereo: 34.66, // estéreo
  eso: 35.49, // eso
  fin: 37.53, // FIN
};

const FONDO = "#1A2A14";
const P: Pieza[] = [
  { e: "🐍", x: 540, y: 1060, s: 340 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.serpiente], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.serpiente, T.huele], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🐍", x: 540, y: 1060, s: 280, d: T.serpiente, mov: "late" },
        { e: "😠", x: 800, y: 900, s: 110, d: T.amenazar },
        { e: "❌", x: 800, y: 900, s: 150, d: T.amenazar+0.4 },
      ]}
      bucle={{ d: T.final, hasta: T.huele, texto: "por qué la tiene partida en dos: al final" }}
    />
  );
};

export const Olfato: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.huele, T.organo], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.huele, "la serpiente huele con la lengua"], [T.atrapa, "atrapa partículas de olor"], [T.suelo, "del aire y del suelo"]]}
      piezas={[
        { e: "👅", x: 540, y: 1000, s: 200, d: T.huele, mov: "late" },
        { e: "👃", x: 800, y: 880, s: 110, d: T.huele+0.4 },
        { e: "🌫️", x: 340, y: 1250, s: 120, d: T.atrapa, mov: "der" },
        { e: "🪨", x: 740, y: 1250, s: 120, d: T.suelo, mov: "sube" },
      ]}
      fx={[{ k: "particulas", d: T.atrapa, x: 540, y: 1000, color: C.cyan }]}
    />
  );
};

export const Organo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.organo, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.organo, "las lleva a un órgano en el techo de la boca"], [T.jacobson, "el órgano de Jacobson las analiza"], [T.presas, "así encuentra presas, pareja y peligros"]]}
      piezas={[
        { e: "🐍", x: 540, y: 1000, s: 200, d: T.organo },
        { e: "🔍", x: 780, y: 900, s: 120, d: T.jacobson, mov: "late" },
        { e: "🐭", x: 300, y: 1260, s: 110, d: T.presas },
        { e: "💕", x: 540, y: 1260, s: 110, d: T.presas+0.5 },
        { e: "🦅", x: 780, y: 1260, s: 110, d: T.presas+1 },
      ]}
      fx={[{ k: "destello", d: T.jacobson, x: 780, y: 900, color: C.purpleLight }]}
    />
  );
};

export const Estereo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y por qué partida en dos?"], [T.punta, "cada punta toma una muestra de un lado"], [T.izquierda, "más olor a la izquierda: la presa fue por ahí"]]}
      piezas={[
        { e: "👅", x: 540, y: 1000, s: 200, d: T.punta },
        { e: "⬅️", x: 300, y: 1000, s: 120, d: T.izquierda, mov: "izq" },
        { e: "🐭", x: 200, y: 1240, s: 100, d: T.izquierda+0.6 },
      ]}
      fx={[{ k: "onda", d: T.izquierda, x: 300, y: 1000, color: C.orange }]}
      tarjeta={{ d: T.estereo, texto: "🎧 es como oler en estéreo" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
