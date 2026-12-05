import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/elefanteorejas/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  africano: 3.64, // africano
  metros: 5.53, // metros
  final: 6.98, // final
  calor: 13.09, // calor
  finas: 15.78, // finas
  vasos: 17.16, // vasos
  abanicarlas: 19.56, // abanicarlas
  enfria: 20.84, // enfría
  grados: 28.00, // grados
  asustar: 30.91, // asustar
  yp: 31.78, // ¿Y
  selvas: 33.31, // selvas
  radiadores: 36.66, // radiadores
  eso: 38.26, // eso
  fin: 40.80, // FIN
};

const FONDO = "#2A2218";
const P: Pieza[] = [
  { e: "🐘", x: 540, y: 1060, s: 300 },
  { e: "👂", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.africano], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Orejasenor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.africano, T.calor], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🌍", x: 330, y: 1080, s: 170, d: T.africano, mov: "late" },
        { e: "2 metros", x: 750, y: 1080, s: 127, d: T.metros, mov: "crece", txt: true, color: C.white },
      ]}
      bucle={{ d: T.final, hasta: T.calor, texto: "por qué el asiático las tiene pequeñas: al final" }}
    />
  );
};

export const E1Demasiadoc: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.calor, T.abanicarlas], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.calor, "produce muchísimo calor"], [T.finas, "son finas"], [T.vasos, "llenas de vasos sanguíneos"]]}
      piezas={[
        { e: "🔥", x: 330, y: 1000, s: 150, d: T.calor, mov: "flota" },
        { e: "📄", x: 750, y: 1000, s: 150, d: T.finas, mov: "crece" },
        { e: "🩸", x: 540, y: 1290, s: 150, d: T.vasos, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.vasos, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Abanicos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.abanicarlas, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.abanicarlas, "al abanicarlas"], [T.enfria, "el aire enfría la sangre"], [T.grados, "baja varios grados"], [T.asustar, "también para asustar"]]}
      piezas={[
        { e: "🪭", x: 330, y: 1000, s: 135, d: T.abanicarlas, mov: "sube" },
        { e: "❄️", x: 750, y: 1000, s: 135, d: T.enfria, mov: "izq" },
        { e: "🌡️", x: 330, y: 1290, s: 135, d: T.grados, mov: "der" },
        { e: "😠", x: 750, y: 1290, s: 135, d: T.asustar, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.asustar, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.asustar, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Radiadores: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el asiático?"], [T.selvas, "vive en selvas con sombra"], [T.radiadores, "radiadores más pequeños"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🌳", x: 750, y: 1000, s: 150, d: T.selvas },
        { e: "📻", x: 540, y: 1290, s: 150, d: T.radiadores, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.radiadores, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.radiadores+0.8, texto: "🐘 aire acondicionado con orejas" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
