import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/uranolado/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  peonzas: 3.71, // peonzas
  lado: 6.73, // lado
  final: 7.56, // final
  eje: 10.07, // eje
  noventa: 11.35, // noventa
  polos: 13.02, // polos
  miles: 18.18, // miles
  objeto: 19.78, // objeto
  tumbaron: 23.71, // tumbaron
  anillos: 24.73, // anillos
  yp: 29.09, // ¿Y
  ochenta: 30.80, // ochenta
  cuarenta: 34.76, // cuarenta
  noche: 37.09, // noche
  eso: 37.82, // eso
  fin: 39.56, // FIN
};

const FONDO = "#102430";
const P: Pieza[] = [
  { e: "🪐", x: 540, y: 1060, s: 300 },
  { e: "↪️", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.peonzas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Ruedadelad: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.peonzas, T.eje], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🌀", x: 330, y: 1080, s: 170, d: T.peonzas, mov: "late" },
        { e: "↪️", x: 750, y: 1080, s: 170, d: T.lado },
      ]}
      bucle={{ d: T.final, hasta: T.eje, texto: "cuánto dura un verano: al final" }}
    />
  );
};

export const E198grados: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.eje, T.miles], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.eje, "su eje está inclinado"], [T.noventa, "unos 98 grados"], [T.polos, "sus polos apuntan al Sol"]]}
      piezas={[
        { e: "📐", x: 330, y: 1000, s: 150, d: T.eje, mov: "flota" },
        { e: "98°", x: 750, y: 1000, s: 112, d: T.noventa, mov: "crece", txt: true, color: C.yellow },
        { e: "🧭", x: 540, y: 1290, s: 150, d: T.polos, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.polos, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Unchoque: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.miles, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.miles, "hace miles de millones de años"], [T.objeto, "un objeto del tamaño de la Tierra"], [T.tumbaron, "chocó y lo tumbó"], [T.anillos, "sus anillos también giran de lado"]]}
      piezas={[
        { e: "⏳", x: 330, y: 1000, s: 135, d: T.miles, mov: "sube" },
        { e: "🌍", x: 750, y: 1000, s: 135, d: T.objeto, mov: "izq" },
        { e: "💥", x: 330, y: 1290, s: 135, d: T.tumbaron, mov: "der" },
        { e: "💍", x: 750, y: 1290, s: 135, d: T.anillos, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.anillos, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.anillos, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E342anosdedi: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el verano?"], [T.ochenta, "un año dura 84 años"], [T.cuarenta, "42 años de día"], [T.noche, "y 42 de noche"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "84 años", x: 750, y: 1000, s: 101, d: T.ochenta, mov: "crece", txt: true, color: C.white },
        { e: "☀️", x: 330, y: 1290, s: 135, d: T.cuarenta, mov: "flota" },
        { e: "🌑", x: 750, y: 1290, s: 135, d: T.noche, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.noche, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.noche+0.8, texto: "🪐 el planeta tumbado" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
