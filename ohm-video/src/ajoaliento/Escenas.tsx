import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/ajoaliento/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  enjuague: 3.27, // enjuague
  horas: 4.22, // horas
  final: 6.80, // final
  azufre: 11.78, // azufre
  cepillado: 13.60, // cepillado
  sulfuro: 16.07, // sulfuro
  sangre: 19.93, // sangre
  pulmones: 24.14, // pulmones
  sudor: 25.96, // sudor
  dentro: 27.67, // dentro
  yp: 29.36, // ¿Y
  manzana: 31.78, // manzana
  menta: 33.60, // menta
  leche: 36.76, // leche
  eso: 38.69, // eso
  fin: 40.66, // FIN
};

const FONDO = "#26261A";
const P: Pieza[] = [
  { e: "🧄", x: 540, y: 1060, s: 300 },
  { e: "😮‍💨", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.enjuague], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Horasdespu: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.enjuague, T.azufre], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🪥", x: 330, y: 1080, s: 170, d: T.enjuague, mov: "late" },
        { e: "⏰", x: 750, y: 1080, s: 170, d: T.horas },
      ]}
      bucle={{ d: T.final, hasta: T.azufre, texto: "qué lo quita: al final" }}
    />
  );
};

export const E1Compuestos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.azufre, T.sangre], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.azufre, "se forman compuestos de azufre"], [T.cepillado, "casi todos se van al cepillarte"], [T.sulfuro, "pero el alil metil sulfuro no"]]}
      piezas={[
        { e: "🟡", x: 330, y: 1000, s: 150, d: T.azufre, mov: "flota" },
        { e: "🪥", x: 750, y: 1000, s: 150, d: T.cepillado, mov: "crece" },
        { e: "🧪", x: 540, y: 1290, s: 150, d: T.sulfuro, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.sulfuro, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Viajaporla: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.sangre, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.sangre, "entra en la sangre"], [T.pulmones, "sale por los pulmones"], [T.sudor, "y hasta por el sudor"], [T.dentro, "el olor viene de dentro"]]}
      piezas={[
        { e: "🩸", x: 330, y: 1000, s: 135, d: T.sangre, mov: "sube" },
        { e: "🫁", x: 750, y: 1000, s: 135, d: T.pulmones, mov: "izq" },
        { e: "💦", x: 330, y: 1290, s: 135, d: T.sudor, mov: "der" },
        { e: "🧍", x: 750, y: 1290, s: 135, d: T.dentro, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.dentro, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.dentro, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Manzanayme: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y qué lo quita?"], [T.manzana, "la manzana cruda"], [T.menta, "lechuga y menta"], [T.leche, "y la leche entera"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🍏", x: 750, y: 1000, s: 135, d: T.manzana },
        { e: "🌿", x: 330, y: 1290, s: 135, d: T.menta, mov: "flota" },
        { e: "🥛", x: 750, y: 1290, s: 135, d: T.leche, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.leche, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.leche+0.8, texto: "🧄 el olor sale de tus pulmones" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
