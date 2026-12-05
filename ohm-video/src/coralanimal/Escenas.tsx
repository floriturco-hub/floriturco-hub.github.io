import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/coralanimal/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  arbusto: 2.33, // arbusto
  piedra: 2.81, // piedra
  final: 5.09, // final
  animal: 7.86, // animal
  polipos: 10.54, // pólipos
  tentaculos: 13.67, // tentáculos
  plancton: 14.76, // plancton
  esqueleto: 17.24, // esqueleto
  calcio: 18.40, // calcio
  arrecifes: 21.82, // arrecifes
  algas: 24.80, // algas
  yp: 28.22, // ¿Y
  calienta: 29.82, // calienta
  expulsa: 31.42, // expulsa
  hambre: 34.80, // hambre
  eso: 35.49, // eso
  fin: 37.38, // FIN
};

const FONDO = "#142A2A";
const P: Pieza[] = [
  { e: "🪸", x: 540, y: 1060, s: 300 },
  { e: "🐙", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.arbusto], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Arbustodep: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.arbusto, T.animal], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🌳", x: 330, y: 1080, s: 170, d: T.arbusto, mov: "late" },
        { e: "🪨", x: 750, y: 1080, s: 170, d: T.piedra },
      ]}
      bucle={{ d: T.final, hasta: T.animal, texto: "por qué se vuelve blanco: al final" }}
    />
  );
};

export const E1Esunanimal: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.animal, T.esqueleto], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.animal, "es un animal"], [T.polipos, "miles de pólipos"], [T.tentaculos, "con tentáculos"], [T.plancton, "atrapan plancton"]]}
      piezas={[
        { e: "🪸", x: 330, y: 1000, s: 135, d: T.animal, mov: "flota" },
        { e: "🐙", x: 750, y: 1000, s: 135, d: T.polipos, mov: "crece" },
        { e: "🦑", x: 330, y: 1290, s: 135, d: T.tentaculos, mov: "cae" },
        { e: "🦐", x: 750, y: 1290, s: 135, d: T.plancton, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.plancton, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Arrecifes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.esqueleto, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.esqueleto, "fabrica un esqueleto"], [T.calcio, "carbonato de calcio"], [T.arrecifes, "forman arrecifes"], [T.algas, "viven algas"]]}
      piezas={[
        { e: "🦴", x: 330, y: 1000, s: 135, d: T.esqueleto, mov: "izq" },
        { e: "🧪", x: 750, y: 1000, s: 135, d: T.calcio, mov: "der" },
        { e: "🪸", x: 330, y: 1290, s: 135, d: T.arrecifes, mov: "gira" },
        { e: "🌿", x: 750, y: 1290, s: 135, d: T.algas, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.algas, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.algas, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Blanqueami: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el blanco?"], [T.calienta, "el agua se calienta"], [T.expulsa, "expulsa a sus algas"], [T.hambre, "muere de hambre"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🌡️", x: 750, y: 1000, s: 135, d: T.calienta, mov: "flota" },
        { e: "🚪", x: 330, y: 1290, s: 135, d: T.expulsa, mov: "crece" },
        { e: "💀", x: 750, y: 1290, s: 135, d: T.hambre, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.hambre, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.hambre+0.8, texto: "🪸 un animal de piedra" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
