import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/calamargigante/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  balon: 2.84, // balón
  profundidad: 5.38, // profundidad
  final: 6.62, // final
  gigante: 9.89, // gigante
  colosal: 11.13, // colosal
  kilos: 13.67, // kilos
  destellos: 17.16, // destellos
  chispa: 21.05, // chispa
  kraken: 23.56, // kraken
  fotografio: 25.96, // fotografió
  yp: 28.17, // ¿Y
  cachalotes: 31.34, // cachalotes
  escapar: 33.64, // escapar
  eso: 34.84, // eso
  fin: 37.24, // FIN
};

const FONDO = "#101A2A";
const P: Pieza[] = [
  { e: "🦑", x: 540, y: 1060, s: 300 },
  { e: "👁️", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.balon], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Ojosdebalo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.balon, T.gigante], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "⚽", x: 330, y: 1080, s: 170, d: T.balon, mov: "late" },
        { e: "🌊", x: 750, y: 1080, s: 170, d: T.profundidad },
      ]}
      bucle={{ d: T.final, hasta: T.gigante, texto: "para qué tan grandes: al final" }}
    />
  );
};

export const E1Elcalamar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.gigante, T.destellos], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.gigante, "el calamar gigante"], [T.colosal, "el calamar colosal"], [T.kilos, "más de cuatrocientos kilos"]]}
      piezas={[
        { e: "🦑", x: 330, y: 1000, s: 150, d: T.gigante, mov: "flota" },
        { e: "🦑", x: 750, y: 1000, s: 150, d: T.colosal, mov: "crece" },
        { e: "400 kg", x: 540, y: 1290, s: 112, d: T.kilos, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.kilos, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Enlaoscuri: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.destellos, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.destellos, "destellos de animales"], [T.chispa, "la más mínima chispa"], [T.kraken, "el kraken"], [T.fotografio, "se fotografió vivo"]]}
      piezas={[
        { e: "✨", x: 330, y: 1000, s: 135, d: T.destellos, mov: "sube" },
        { e: "💡", x: 750, y: 1000, s: 135, d: T.chispa, mov: "izq" },
        { e: "🐙", x: 330, y: 1290, s: 135, d: T.kraken, mov: "der" },
        { e: "📸", x: 750, y: 1290, s: 135, d: T.fotografio, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.fotografio, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.fotografio, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Cachalotes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y para qué?"], [T.cachalotes, "los cachalotes"], [T.escapar, "escapar a tiempo"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🐋", x: 750, y: 1000, s: 150, d: T.cachalotes },
        { e: "💨", x: 540, y: 1290, s: 150, d: T.escapar, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.escapar, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.escapar+0.8, texto: "🦑 ojos como balones" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
