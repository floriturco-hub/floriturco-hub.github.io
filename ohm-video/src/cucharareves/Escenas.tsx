import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cucharareves/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  dentro: 2.29, // dentro
  abajo: 4.80, // abajo
  final: 5.89, // final
  concavo: 9.74, // cóncavo
  rebotan: 13.24, // rebotan
  foco: 16.44, // foco
  cruce: 17.60, // cruce
  viceversa: 19.56, // viceversa
  invertida: 21.38, // invertida
  centimetros: 23.42, // centímetros
  yp: 25.31, // ¿Y
  convexo: 27.56, // convexo
  derecho: 30.04, // derecho
  eso: 31.64, // eso
  fin: 33.16, // FIN
};

const FONDO = "#22222A";
const P: Pieza[] = [
  { e: "🥄", x: 540, y: 1060, s: 300 },
  { e: "🙃", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.dentro], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Cabezaabaj: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.dentro, T.concavo], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🥄", x: 330, y: 1080, s: 170, d: T.dentro, mov: "late" },
        { e: "🙃", x: 750, y: 1080, s: 170, d: T.abajo },
      ]}
      bucle={{ d: T.final, hasta: T.concavo, texto: "qué pasa si le das la vuelta: al final" }}
    />
  );
};

export const E1Espejoconc: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.concavo, T.cruce], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.concavo, "es un espejo cóncavo"], [T.rebotan, "los rayos rebotan"], [T.foco, "y se cruzan en el foco"]]}
      piezas={[
        { e: "🥣", x: 330, y: 1000, s: 150, d: T.concavo, mov: "flota" },
        { e: "🎱", x: 750, y: 1000, s: 150, d: T.rebotan, mov: "crece" },
        { e: "🎯", x: 540, y: 1290, s: 150, d: T.foco, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.foco, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Secruzan: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cruce, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cruce, "después del cruce"], [T.viceversa, "arriba va abajo"], [T.invertida, "ves la imagen invertida"], [T.centimetros, "muy cerca, se endereza"]]}
      piezas={[
        { e: "✖️", x: 330, y: 1000, s: 135, d: T.cruce, mov: "sube" },
        { e: "🔃", x: 750, y: 1000, s: 135, d: T.viceversa, mov: "izq" },
        { e: "🙃", x: 330, y: 1290, s: 135, d: T.invertida, mov: "der" },
        { e: "👁️", x: 750, y: 1290, s: 135, d: T.centimetros, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.centimetros, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.centimetros, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elotrolado: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y si le das la vuelta?"], [T.convexo, "el lado de fuera es convexo"], [T.derecho, "te ves derecho"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🔵", x: 750, y: 1000, s: 150, d: T.convexo },
        { e: "🙂", x: 540, y: 1290, s: 150, d: T.derecho, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.derecho, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.derecho+0.8, texto: "🥄 los rayos se cruzan" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
