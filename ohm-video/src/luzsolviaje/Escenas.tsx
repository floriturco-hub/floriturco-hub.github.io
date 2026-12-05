import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/luzsolviaje/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  miras: 2.69, // miras
  ocho: 5.60, // ocho
  final: 6.91, // final
  trescientos: 11.78, // trescientos
  ciento: 14.62, // ciento
  veinte: 18.55, // veinte
  nucleo: 21.09, // núcleo
  fusion: 21.96, // fusión
  rebota: 26.69, // rebota
  yp: 27.93, // ¿Y
  decenas: 30.76, // decenas
  superficie: 33.45, // superficie
  eso: 34.47, // eso
  fin: 37.02, // FIN
};

const FONDO = "#2A1E10";
const P: Pieza[] = [
  { e: "☀️", x: 540, y: 1060, s: 300 },
  { e: "⏳", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.miras], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Hace8minut: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.miras, T.trescientos], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "👀", x: 330, y: 1080, s: 170, d: T.miras, mov: "late" },
        { e: "8 min", x: 750, y: 1080, s: 127, d: T.ocho, mov: "crece", txt: true, color: C.white },
      ]}
      bucle={{ d: T.final, hasta: T.trescientos, texto: "cuánto tardó en salir: al final" }}
    />
  );
};

export const E1Ladistanci: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.trescientos, T.nucleo], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.trescientos, "a 300.000 km por segundo"], [T.ciento, "cruza 150 millones de km"], [T.veinte, "en 8 minutos y 20 segundos"]]}
      piezas={[
        { e: "300.000 km/s", x: 330, y: 1000, s: 112, d: T.trescientos, mov: "crece", txt: true, color: C.yellow },
        { e: "📏", x: 750, y: 1000, s: 150, d: T.ciento, mov: "crece" },
        { e: "⏱️", x: 540, y: 1290, s: 150, d: T.veinte, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.veinte, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Desdeelnuc: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.nucleo, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.nucleo, "nace en el núcleo"], [T.fusion, "por la fusión del hidrógeno"], [T.rebota, "cada fotón choca y rebota"]]}
      piezas={[
        { e: "☀️", x: 330, y: 1000, s: 150, d: T.nucleo, mov: "sube" },
        { e: "⚛️", x: 750, y: 1000, s: 150, d: T.fusion, mov: "izq" },
        { e: "🎱", x: 540, y: 1290, s: 150, d: T.rebota, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.rebota, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.rebota, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Milesdeano: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y cuánto tardó?"], [T.decenas, "decenas de miles de años"], [T.superficie, "para llegar a la superficie"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "10.000+ años", x: 750, y: 1000, s: 112, d: T.decenas, mov: "crece", txt: true, color: C.white },
        { e: "☀️", x: 540, y: 1290, s: 150, d: T.superficie },
      ]}
      fx={[{ k: "destello", d: T.superficie, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.superficie+0.8, texto: "☀️ 8 minutos de viaje, milenios de salida" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
