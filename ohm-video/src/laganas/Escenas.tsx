import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/laganas/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Lagañas: lágrimas, grasa de las glándulas de Meibomio y moco atrapan polvo y células; el parpadeo (~15/min) las barre al lagrimal; dormido, se acumulan y el agua se evapora.
export const T = {
  despiertas: 2.15, // despiertas
  costrita: 3.42, // costrita
  final: 5.60, // final
  producen: 8.51, // producen
  grasa: 10.80, // grasa
  atrapa: 13.53, // atrapa
  polvo: 13.89, // polvo
  parpadeas: 17.53, // parpadeas
  lagrimal: 19.34, // lagrimal
  nariz: 21.53, // nariz
  yp: 22.33, // ¿Y
  quince: 25.34, // quince
  duermes: 27.20, // duermes
  evapora: 31.71, // evapora
  costra: 32.87, // costra
  eso: 34.87, // eso
  fin: 36.22, // FIN
};

const FONDO = "#1E2230";
const P: Pieza[] = [
  { e: "🥱", x: 540, y: 1080, s: 320 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.despiertas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.despiertas, T.producen], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "⏰", x: 300, y: 960, s: 150, d: T.despiertas, mov: "late" },
        { e: "👁️", x: 600, y: 1060, s: 260, d: T.costrita },
        { e: "🟡", x: 700, y: 1110, s: 50, d: T.costrita+0.4 },
      ]}
      fx={[{ k: "destello", d: T.costrita+0.4, x: 700, y: 1110, color: C.yellow, r: 90 }]}
      bucle={{ d: T.final, hasta: T.producen, texto: "por qué de día no se forman: al final" }}
    />
  );
};

export const Mezcla: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.producen, T.parpadeas], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.producen, "lágrimas, grasa y moco"], [T.atrapa, "que atrapa polvo, células muertas y bacterias"]]}
      piezas={[
        { e: "💧", x: 300, y: 1000, s: 130, d: T.producen },
        { e: "🧈", x: 540, y: 1000, s: 130, d: T.grasa },
        { e: "🫧", x: 780, y: 1000, s: 130, d: T.grasa+0.5 },
        { e: "🌫️", x: 300, y: 1260, s: 120, d: T.polvo, mov: "cae" },
        { e: "🦠", x: 540, y: 1260, s: 120, d: T.polvo+0.6, mov: "cae" },
        { e: "🧫", x: 780, y: 1260, s: 120, d: T.polvo+1.2, mov: "cae" },
      ]}
      fx={[{ k: "particulas", d: T.atrapa, x: 540, y: 1100, color: C.cyan }]}
    />
  );
};

export const Dia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.parpadeas, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.parpadeas, "cada parpadeo barre la mezcla"], [T.lagrimal, "hacia el lagrimal"], [T.nariz, "y se va hasta la nariz"]]}
      piezas={[
        { e: "😉", x: 460, y: 1040, s: 260, d: T.parpadeas, mov: "late" },
        { e: "➡️", x: 720, y: 1040, s: 120, d: T.lagrimal, mov: "der" },
        { e: "👃", x: 860, y: 1240, s: 140, d: T.nariz, mov: "sube" },
      ]}
      fx={[{ k: "onda", d: T.parpadeas, x: 460, y: 1040, color: C.yellow }]}
    />
  );
};

export const Noche: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y por qué de día no?"], [T.quince, "parpadeas unas 15 veces por minuto"], [T.duermes, "dormido no parpadeas"], [T.evapora, "el agua se evapora"], [T.costra, "y queda una costra"]]}
      piezas={[
        { e: "15/min", x: 540, y: 1000, s: 110, d: T.quince, h: T.duermes, mov: "late", txt: true, color: C.yellow },
        { e: "😴", x: 540, y: 1020, s: 260, d: T.duermes },
        { e: "♨️", x: 800, y: 900, s: 110, d: T.evapora, mov: "sube" },
        { e: "🟡", x: 640, y: 1090, s: 50, d: T.costra, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.costra, x: 640, y: 1090, color: C.yellow, r: 100 }]}
      tarjeta={{ d: T.costra+0.6, texto: "👁️ seca o pegajosa: son lagañas" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
