import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/estornudosol/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Reflejo fótico del estornudo (ACHOO): ~1 de cada 4 personas; hipótesis del cruce entre el nervio óptico y el trigémino; herencia autosómica dominante; riesgo para pilotos de combate.
export const T = {
  sales: 1.96, // sales
  estornudas: 4.14, // estornudas
  final: 5.31, // final
  cuatro: 8.80, // cuatro
  reflejo: 10.40, // reflejo
  nervio: 14.18, // nervio
  luz: 14.91, // luz
  nariz: 17.67, // nariz
  cruzan: 20.25, // cruzan
  irrita: 22.18, // irrita
  hereda: 23.93, // hereda
  mitad: 26.40, // mitad
  yp: 28.22, // ¿Y
  nube: 30.55, // nube
  combate: 32.00, // combate
  peligroso: 33.89, // peligroso
  eso: 34.84, // eso
  fin: 36.66, // FIN
};

const FONDO = "#2A2210";
const P: Pieza[] = [
  { e: "☀️", x: 760, y: 900, s: 200 },
  { e: "🤧", x: 420, y: 1100, s: 300 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.sales], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.sales, T.cuatro], [1, 1.05])}
      fondo={FONDO}
      golpe={T.estornudas}
      piezas={[
        { e: "🚪", x: 260, y: 1060, s: 220, d: T.sales },
        { e: "😎", x: 540, y: 1060, s: 220, d: T.sales+0.5, h: T.estornudas },
        { e: "🤧", x: 540, y: 1060, s: 240, d: T.estornudas },
        { e: "☀️", x: 820, y: 900, s: 180, d: T.sales+1, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.estornudas, x: 540, y: 1060, color: C.yellow, r: 200 }]}
      bucle={{ d: T.final, hasta: T.cuatro, texto: "por qué preocupa a los pilotos: al final" }}
    />
  );
};

export const Reflejo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cuatro, T.nervio], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cuatro, "le pasa a 1 de cada 4 personas"], [T.reflejo, "reflejo fótico del estornudo"]]}
      piezas={[
        { e: "🧑", x: 260, y: 1060, s: 150, d: T.cuatro },
        { e: "🧑", x: 440, y: 1060, s: 150, d: T.cuatro+0.15 },
        { e: "🧑", x: 620, y: 1060, s: 150, d: T.cuatro+0.3 },
        { e: "🤧", x: 800, y: 1060, s: 150, d: T.cuatro+0.45, mov: "late" },
        { e: "1 de 4", x: 540, y: 1300, s: 90, d: T.reflejo, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "onda", d: T.reflejo, x: 800, y: 1060, color: C.orange }]}
    />
  );
};

export const Cruce: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.nervio, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.nervio, "el nervio de la luz..."], [T.nariz, "...pasa cerca del de la nariz"], [T.cruzan, "las señales se cruzan"], [T.irrita, "el cerebro cree que algo te irrita la nariz"], [T.hereda, "y se hereda: la mitad de probabilidad"]]}
      piezas={[
        { e: "👁️", x: 300, y: 960, s: 150, d: T.luz },
        { e: "👃", x: 780, y: 960, s: 150, d: T.nariz },
        { e: "🧠", x: 540, y: 1220, s: 200, d: T.cruzan, mov: "late" },
        { e: "🧬", x: 820, y: 1260, s: 120, d: T.hereda, mov: "gira" },
      ]}
      fx={[{ k: "rayo", d: T.luz, x: 300, y: 960, color: C.yellow }, { k: "destello", d: T.cruzan, x: 540, y: 1080, color: C.cyan, r: 180 }, { k: "rayo", d: T.irrita, x: 780, y: 960, color: C.red }]}
    />
  );
};

export const Pilotos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      golpe={T.peligroso}
      titulos={[[T.yp, "¿y los pilotos?"], [T.nube, "salir de una nube hacia el sol"], [T.combate, "en un avión de combate a toda velocidad"]]}
      piezas={[
        { e: "☁️", x: 300, y: 980, s: 200, d: T.nube, mov: "izq" },
        { e: "✈️", x: 600, y: 1040, s: 200, d: T.combate, mov: "der" },
        { e: "☀️", x: 860, y: 900, s: 150, d: T.nube+0.3 },
        { e: "🤧", x: 600, y: 1280, s: 120, d: T.peligroso },
      ]}
      fx={[{ k: "destello", d: T.peligroso, x: 600, y: 1040, color: C.red, r: 200 }]}
      tarjeta={{ d: T.peligroso+0.3, texto: "⚠️ un estornudo puede ser peligroso" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
