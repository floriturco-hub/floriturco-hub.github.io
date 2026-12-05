import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pezvolador/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  agua: 3.64, // agua
  pajaros: 5.46, // pájaros
  final: 6.47, // final
  voladores: 9.53, // voladores
  atunes: 10.84, // atunes
  sesenta: 14.36, // sesenta
  aletas: 17.34, // aletas
  cola: 20.00, // cola
  saltos: 25.24, // saltos
  papel: 28.39, // papel
  yp: 28.97, // ¿Y
  japones: 30.84, // japonés
  cuarenta: 32.51, // cuarenta
  eso: 34.47, // eso
  fin: 36.22, // FIN
};

const FONDO = "#142430";
const P: Pieza[] = [
  { e: "🐟", x: 540, y: 1060, s: 300 },
  { e: "🪽", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.agua], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Sobrelasol: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.agua, T.voladores], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🌊", x: 330, y: 1080, s: 170, d: T.agua, mov: "late" },
        { e: "🐦", x: 750, y: 1080, s: 170, d: T.pajaros },
      ]}
      bucle={{ d: T.final, hasta: T.voladores, texto: "el récord en el aire: al final" }}
    />
  );
};

export const E1Lahuida: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.voladores, T.aletas], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.voladores, "los peces voladores"], [T.atunes, "de atunes y delfines"], [T.sesenta, "sesenta kilómetros por hora"]]}
      piezas={[
        { e: "🐟", x: 330, y: 1000, s: 150, d: T.voladores, mov: "flota" },
        { e: "🐟", x: 750, y: 1000, s: 150, d: T.atunes, mov: "crece" },
        { e: "60 km/h", x: 540, y: 1290, s: 112, d: T.sesenta, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.sesenta, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Planear: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.aletas, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.aletas, "aletas como alas"], [T.cola, "con la cola"], [T.saltos, "varios saltos"], [T.papel, "como un avión de papel"]]}
      piezas={[
        { e: "🪽", x: 330, y: 1000, s: 135, d: T.aletas, mov: "sube" },
        { e: "🐟", x: 750, y: 1000, s: 135, d: T.cola, mov: "izq" },
        { e: "🦘", x: 330, y: 1290, s: 135, d: T.saltos, mov: "der" },
        { e: "✈️", x: 750, y: 1290, s: 135, d: T.papel, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.papel, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.papel, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Cuarentase: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el récord?"], [T.japones, "un equipo japonés"], [T.cuarenta, "cuarenta y cinco segundos"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "📺", x: 750, y: 1000, s: 150, d: T.japones },
        { e: "45 s", x: 540, y: 1290, s: 112, d: T.cuarenta, mov: "crece", txt: true, color: C.white },
      ]}
      fx={[{ k: "destello", d: T.cuarenta, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.cuarenta+0.8, texto: "🐟 peces con alas" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
