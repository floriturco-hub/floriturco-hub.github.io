import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/rosaninos/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  regla: 2.91, // regla
  azul: 5.20, // azul
  final: 6.66, // final
  veinte: 9.60, // veinte
  blanco: 11.35, // blanco
  lejia: 14.84, // lejía
  dieciocho: 19.13, // dieciocho
  revista: 20.07, // revista
  fuerte: 24.07, // fuerte
  delicado: 26.98, // delicado
  yp: 27.93, // ¿Y
  cuarenta: 30.04, // cuarenta
  tiendas: 30.84, // tiendas
  eso: 36.73, // eso
  fin: 38.91, // FIN
};

const FONDO = "#2A1A26";
const P: Pieza[] = [
  { e: "🩷", x: 540, y: 1060, s: 300 },
  { e: "💙", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.regla], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Unaregla: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.regla, T.veinte], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "📏", x: 330, y: 1080, s: 170, d: T.regla, mov: "late" },
        { e: "💙", x: 750, y: 1080, s: 170, d: T.azul },
      ]}
      bucle={{ d: T.final, hasta: T.veinte, texto: "cuándo se invirtió: al final" }}
    />
  );
};

export const E1Todoblanco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.veinte, T.dieciocho], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.veinte, "hasta el siglo XX"], [T.blanco, "se vestía de blanco"], [T.lejia, "se podía lavar con lejía"]]}
      piezas={[
        { e: "🗓️", x: 330, y: 1000, s: 150, d: T.veinte, mov: "flota" },
        { e: "🤍", x: 750, y: 1000, s: 150, d: T.blanco, mov: "crece" },
        { e: "🧴", x: 540, y: 1290, s: 150, d: T.lejia, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.lejia, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Rosafuerte: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.dieciocho, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.dieciocho, "en 1918"], [T.revista, "una revista recomendaba"], [T.fuerte, "rosa para niños, por fuerte"], [T.delicado, "azul para niñas"]]}
      piezas={[
        { e: "1918", x: 330, y: 1000, s: 101, d: T.dieciocho, mov: "crece", txt: true, color: C.cyan },
        { e: "📰", x: 750, y: 1000, s: 135, d: T.revista, mov: "izq" },
        { e: "💪", x: 330, y: 1290, s: 135, d: T.fuerte, mov: "der" },
        { e: "💙", x: 750, y: 1290, s: 135, d: T.delicado, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.delicado, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.delicado, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Lastiendas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y cuándo se invirtió?"], [T.cuarenta, "hacia los años 40"], [T.tiendas, "las tiendas lo impusieron"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "años 40", x: 750, y: 1000, s: 112, d: T.cuarenta, mov: "crece", txt: true, color: C.white },
        { e: "🛍️", x: 540, y: 1290, s: 150, d: T.tiendas, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.tiendas, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.tiendas+0.8, texto: "🩷 una moda, no una regla" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
