import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/neptunovientos/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  huracanes: 3.73, // huracanes
  trescientos: 4.80, // trescientos
  final: 6.98, // final
  neptuno: 9.31, // Neptuno
  lejano: 10.76, // lejano
  dos: 13.60, // dos
  sonido: 16.22, // sonido
  voyager: 17.82, // Voyager
  mancha: 19.05, // mancha
  helado: 23.93, // helado
  metano: 27.42, // metano
  yp: 28.17, // ¿Y
  mil: 29.75, // mil
  interior: 34.18, // interior
  eso: 34.91, // eso
  fin: 37.96, // FIN
};

const FONDO = "#101A2E";
const P: Pieza[] = [
  { e: "🔵", x: 540, y: 1060, s: 300 },
  { e: "💨", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.huracanes], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Huracanes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.huracanes, T.neptuno], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🌀", x: 330, y: 1080, s: 170, d: T.huracanes, mov: "late" },
        { e: "300 km/h", x: 750, y: 1080, s: 127, d: T.trescientos, mov: "crece", txt: true, color: C.white },
      ]}
      bucle={{ d: T.final, hasta: T.neptuno, texto: "de dónde saca energía: al final" }}
    />
  );
};

export const E1Neptuno: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.neptuno, T.voyager], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.neptuno, "en Neptuno"], [T.lejano, "el más lejano"], [T.dos, "dos mil kilómetros"], [T.sonido, "más rápido que el sonido"]]}
      piezas={[
        { e: "🔵", x: 330, y: 1000, s: 135, d: T.neptuno, mov: "flota" },
        { e: "🔭", x: 750, y: 1000, s: 135, d: T.lejano, mov: "crece" },
        { e: "2.000 km/h", x: 330, y: 1290, s: 101, d: T.dos, mov: "crece", txt: true, color: C.yellow },
        { e: "🔊", x: 750, y: 1290, s: 135, d: T.sonido, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.sonido, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Manchaoscu: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.voyager, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.voyager, "la sonda Voyager"], [T.mancha, "una mancha oscura"], [T.helado, "un mundo helado"], [T.metano, "azul por el metano"]]}
      piezas={[
        { e: "🛰️", x: 330, y: 1000, s: 135, d: T.voyager, mov: "izq" },
        { e: "⚫", x: 750, y: 1000, s: 135, d: T.mancha, mov: "der" },
        { e: "❄️", x: 330, y: 1290, s: 135, d: T.helado, mov: "gira" },
        { e: "🔵", x: 750, y: 1290, s: 135, d: T.metano, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.metano, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.metano, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Calorpropi: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la energía?"], [T.mil, "menos luz"], [T.interior, "su propio calor interior"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "1.000x", x: 750, y: 1000, s: 112, d: T.mil, mov: "crece", txt: true, color: C.white },
        { e: "🔥", x: 540, y: 1290, s: 150, d: T.interior, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.interior, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.interior+0.8, texto: "🔵 vientos supersónicos" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
