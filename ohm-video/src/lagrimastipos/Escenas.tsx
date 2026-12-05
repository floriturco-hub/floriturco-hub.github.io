import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/lagrimastipos/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  cebolla: 2.76, // cebolla
  despedida: 4.51, // despedida
  final: 5.67, // final
  tres: 7.93, // tres
  basales: 9.16, // basales
  reflejas: 14.84, // reflejas
  humo: 17.82, // humo
  emocionales: 20.00, // emocionales
  proteinas: 22.84, // proteínas
  calmarte: 26.47, // calmarte
  yp: 27.42, // ¿Y
  fotografa: 28.80, // fotógrafa
  cristales: 32.80, // cristales
  eso: 33.89, // eso
  fin: 35.93, // FIN
};

const FONDO = "#18202A";
const P: Pieza[] = [
  { e: "😢", x: 540, y: 1060, s: 300 },
  { e: "🔬", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.cebolla], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Tresllanto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cebolla, T.tres], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🧅", x: 330, y: 1080, s: 170, d: T.cebolla, mov: "late" },
        { e: "👋", x: 750, y: 1080, s: 170, d: T.despedida },
      ]}
      bucle={{ d: T.final, hasta: T.tres, texto: "lo que se ve al microscopio: al final" }}
    />
  );
};

export const E1Basalesyre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.tres, T.emocionales], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.tres, "hay tres tipos"], [T.basales, "las basales"], [T.reflejas, "las reflejas"], [T.humo, "el humo o la cebolla"]]}
      piezas={[
        { e: "3", x: 330, y: 1000, s: 101, d: T.tres, mov: "crece", txt: true, color: C.yellow },
        { e: "💧", x: 750, y: 1000, s: 135, d: T.basales, mov: "crece" },
        { e: "💦", x: 330, y: 1290, s: 135, d: T.reflejas, mov: "cae" },
        { e: "💨", x: 750, y: 1290, s: 135, d: T.humo, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.humo, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Emocionale: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.emocionales, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.emocionales, "las emocionales"], [T.proteinas, "más proteínas"], [T.calmarte, "ayuda a calmarte"]]}
      piezas={[
        { e: "😢", x: 330, y: 1000, s: 150, d: T.emocionales, mov: "izq" },
        { e: "🧬", x: 750, y: 1000, s: 150, d: T.proteinas, mov: "der" },
        { e: "😌", x: 540, y: 1290, s: 150, d: T.calmarte, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.calmarte, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.calmarte, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Almicrosco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y al microscopio?"], [T.fotografa, "una fotógrafa"], [T.cristales, "mapas de cristales"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "📸", x: 750, y: 1000, s: 150, d: T.fotografa },
        { e: "❄️", x: 540, y: 1290, s: 150, d: T.cristales, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.cristales, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.cristales+0.8, texto: "😢 lágrimas con firma" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
