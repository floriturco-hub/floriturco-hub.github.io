import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/estomagoacido/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  acido: 2.33, // ácido
  metal: 5.82, // metal
  final: 6.62, // final
  clorhidrico: 10.40, // clorhídrico
  bateria: 13.38, // batería
  moco: 17.09, // moco
  bicarbonato: 18.62, // bicarbonato
  neutraliza: 19.56, // neutraliza
  ulcera: 24.40, // úlcera
  yp: 25.29, // ¿Y
  renuevan: 28.14, // renuevan
  semana: 31.49, // semana
  eso: 32.36, // eso
  fin: 34.11, // FIN
};

const FONDO = "#2A1A1E";
const P: Pieza[] = [
  { e: "🫃", x: 540, y: 1060, s: 300 },
  { e: "🧪", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.acido], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Acidomuyfu: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.acido, T.clorhidrico], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🧪", x: 330, y: 1080, s: 170, d: T.acido, mov: "late" },
        { e: "🔩", x: 750, y: 1080, s: 170, d: T.metal },
      ]}
      bucle={{ d: T.final, hasta: T.clorhidrico, texto: "cada cuánto lo cambias: al final" }}
    />
  );
};

export const E1Comounabat: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.clorhidrico, T.bicarbonato], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.clorhidrico, "ácido clorhídrico"], [T.bateria, "casi como el de una batería"], [T.moco, "las paredes hacen una capa de moco"]]}
      piezas={[
        { e: "HCl", x: 330, y: 1000, s: 112, d: T.clorhidrico, mov: "crece", txt: true, color: C.yellow },
        { e: "🔋", x: 750, y: 1000, s: 150, d: T.bateria, mov: "crece" },
        { e: "🟢", x: 540, y: 1290, s: 150, d: T.moco, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.moco, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Unescudo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.bicarbonato, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.bicarbonato, "y sueltan bicarbonato"], [T.neutraliza, "que neutraliza el ácido"], [T.ulcera, "si falla, aparece una úlcera"]]}
      piezas={[
        { e: "🛡️", x: 330, y: 1000, s: 150, d: T.bicarbonato, mov: "sube" },
        { e: "⚖️", x: 750, y: 1000, s: 150, d: T.neutraliza, mov: "izq" },
        { e: "🩹", x: 540, y: 1290, s: 150, d: T.ulcera, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.ulcera, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.ulcera, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Serenueva: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la capa interna?"], [T.renuevan, "se renueva cada 3 a 5 días"], [T.semana, "un estómago nuevo cada semana"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🔄", x: 750, y: 1000, s: 150, d: T.renuevan, mov: "late" },
        { e: "🗓️", x: 540, y: 1290, s: 150, d: T.semana },
      ]}
      fx={[{ k: "destello", d: T.semana, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.semana+0.8, texto: "🫃 capa nueva cada 3-5 días" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
