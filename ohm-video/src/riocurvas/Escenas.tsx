import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/riocurvas/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  avion: 2.62, // avión
  serpientes: 4.22, // serpientes
  final: 6.98, // final
  desviacion: 10.76, // desviación
  fuera: 12.98, // fuera
  orilla: 16.00, // orilla
  dentro: 17.09, // dentro
  arena: 18.87, // arena
  columpio: 22.84, // columpio
  meandros: 25.53, // meandros
  turquia: 27.34, // Turquía
  yp: 29.75, // ¿Y
  crecida: 31.49, // crecida
  cuello: 33.53, // cuello
  herradura: 36.80, // herradura
  eso: 37.89, // eso
  fin: 39.64, // FIN
};

const FONDO = "#142A20";
const P: Pieza[] = [
  { e: "🏞️", x: 540, y: 1060, s: 300 },
  { e: "〰️", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.avion], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Serpientes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.avion, T.desviacion], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "✈️", x: 330, y: 1080, s: 170, d: T.avion, mov: "late" },
        { e: "🐍", x: 750, y: 1080, s: 170, d: T.serpientes },
      ]}
      bucle={{ d: T.final, hasta: T.desviacion, texto: "qué pasa cuando se cierra: al final" }}
    />
  );
};

export const E1Fueraydent: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.desviacion, T.arena], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.desviacion, "una pequeña desviación"], [T.fuera, "en la parte de fuera"], [T.orilla, "se come la orilla"], [T.dentro, "en la de dentro"]]}
      piezas={[
        { e: "↪️", x: 330, y: 1000, s: 135, d: T.desviacion, mov: "flota" },
        { e: "💨", x: 750, y: 1000, s: 135, d: T.fuera, mov: "crece" },
        { e: "🏞️", x: 330, y: 1290, s: 135, d: T.orilla, mov: "cae" },
        { e: "🐢", x: 750, y: 1290, s: 135, d: T.dentro, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.dentro, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Meandros: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.arena, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.arena, "deja arena y piedras"], [T.columpio, "como un columpio"], [T.meandros, "se llaman meandros"], [T.turquia, "el río Meandro de Turquía"]]}
      piezas={[
        { e: "⏳", x: 330, y: 1000, s: 135, d: T.arena, mov: "izq" },
        { e: "🎢", x: 750, y: 1000, s: 135, d: T.columpio, mov: "der" },
        { e: "〰️", x: 330, y: 1290, s: 135, d: T.meandros, mov: "gira" },
        { e: "🇹🇷", x: 750, y: 1290, s: 135, d: T.turquia, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.turquia, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.turquia, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Herradura: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y cuando se cierra?"], [T.crecida, "en una crecida"], [T.cuello, "por el cuello"], [T.herradura, "forma de herradura"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🌊", x: 750, y: 1000, s: 135, d: T.crecida, mov: "flota" },
        { e: "✂️", x: 330, y: 1290, s: 135, d: T.cuello, mov: "crece" },
        { e: "🧲", x: 750, y: 1290, s: 135, d: T.herradura, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.herradura, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.herradura+0.8, texto: "🏞️ un río que se dobla" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
