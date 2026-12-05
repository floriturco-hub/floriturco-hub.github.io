import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/spamnombre/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  correo: 1.82, // correo
  lata: 3.53, // lata
  final: 4.84, // final
  marca: 7.56, // marca
  treinta: 10.40, // treinta
  monty: 13.82, // Monty
  restaurante: 15.74, // restaurante
  vikingos: 18.84, // vikingos
  cantaban: 19.38, // cantaban
  chats: 24.58, // chats
  repetidos: 28.36, // repetidos
  yp: 30.55, // ¿Y
  ocho: 32.66, // ocho
  vendedor: 33.20, // vendedor
  cuatrocientas: 34.80, // cuatrocientas
  eso: 36.47, // eso
  fin: 37.82, // FIN
};

const FONDO = "#2A1E1E";
const P: Pieza[] = [
  { e: "📧", x: 540, y: 1060, s: 300 },
  { e: "🥫", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.correo], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Unalata: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.correo, T.marca], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "📧", x: 330, y: 1080, s: 170, d: T.correo, mov: "late" },
        { e: "🥫", x: 750, y: 1080, s: 170, d: T.lata },
      ]}
      bucle={{ d: T.final, hasta: T.marca, texto: "quién mandó el primero: al final" }}
    />
  );
};

export const E1Montypytho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.marca, T.vikingos], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.marca, "una marca de carne"], [T.treinta, "desde 1937"], [T.monty, "Monty Python"], [T.restaurante, "en un restaurante"]]}
      piezas={[
        { e: "🥫", x: 330, y: 1000, s: 135, d: T.marca, mov: "flota" },
        { e: "📅", x: 750, y: 1000, s: 135, d: T.treinta, mov: "crece" },
        { e: "🎭", x: 330, y: 1290, s: 135, d: T.monty, mov: "cae" },
        { e: "🍽️", x: 750, y: 1290, s: 135, d: T.restaurante, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.restaurante, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Losvikingo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.vikingos, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.vikingos, "unos vikingos"], [T.cantaban, "cantaban spam"], [T.chats, "los primeros chats"], [T.repetidos, "mensajes repetidos"]]}
      piezas={[
        { e: "🪖", x: 330, y: 1000, s: 135, d: T.vikingos, mov: "izq" },
        { e: "🎶", x: 750, y: 1000, s: 135, d: T.cantaban, mov: "der" },
        { e: "💬", x: 330, y: 1290, s: 135, d: T.chats, mov: "gira" },
        { e: "🔁", x: 750, y: 1290, s: 135, d: T.repetidos, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.repetidos, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.repetidos, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elprimero: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el primero?"], [T.ocho, "en 1978"], [T.vendedor, "un vendedor"], [T.cuatrocientas, "unas cuatrocientas"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "📅", x: 750, y: 1000, s: 135, d: T.ocho, mov: "flota" },
        { e: "💼", x: 330, y: 1290, s: 135, d: T.vendedor, mov: "crece" },
        { e: "400", x: 750, y: 1290, s: 101, d: T.cuatrocientas, mov: "crece", txt: true, color: C.white },
      ]}
      fx={[{ k: "destello", d: T.cuatrocientas, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.cuatrocientas+0.8, texto: "📧 la lata del correo" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
