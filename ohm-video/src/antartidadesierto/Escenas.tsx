import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/antartidadesierto/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  sahara: 2.33, // Sahara
  famoso: 3.64, // famoso
  final: 4.66, // final
  antartida: 9.31, // Antártida
  arena: 12.51, // arena
  doscientos: 15.13, // doscientos
  interior: 17.67, // interior
  nieve: 21.96, // nieve
  catorce: 23.13, // catorce
  australia: 26.44, // Australia
  yp: 27.05, // ¿Y
  valles: 28.80, // Valles
  vientos: 30.44, // vientos
  dos: 34.11, // dos
  eso: 35.74, // eso
  fin: 38.11, // FIN
};

const FONDO = "#182430";
const P: Pieza[] = [
  { e: "🧊", x: 540, y: 1060, s: 300 },
  { e: "🏜️", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.sahara], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Noeselsaha: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.sahara, T.antartida], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🐪", x: 330, y: 1080, s: 170, d: T.sahara, mov: "late" },
        { e: "⭐", x: 750, y: 1080, s: 170, d: T.famoso },
      ]}
      bucle={{ d: T.final, hasta: T.antartida, texto: "el lugar sin lluvia: al final" }}
    />
  );
};

export const E1Pocalluvia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.antartida, T.interior], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.antartida, "es la Antártida"], [T.arena, "ni por la arena"], [T.doscientos, "menos de doscientos cincuenta"]]}
      piezas={[
        { e: "🧊", x: 330, y: 1000, s: 150, d: T.antartida, mov: "flota" },
        { e: "🏜️", x: 750, y: 1000, s: 150, d: T.arena, mov: "crece" },
        { e: "250 mm", x: 540, y: 1290, s: 112, d: T.doscientos, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.doscientos, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Elmasgrand: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.interior, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.interior, "en el interior"], [T.nieve, "en forma de nieve"], [T.catorce, "de km²"], [T.australia, "el doble que Australia"]]}
      piezas={[
        { e: "❄️", x: 330, y: 1000, s: 135, d: T.interior, mov: "sube" },
        { e: "🌨️", x: 750, y: 1000, s: 135, d: T.nieve, mov: "izq" },
        { e: "14 millones", x: 330, y: 1290, s: 101, d: T.catorce, mov: "crece", txt: true, color: C.cyan },
        { e: "🇦🇺", x: 750, y: 1290, s: 135, d: T.australia, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.australia, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.australia, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Vallesseco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el lugar sin lluvia?"], [T.valles, "los Valles Secos"], [T.vientos, "vientos muy fuertes"], [T.dos, "de años"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🏔️", x: 750, y: 1000, s: 135, d: T.valles },
        { e: "💨", x: 330, y: 1290, s: 135, d: T.vientos, mov: "flota" },
        { e: "2 millones", x: 750, y: 1290, s: 101, d: T.dos, mov: "crece", txt: true, color: C.white },
      ]}
      fx={[{ k: "destello", d: T.dos, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.dos+0.8, texto: "🧊 un desierto de hielo" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
