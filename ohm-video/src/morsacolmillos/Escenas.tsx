import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/morsacolmillos/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  metro: 3.27, // metro
  hembras: 5.02, // hembras
  final: 5.89, // final
  crecer: 10.33, // crecer
  hielo: 12.26, // hielo
  piolets: 13.82, // piolets
  borde: 15.86, // borde
  dominan: 19.20, // dominan
  almejas: 23.56, // almejas
  bigotes: 24.80, // bigotes
  aspiradora: 26.47, // aspiradora
  yp: 27.34, // ¿Y
  odobenus: 28.22, // Odobenus
  dientes: 31.34, // dientes
  eso: 32.29, // eso
  fin: 34.04, // FIN
};

const FONDO = "#1A2228";
const P: Pieza[] = [
  { e: "🦭", x: 540, y: 1060, s: 300 },
  { e: "🦷", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.metro], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Unmetro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.metro, T.crecer], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "📏", x: 330, y: 1080, s: 170, d: T.metro, mov: "late" },
        { e: "🦭", x: 750, y: 1080, s: 170, d: T.hembras },
      ]}
      bucle={{ d: T.final, hasta: T.crecer, texto: "qué significa su nombre: al final" }}
    />
  );
};

export const E1Piolets: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.crecer, T.dominan], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.crecer, "nunca dejan de crecer"], [T.hielo, "los clava en el hielo"], [T.piolets, "como piolets"], [T.borde, "colgarse del borde"]]}
      piezas={[
        { e: "📈", x: 330, y: 1000, s: 135, d: T.crecer, mov: "flota" },
        { e: "🧊", x: 750, y: 1000, s: 135, d: T.hielo, mov: "crece" },
        { e: "⛏️", x: 330, y: 1290, s: 135, d: T.piolets, mov: "cae" },
        { e: "🧊", x: 750, y: 1290, s: 135, d: T.borde, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.borde, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Noparacome: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.dominan, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.dominan, "dominan el grupo"], [T.almejas, "buscan almejas"], [T.bigotes, "con sus bigotes"], [T.aspiradora, "como una aspiradora"]]}
      piezas={[
        { e: "👑", x: 330, y: 1000, s: 135, d: T.dominan, mov: "izq" },
        { e: "🐚", x: 750, y: 1000, s: 135, d: T.almejas, mov: "der" },
        { e: "🥸", x: 330, y: 1290, s: 135, d: T.bigotes, mov: "gira" },
        { e: "🌀", x: 750, y: 1290, s: 135, d: T.aspiradora, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.aspiradora, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.aspiradora, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Odobenus: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y su nombre?"], [T.odobenus, "Odobenus"], [T.dientes, "camina con los dientes"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "📜", x: 750, y: 1000, s: 150, d: T.odobenus, mov: "flota" },
        { e: "🦷", x: 540, y: 1290, s: 150, d: T.dientes, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.dientes, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.dientes+0.8, texto: "🦭 caminar con los dientes" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
