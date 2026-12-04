import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pantallatactil/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Pantalla táctil capacitiva: bajo el vidrio hay una rejilla de electrodos transparentes con carga; el dedo, conductor, altera la capacitancia en los cruces cercanos. El controlador la mide cientos de veces por segundo y calcula la posición. Guantes de lana o uñas no conducen; una salchicha sí.
export const T = {
  celular: 1.82, // celular
  dedo: 3.27, // dedo
  guantes: 4.84, // guantes
  final: 6.62, // final
  objeto: 7.42, // objeto
  cocina: 7.86, // cocina
  bajo: 9.82, // Bajo
  vidrio: 10.11, // vidrio
  rejilla: 10.84, // rejilla
  invisible: 11.20, // invisible
  conductoras: 12.22, // conductoras
  carga: 13.74, // carga
  cuerpo: 15.02, // cuerpo
  conduce: 15.86, // conduce
  cuando: 17.24, // Cuando
  acercas: 17.53, // acercas
  roba: 18.47, // roba
  justo: 20.07, // justo
  telefono: 21.60, // teléfono
  mide: 22.11, // mide
  cruce: 23.27, // cruce
  cientos: 24.44, // cientos
  calcula: 26.11, // calcula
  guante: 28.66, // guante
  lana: 29.02, // lana
  pantalla: 30.62, // pantalla
  yp: 32.24, // ¿Y
  salchicha: 33.74, // salchicha
  eso: 35.89, // eso
  fin: 37.24, // FIN
};

const FONDO = "#16202E";
const P: Pieza[] = [
  { e: "📱", x: 540, y: 1060, s: 300 },
  { e: "👆", x: 760, y: 1220, s: 160, mov: "late" },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.celular], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.celular, T.bajo], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "📱", x: 540, y: 1060, s: 200, d: T.celular },
        { e: "👆", x: 760, y: 1200, s: 120, d: T.dedo, mov: "late" },
        { e: "🧤", x: 320, y: 1260, s: 120, d: T.guantes },
        { e: "❌", x: 320, y: 1260, s: 140, d: T.guantes+0.3 },
      ]}
      bucle={{ d: T.final, hasta: T.bajo, texto: "qué objeto de la cocina también funciona: al final" }}
    />
  );
};

export const Rejilla: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.bajo, T.cuerpo], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.bajo, "bajo el vidrio hay una rejilla"], [T.invisible, "invisible de líneas conductoras"], [T.carga, "con una pequeña carga eléctrica"]]}
      piezas={[
        { e: "#", x: 540, y: 1080, s: 340, d: T.rejilla, mov: "crece", txt: true, color: C.cyan },
        { e: "⚡", x: 800, y: 900, s: 110, d: T.carga, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.carga, x: 540, y: 1080, color: C.cyan, r: 260 }]}
    />
  );
};

export const Roba: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cuerpo, T.telefono], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cuerpo, "tu cuerpo también conduce electricidad"], [T.acercas, "cuando acercas el dedo"], [T.roba, "roba un poquito de carga"], [T.justo, "justo en ese punto"]]}
      piezas={[
        { e: "🧍", x: 300, y: 1080, s: 180, d: T.cuerpo },
        { e: "#", x: 680, y: 1120, s: 260, d: T.acercas, txt: true, color: C.cyan },
        { e: "👆", x: 680, y: 940, s: 140, d: T.acercas, mov: "cae" },
        { e: "⚡", x: 680, y: 1120, s: 100, d: T.roba, mov: "sube" },
      ]}
      fx={[{ k: "onda", d: T.justo, x: 680, y: 1120, color: C.yellow }]}
    />
  );
};

export const Calcula: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.telefono, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.telefono, "el teléfono mide el cambio"], [T.cruce, "en cada cruce de la rejilla"], [T.cientos, "cientos de veces por segundo"], [T.calcula, "y calcula dónde está el dedo"], [T.lana, "un guante de lana no conduce"], [T.pantalla, "la pantalla no lo nota"]]}
      piezas={[
        { e: "🧮", x: 340, y: 1000, s: 140, d: T.calcula },
        { e: "📍", x: 740, y: 1000, s: 140, d: T.calcula+0.4, mov: "cae" },
        { e: "🧤", x: 540, y: 1280, s: 140, d: T.guante },
        { e: "🚫", x: 540, y: 1280, s: 160, d: T.pantalla },
      ]}
    />
  );
};

export const Salchicha: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el objeto de la cocina?"], [T.salchicha, "una salchicha conduce como un dedo"]]}
      piezas={[
        { e: "🌭", x: 400, y: 1080, s: 220, d: T.salchicha, mov: "late" },
        { e: "📱", x: 740, y: 1080, s: 200, d: T.salchicha+0.3 },
        { e: "✅", x: 740, y: 1300, s: 120, d: T.salchicha+0.8, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.salchicha+0.8, x: 740, y: 1080, color: C.yellow }]}
      tarjeta={{ d: T.salchicha+1.4, texto: "🌭 agua y sal: conduce como tu piel" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
