import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/ketchupmedicina/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Ketchup medicinal: John Cook Bennett (Ohio, 1834) promovió el tomate contra la diarrea y la indigestión; píldoras de extracto de tomate (Archibald Miles) y falsificaciones hasta finales de la década de 1830. "Ketchup" deriva probablemente de una salsa de pescado fermentado del sudeste asiático.
export const T = {
  decada: 2.33, // década
  pastillas: 6.80, // pastillas
  final: 7.96, // final
  medico: 10.47, // médico
  curaba: 13.89, // curaba
  recetas: 17.45, // recetas
  pildoras: 20.29, // píldoras
  curar: 22.47, // curar
  falsificaciones: 24.66, // falsificaciones
  salsa: 28.91, // salsa
  yp: 29.67, // ¿Y
  asia: 31.96, // Asia
  pescado: 33.05, // pescado
  tomate: 36.95, // tomate
  eso: 37.89, // eso
  fin: 39.93, // FIN
};

const FONDO = "#2C1212";
const P: Pieza[] = [
  { e: "🍅", x: 420, y: 1060, s: 260 },
  { e: "💊", x: 760, y: 1120, s: 160 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.decada], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.decada, T.medico], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "1830", x: 540, y: 900, s: 110, d: T.decada, mov: "crece", txt: true, color: C.yellow },
        { e: "🍅", x: 340, y: 1160, s: 160, d: T.decada+1 },
        { e: "💊", x: 740, y: 1160, s: 160, d: T.pastillas, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.pastillas, x: 740, y: 1160, color: C.red }]}
      bucle={{ d: T.final, hasta: T.medico, texto: "de dónde viene la palabra ketchup: al final" }}
    />
  );
};

export const Medico: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.medico, T.pildoras], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.medico, "un médico de Ohio, John Cook Bennett"], [T.curaba, "decía que el tomate curaba la diarrea y la indigestión"], [T.recetas, "y publicó recetas de ketchup como remedio"]]}
      piezas={[
        { e: "👨‍⚕️", x: 340, y: 1040, s: 200, d: T.medico },
        { e: "🍅", x: 740, y: 1040, s: 160, d: T.curaba, mov: "late" },
        { e: "📜", x: 540, y: 1270, s: 130, d: T.recetas, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.curaba, x: 740, y: 1040, color: C.yellow }]}
    />
  );
};

export const Pildoras: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.pildoras, T.yp], [1, 1.05])}
      fondo={FONDO}
      golpe={T.falsificaciones}
      titulos={[[T.pildoras, "píldoras de tomate que prometían curar casi todo"], [T.falsificaciones, "llegaron las falsificaciones"], [T.salsa, "y el ketchup siguió como salsa"]]}
      piezas={[
        { e: "💊", x: 340, y: 1000, s: 120, d: T.pildoras, mov: "cae" },
        { e: "💊", x: 540, y: 1000, s: 120, d: T.pildoras+0.2, mov: "cae" },
        { e: "💊", x: 740, y: 1000, s: 120, d: T.pildoras+0.4, mov: "cae" },
        { e: "❌", x: 540, y: 1000, s: 240, d: T.falsificaciones },
        { e: "🍟", x: 540, y: 1260, s: 150, d: T.salsa, mov: "sube" },
      ]}
      fx={[{ k: "onda", d: T.falsificaciones, x: 540, y: 1000, color: C.red }]}
    />
  );
};

export const Palabra: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la palabra?"], [T.asia, "viene probablemente de Asia"], [T.pescado, "de una salsa de pescado fermentado"], [T.tomate, "los primeros ni siquiera llevaban tomate"]]}
      piezas={[
        { e: "🌏", x: 340, y: 1000, s: 160, d: T.asia, mov: "gira" },
        { e: "🐟", x: 740, y: 1000, s: 160, d: T.pescado, mov: "izq" },
        { e: "🍅", x: 540, y: 1250, s: 140, d: T.tomate },
        { e: "❌", x: 540, y: 1250, s: 180, d: T.tomate+0.3 },
      ]}
      fx={[{ k: "destello", d: T.pescado, x: 740, y: 1000, color: C.cyan }]}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
