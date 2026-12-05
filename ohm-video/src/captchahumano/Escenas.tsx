import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/captchahumano/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  marcas: 2.47, // Marcas
  nada: 5.27, // nada
  final: 6.25, // final
  clic: 10.91, // clic
  raton: 12.80, // ratón
  temblores: 15.86, // temblores
  recta: 18.69, // recta
  historial: 21.60, // historial
  cookies: 22.33, // cookies
  imagenes: 26.91, // imágenes
  yp: 27.78, // ¿Y
  semaforos: 31.13, // semáforos
  inteligencia: 33.31, // inteligencia
  libros: 35.31, // libros
  eso: 36.22, // eso
  fin: 38.47, // FIN
};

const FONDO = "#1E1E26";
const P: Pieza[] = [
  { e: "🤖", x: 540, y: 1060, s: 300 },
  { e: "✅", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.marcas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Nosoyunrob: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.marcas, T.clic], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "☑️", x: 330, y: 1080, s: 170, d: T.marcas, mov: "late" },
        { e: "🤷", x: 750, y: 1080, s: 170, d: T.nada },
      ]}
      bucle={{ d: T.final, hasta: T.clic, texto: "para quién trabajabas: al final" }}
    />
  );
};

export const E1Turaton: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.clic, T.historial], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.clic, "no solo mira el clic"], [T.raton, "analiza tu ratón"], [T.temblores, "los humanos temblamos"], [T.recta, "los robots van en línea recta"]]}
      piezas={[
        { e: "🖱️", x: 330, y: 1000, s: 135, d: T.clic, mov: "flota" },
        { e: "🐭", x: 750, y: 1000, s: 135, d: T.raton, mov: "crece" },
        { e: "〰️", x: 330, y: 1290, s: 135, d: T.temblores, mov: "cae" },
        { e: "📏", x: 750, y: 1290, s: 135, d: T.recta, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.recta, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Tuhistoria: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.historial, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.historial, "revisa tu historial"], [T.cookies, "las cookies"], [T.imagenes, "si duda, te pone imágenes"]]}
      piezas={[
        { e: "📜", x: 330, y: 1000, s: 150, d: T.historial, mov: "izq" },
        { e: "🍪", x: 750, y: 1000, s: 150, d: T.cookies, mov: "der" },
        { e: "🖼️", x: 540, y: 1290, s: 150, d: T.imagenes, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.imagenes, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.imagenes, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Trabajogra: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y para quién trabajabas?"], [T.semaforos, "reconocías semáforos"], [T.inteligencia, "para entrenar a la IA"], [T.libros, "y digitalizar libros"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🚦", x: 750, y: 1000, s: 135, d: T.semaforos },
        { e: "🤖", x: 330, y: 1290, s: 135, d: T.inteligencia, mov: "flota" },
        { e: "📚", x: 750, y: 1290, s: 135, d: T.libros, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.libros, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.libros+0.8, texto: "🤖 tu ratón te delata" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
