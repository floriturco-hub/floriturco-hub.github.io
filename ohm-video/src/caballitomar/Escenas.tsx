import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/caballitomar/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Caballito de mar: la hembra deposita los huevos en la bolsa incubadora del macho, que los fecunda; la bolsa aporta oxígeno, regula la salinidad y algo de nutrientes (similar a una placenta); 2-4 semanas; de decenas a más de mil crías.
export const T = {
  caballitos: 2.18, // caballitos
  macho: 4.14, // macho
  final: 5.16, // final
  baile: 8.36, // baile
  hembra: 10.74, // hembra
  bolsa: 12.29, // bolsa
  fecunda: 14.91, // fecunda
  oxigeno: 17.56, // oxígeno
  sal: 18.76, // sal
  nutrientes: 20.36, // nutrientes
  placenta: 22.07, // placenta
  semanas: 24.07, // semanas
  contracciones: 25.31, // contracciones
  crias: 26.98, // crías
  yp: 28.44, // ¿Y
  especie: 30.18, // especie
  mil: 32.76, // mil
  diminutos: 33.53, // diminutos
  eso: 34.91, // eso
  fin: 36.87, // FIN
};

const FONDO = "#0E2A36";
const P: Pieza[] = [
  { e: "🐴", x: 540, y: 1060, s: 300 },
  { e: "🌊", x: 820, y: 1240, s: 140 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.caballitos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.caballitos, T.baile], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🐴", x: 540, y: 1040, s: 260, d: T.caballitos, mov: "flota" },
        { e: "♂️", x: 780, y: 900, s: 110, d: T.macho, mov: "late" },
        { e: "🤰", x: 300, y: 900, s: 110, d: T.macho+0.4 },
      ]}
      fx={[{ k: "destello", d: T.macho, x: 780, y: 900, color: C.cyan }]}
      bucle={{ d: T.final, hasta: T.baile, texto: "cuántas crías pueden nacer de una vez: al final" }}
    />
  );
};

export const Cortejo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.baile, T.fecunda], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.baile, "un baile de cortejo de horas"], [T.hembra, "la hembra deposita los huevos"], [T.bolsa, "en una bolsa en la panza del macho"]]}
      piezas={[
        { e: "💃", x: 540, y: 980, s: 200, d: T.baile, h: T.hembra, mov: "flota" },
        { e: "🥚", x: 380, y: 1040, s: 100, d: T.hembra, mov: "der" },
        { e: "🥚", x: 460, y: 1080, s: 80, d: T.hembra+0.2, mov: "der" },
        { e: "👜", x: 700, y: 1080, s: 180, d: T.bolsa, mov: "late" },
      ]}
      fx={[{ k: "onda", d: T.bolsa, x: 700, y: 1080, color: C.purpleLight }]}
    />
  );
};

export const Cuidado: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.fecunda, T.semanas], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.fecunda, "los fecunda y los cuida ahí dentro"], [T.oxigeno, "les da oxígeno"], [T.sal, "regula la sal del agua"], [T.nutrientes, "y les aporta nutrientes"], [T.placenta, "parecido a una placenta"]]}
      piezas={[
        { e: "🫧", x: 300, y: 1000, s: 120, d: T.oxigeno, mov: "sube" },
        { e: "🧂", x: 540, y: 1000, s: 120, d: T.sal, mov: "sube" },
        { e: "🍼", x: 780, y: 1000, s: 120, d: T.nutrientes, mov: "sube" },
        { e: "🥚", x: 540, y: 1240, s: 150, d: T.fecunda, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.placenta, x: 540, y: 1240, color: C.yellow }]}
    />
  );
};

export const Parto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.semanas, T.yp], [1, 1.05])}
      fondo={FONDO}
      golpe={T.contracciones}
      titulos={[[T.semanas, "de dos a cuatro semanas"], [T.contracciones, "el macho tiene contracciones"], [T.crias, "y expulsa a las crías ya formadas"]]}
      piezas={[
        { e: "📅", x: 540, y: 980, s: 140, d: T.semanas, h: T.contracciones },
        { e: "🐴", x: 540, y: 1040, s: 220, d: T.contracciones, mov: "late" },
        { e: "🐴", x: 320, y: 1260, s: 60, d: T.crias, mov: "izq" },
        { e: "🐴", x: 440, y: 1300, s: 60, d: T.crias+0.1, mov: "izq" },
        { e: "🐴", x: 640, y: 1280, s: 60, d: T.crias+0.2, mov: "der" },
        { e: "🐴", x: 760, y: 1250, s: 60, d: T.crias+0.3, mov: "der" },
      ]}
      fx={[{ k: "particulas", d: T.crias, x: 540, y: 1200, color: C.orange }]}
    />
  );
};

export const Crias: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y cuántas nacen?"], [T.especie, "según la especie"], [T.mil, "de decenas a más de mil"]]}
      piezas={[
        { e: "+1000", x: 540, y: 1060, s: 140, d: T.mil, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "particulas", d: T.mil, x: 540, y: 1060, color: C.cyan }, { k: "destello", d: T.mil, x: 540, y: 1060, color: C.yellow, r: 220 }]}
      tarjeta={{ d: T.diminutos, texto: "🐴 caballitos diminutos de golpe" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
