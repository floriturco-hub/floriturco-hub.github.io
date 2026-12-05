import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/tiburonelectrico/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  arena: 3.49, // arena
  encuentra: 6.44, // encuentra
  final: 7.42, // final
  hocico: 10.76, // hocico
  poros: 12.80, // poros
  gel: 13.74, // gel
  lorenzini: 15.78, // Lorenzini
  corazon: 18.76, // corazón
  corriente: 20.87, // corriente
  millonesima: 24.87, // millonésima
  ataque: 28.66, // ataque
  yp: 30.69, // ¿Y
  confunde: 31.82, // confunde
  anzuelos: 34.22, // anzuelos
  eso: 36.22, // eso
  fin: 38.62, // FIN
};

const FONDO = "#14222A";
const P: Pieza[] = [
  { e: "🦈", x: 540, y: 1060, s: 300 },
  { e: "⚡", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.arena], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Escondido: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.arena, T.hocico], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🏖️", x: 330, y: 1080, s: 170, d: T.arena, mov: "late" },
        { e: "🦈", x: 750, y: 1080, s: 170, d: T.encuentra },
      ]}
      bucle={{ d: T.final, hasta: T.hocico, texto: "qué pasa con un imán: al final" }}
    />
  );
};

export const E1Porosconge: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.hocico, T.corazon], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.hocico, "en el hocico"], [T.poros, "cientos de poros"], [T.gel, "un gel especial"], [T.lorenzini, "ampollas de Lorenzini"]]}
      piezas={[
        { e: "👃", x: 330, y: 1000, s: 135, d: T.hocico, mov: "flota" },
        { e: "🕳️", x: 750, y: 1000, s: 135, d: T.poros, mov: "crece" },
        { e: "🫧", x: 330, y: 1290, s: 135, d: T.gel, mov: "cae" },
        { e: "🔬", x: 750, y: 1290, s: 135, d: T.lorenzini, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.lorenzini, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Unlatidoel: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.corazon, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.corazon, "el corazón de un pez"], [T.corriente, "una corriente diminuta"], [T.millonesima, "de voltio"], [T.ataque, "al final del ataque"]]}
      piezas={[
        { e: "❤️", x: 330, y: 1000, s: 135, d: T.corazon, mov: "izq" },
        { e: "⚡", x: 750, y: 1000, s: 135, d: T.corriente, mov: "der" },
        { e: "0,000001 V", x: 330, y: 1290, s: 101, d: T.millonesima, mov: "crece", txt: true, color: C.cyan },
        { e: "🦈", x: 750, y: 1290, s: 135, d: T.ataque, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.ataque, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.ataque, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Eliman: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el imán?"], [T.confunde, "los confunde"], [T.anzuelos, "en anzuelos"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🧲", x: 750, y: 1000, s: 150, d: T.confunde, mov: "flota" },
        { e: "🪝", x: 540, y: 1290, s: 150, d: T.anzuelos, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.anzuelos, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.anzuelos+0.8, texto: "🦈 un sexto sentido eléctrico" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
