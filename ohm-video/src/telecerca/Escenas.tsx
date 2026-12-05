import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/telecerca/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  vida: 2.62, // vida
  ciego: 5.42, // ciego
  final: 6.18, // final
  dana: 9.31, // daña
  cansar: 10.54, // cansar
  parpadeas: 11.71, // parpadeas
  descansar: 14.04, // descansar
  ninos: 15.13, // niños
  senal: 21.75, // señal
  miopia: 22.18, // miopía
  yp: 24.02, // ¿Y
  sesenta: 25.38, // sesenta
  rayos: 27.86, // rayos
  distancia: 30.33, // distancia
  eso: 31.27, // eso
  fin: 33.74, // FIN
};

const FONDO = "#1A1E2A";
const P: Pieza[] = [
  { e: "📺", x: 540, y: 1060, s: 300 },
  { e: "👀", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.vida], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Tequedaras: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.vida, T.dana], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "👵", x: 330, y: 1080, s: 170, d: T.vida, mov: "late" },
        { e: "🙈", x: 750, y: 1080, s: 170, d: T.ciego },
      ]}
      bucle={{ d: T.final, hasta: T.dana, texto: "de dónde salió el miedo: al final" }}
    />
  );
};

export const E1Solocansa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.dana, T.ninos], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.dana, "no daña los ojos"], [T.cansar, "puede cansar la vista"], [T.parpadeas, "parpadeas menos"], [T.descansar, "se pasa al descansar"]]}
      piezas={[
        { e: "🚫", x: 330, y: 1000, s: 135, d: T.dana, mov: "flota" },
        { e: "😩", x: 750, y: 1000, s: 135, d: T.cansar, mov: "crece" },
        { e: "👁️", x: 330, y: 1290, s: 135, d: T.parpadeas, mov: "cae" },
        { e: "😌", x: 750, y: 1290, s: 135, d: T.descansar, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.descansar, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Miopia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.ninos, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.ninos, "los niños enfocan mejor"], [T.senal, "puede ser una señal"], [T.miopia, "de miopía, no la causa"]]}
      piezas={[
        { e: "🧒", x: 330, y: 1000, s: 150, d: T.ninos, mov: "izq" },
        { e: "⚠️", x: 750, y: 1000, s: 150, d: T.senal, mov: "der" },
        { e: "👓", x: 540, y: 1290, s: 150, d: T.miopia, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.miopia, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.miopia, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Rayosx: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el miedo?"], [T.sesenta, "en los años 60"], [T.rayos, "algunos emitían rayos X"], [T.distancia, "y se pidió distancia"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "años 60", x: 750, y: 1000, s: 101, d: T.sesenta, mov: "crece", txt: true, color: C.white },
        { e: "☢️", x: 330, y: 1290, s: 135, d: T.rayos, mov: "flota" },
        { e: "📏", x: 750, y: 1290, s: 135, d: T.distancia, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.distancia, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.distancia+0.8, texto: "📺 cansa, no daña" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
