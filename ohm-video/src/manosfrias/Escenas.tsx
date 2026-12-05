import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/manosfrias/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  dedos: 3.06, // dedos
  hielo: 4.22, // hielo
  final: 5.16, // final
  calor: 9.02, // calor
  estrecha: 9.67, // estrecha
  pecho: 14.18, // pecho
  superficie: 17.75, // superficie
  grasa: 18.66, // grasa
  estres: 20.80, // estrés
  huir: 23.13, // huir
  yp: 25.04, // ¿Y
  mujeres: 26.84, // mujeres
  hormonas: 29.05, // hormonas
  eso: 31.31, // eso
  fin: 32.73, // FIN
};

const FONDO = "#16202A";
const P: Pieza[] = [
  { e: "🖐️", x: 540, y: 1060, s: 300 },
  { e: "🧊", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.dedos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Heladas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.dedos, T.calor], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🖐️", x: 330, y: 1080, s: 170, d: T.dedos, mov: "late" },
        { e: "🧊", x: 750, y: 1080, s: 170, d: T.hielo },
      ]}
      bucle={{ d: T.final, hasta: T.calor, texto: "quién las tiene más frías: al final" }}
    />
  );
};

export const E1Guardarcal: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.calor, T.superficie], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.calor, "guardar calor"], [T.estrecha, "estrecha los vasos"], [T.pecho, "sangre caliente al pecho"]]}
      piezas={[
        { e: "🔥", x: 330, y: 1000, s: 150, d: T.calor, mov: "flota" },
        { e: "🤏", x: 750, y: 1000, s: 150, d: T.estrecha, mov: "crece" },
        { e: "🫀", x: 540, y: 1290, s: 150, d: T.pecho, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.pecho, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Seenfrian: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.superficie, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.superficie, "mucha superficie"], [T.grasa, "poca grasa"], [T.estres, "el estrés"], [T.huir, "para huir"]]}
      piezas={[
        { e: "📐", x: 330, y: 1000, s: 135, d: T.superficie, mov: "sube" },
        { e: "🧈", x: 750, y: 1000, s: 135, d: T.grasa, mov: "izq" },
        { e: "😰", x: 330, y: 1290, s: 135, d: T.estres, mov: "der" },
        { e: "🏃", x: 750, y: 1290, s: 135, d: T.huir, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.huir, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.huir, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Lasmujeres: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y quién?"], [T.mujeres, "las mujeres"], [T.hormonas, "hormonas que estrechan"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "👩", x: 750, y: 1000, s: 150, d: T.mujeres },
        { e: "🧪", x: 540, y: 1290, s: 150, d: T.hormonas, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.hormonas, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.hormonas+0.8, texto: "🖐️ el cuerpo protege el pecho" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
