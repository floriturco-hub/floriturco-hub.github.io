import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/sapoverrugas/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  generaciones: 2.54, // generaciones
  ninos: 3.64, // niños
  final: 6.73, // final
  virus: 11.42, // virus
  papiloma: 12.65, // papiloma
  duchas: 17.16, // duchas
  sapos: 18.14, // sapos
  mito: 19.86, // mito
  bultos: 23.05, // bultos
  yp: 24.95, // ¿Y
  glandulas: 27.71, // glándulas
  veneno: 28.95, // veneno
  perro: 30.55, // perro
  eso: 36.33, // eso
  fin: 38.62, // FIN
};

const FONDO = "#1E2A16";
const P: Pieza[] = [
  { e: "🐸", x: 540, y: 1060, s: 300 },
  { e: "✋", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.generaciones], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Advertenci: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.generaciones, T.virus], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "👵", x: 330, y: 1080, s: 170, d: T.generaciones, mov: "late" },
        { e: "🧒", x: 750, y: 1080, s: 170, d: T.ninos },
      ]}
      bucle={{ d: T.final, hasta: T.virus, texto: "qué sí tiene de peligroso: al final" }}
    />
  );
};

export const E1Esunvirus: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.virus, T.sapos], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.virus, "las causa un virus"], [T.papiloma, "el virus del papiloma humano"], [T.duchas, "se contagia en duchas"]]}
      piezas={[
        { e: "🦠", x: 330, y: 1000, s: 150, d: T.virus, mov: "flota" },
        { e: "VPH", x: 750, y: 1000, s: 112, d: T.papiloma, mov: "crece", txt: true, color: C.yellow },
        { e: "🚿", x: 540, y: 1290, s: 150, d: T.duchas, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.duchas, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Bultos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.sapos, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.sapos, "los sapos no lo tienen"], [T.mito, "el mito viene de su piel"], [T.bultos, "bultos que parecen verrugas"]]}
      piezas={[
        { e: "🐸", x: 330, y: 1000, s: 150, d: T.sapos, mov: "sube" },
        { e: "💭", x: 750, y: 1000, s: 150, d: T.mito, mov: "izq" },
        { e: "🟤", x: 540, y: 1290, s: 150, d: T.bultos, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.bultos, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.bultos, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elveneno: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y lo peligroso?"], [T.glandulas, "glándulas detrás de los ojos"], [T.veneno, "sueltan veneno"], [T.perro, "un perro puede intoxicarse"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🧪", x: 750, y: 1000, s: 135, d: T.glandulas, mov: "late" },
        { e: "☠️", x: 330, y: 1290, s: 135, d: T.veneno },
        { e: "🐶", x: 750, y: 1290, s: 135, d: T.perro, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.perro, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.perro+0.8, texto: "🐸 veneno sí, verrugas no" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
