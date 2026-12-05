import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/musgonorte/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  pierdes: 2.40, // pierdes
  marca: 5.89, // marca
  final: 7.31, // final
  logica: 10.54, // lógica
  cara: 12.65, // cara
  sol: 14.76, // sol
  denso: 17.05, // denso
  humedad: 18.40, // humedad
  todos: 22.04, // todos
  reves: 25.09, // revés
  yp: 25.89, // ¿Y
  este: 28.95, // este
  polar: 33.02, // Polar
  eso: 33.82, // eso
  fin: 35.93, // FIN
};

const FONDO = "#1A2A1A";
const P: Pieza[] = [
  { e: "🌲", x: 540, y: 1060, s: 300 },
  { e: "🧭", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.pierdes], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Perdidoene: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.pierdes, T.logica], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🌲", x: 330, y: 1080, s: 170, d: T.pierdes, mov: "late" },
        { e: "🧭", x: 750, y: 1080, s: 170, d: T.marca },
      ]}
      bucle={{ d: T.final, hasta: T.logica, texto: "qué sí funciona: al final" }}
    />
  );
};

export const E1Algodelogi: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.logica, T.denso], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.logica, "tiene algo de lógica"], [T.cara, "la cara norte"], [T.sol, "recibe menos sol"]]}
      piezas={[
        { e: "🤔", x: 330, y: 1000, s: 150, d: T.logica, mov: "flota" },
        { e: "🌳", x: 750, y: 1000, s: 150, d: T.cara, mov: "crece" },
        { e: "☀️", x: 540, y: 1290, s: 150, d: T.sol, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.sol, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Perono: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.denso, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.denso, "en un bosque denso"], [T.humedad, "la humedad importa más"], [T.todos, "crece por todos lados"], [T.reves, "en el sur sería al revés"]]}
      piezas={[
        { e: "🌲", x: 330, y: 1000, s: 135, d: T.denso, mov: "sube" },
        { e: "💧", x: 750, y: 1000, s: 135, d: T.humedad, mov: "izq" },
        { e: "🔄", x: 330, y: 1290, s: 135, d: T.todos, mov: "der" },
        { e: "🔃", x: 750, y: 1290, s: 135, d: T.reves, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.reves, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.reves, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elsolylapo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y qué sí funciona?"], [T.este, "el sol sale por el este"], [T.polar, "de noche, la estrella Polar"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🌅", x: 750, y: 1000, s: 150, d: T.este },
        { e: "⭐", x: 540, y: 1290, s: 150, d: T.polar, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.polar, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.polar+0.8, texto: "🧭 el musgo no es brújula" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
