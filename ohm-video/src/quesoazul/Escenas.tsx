import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/quesoazul/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  vetas: 2.84, // vetas
  hongo: 4.00, // hongo
  final: 5.82, // final
  roquefort: 8.95, // roquefort
  esporas: 11.05, // esporas
  penicillium: 12.51, // Penicillium
  madura: 14.84, // madura
  grasas: 16.40, // grasas
  picante: 18.40, // picante
  seguro: 21.86, // seguro
  yp: 25.89, // ¿Y
  oxigeno: 27.89, // oxígeno
  tuneles: 30.84, // túneles
  azules: 33.74, // azules
  eso: 34.55, // eso
  fin: 36.29, // FIN
};

const FONDO = "#1A2230";
const P: Pieza[] = [
  { e: "🧀", x: 540, y: 1060, s: 300 },
  { e: "🔵", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.vetas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Aproposito: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.vetas, T.roquefort], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🔵", x: 330, y: 1080, s: 170, d: T.vetas, mov: "late" },
        { e: "🍄", x: 750, y: 1080, s: 170, d: T.hongo },
      ]}
      bucle={{ d: T.final, hasta: T.roquefort, texto: "por qué lo pinchan: al final" }}
    />
  );
};

export const E1Penicilliu: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.roquefort, T.madura], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.roquefort, "el roquefort o el cabrales"], [T.esporas, "se añaden esporas"], [T.penicillium, "el Penicillium roqueforti"]]}
      piezas={[
        { e: "🧀", x: 330, y: 1000, s: 150, d: T.roquefort, mov: "flota" },
        { e: "🦠", x: 750, y: 1000, s: 150, d: T.esporas, mov: "crece" },
        { e: "🦠", x: 540, y: 1290, s: 150, d: T.penicillium, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.penicillium, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Saborpican: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.madura, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.madura, "mientras madura"], [T.grasas, "rompe grasas y proteínas"], [T.picante, "y crea su sabor picante"], [T.seguro, "es un moho seguro"]]}
      piezas={[
        { e: "⏳", x: 330, y: 1000, s: 135, d: T.madura, mov: "sube" },
        { e: "🧈", x: 750, y: 1000, s: 135, d: T.grasas, mov: "izq" },
        { e: "🌶️", x: 330, y: 1290, s: 135, d: T.picante, mov: "der" },
        { e: "✅", x: 750, y: 1290, s: 135, d: T.seguro, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.seguro, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.seguro, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Tunelesdea: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y las agujas?"], [T.oxigeno, "el moho necesita oxígeno"], [T.tuneles, "abren túneles de aire"], [T.azules, "y ahí nacen las vetas azules"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "💨", x: 750, y: 1000, s: 135, d: T.oxigeno },
        { e: "🪡", x: 330, y: 1290, s: 135, d: T.tuneles, mov: "flota" },
        { e: "🔵", x: 750, y: 1290, s: 135, d: T.azules, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.azules, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.azules+0.8, texto: "🧀 moho domesticado" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
