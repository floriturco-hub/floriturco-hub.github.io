import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/tenedorescandalo/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  mil: 2.98, // mil
  pecaminoso: 6.47, // pecaminoso
  final: 7.93, // final
  princesa: 9.24, // princesa
  dux: 14.91, // dux
  oro: 17.96, // oro
  manos: 20.29, // manos
  horrorizados: 21.24, // horrorizados
  dedos: 23.34, // dedos
  yp: 24.95, // ¿Y
  castigo: 28.73, // castigo
  siglos: 31.82, // siglos
  eso: 34.04, // eso
  fin: 36.44, // FIN
};

const FONDO = "#2A2018";
const P: Pieza[] = [
  { e: "🍴", x: 540, y: 1060, s: 300 },
  { e: "😱", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.mil], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Casipecado: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.mil, T.princesa], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "1000 años", x: 330, y: 1080, s: 127, d: T.mil, mov: "crece", txt: true, color: C.white },
        { e: "😇", x: 750, y: 1080, s: 170, d: T.pecaminoso },
      ]}
      bucle={{ d: T.final, hasta: T.princesa, texto: "qué le pasó a la princesa: al final" }}
    />
  );
};

export const E1Laboda: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.princesa, T.manos], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.princesa, "una princesa bizantina"], [T.dux, "se casó con el hijo del dux"], [T.oro, "comió con un tenedor de oro"]]}
      piezas={[
        { e: "👸", x: 330, y: 1000, s: 150, d: T.princesa, mov: "flota" },
        { e: "🏛️", x: 750, y: 1000, s: 150, d: T.dux, mov: "crece" },
        { e: "🍴", x: 540, y: 1290, s: 150, d: T.oro, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.oro, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Horror: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.manos, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.manos, "los venecianos comían con las manos"], [T.horrorizados, "quedaron horrorizados"], [T.dedos, "«Dios nos dio dedos»"]]}
      piezas={[
        { e: "✋", x: 330, y: 1000, s: 150, d: T.manos, mov: "sube" },
        { e: "😱", x: 750, y: 1000, s: 150, d: T.horrorizados, mov: "izq" },
        { e: "🖐️", x: 540, y: 1290, s: 150, d: T.dedos, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.dedos, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.dedos, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Castigodiv: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y qué le pasó?"], [T.castigo, "dijeron que era un castigo"], [T.siglos, "el tenedor tardó siglos"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "⚡", x: 750, y: 1000, s: 150, d: T.castigo, mov: "late" },
        { e: "⏳", x: 540, y: 1290, s: 150, d: T.siglos },
      ]}
      fx={[{ k: "destello", d: T.siglos, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.siglos+0.8, texto: "🍴 de escándalo a cubierto" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
