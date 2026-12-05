import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/murcielagocolgado/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  colgados: 3.78, // colgados
  patas: 4.44, // patas
  final: 6.33, // final
  alas: 9.60, // alas
  despegar: 12.14, // despegar
  caer: 18.55, // caer
  cuevas: 22.04, // cuevas
  energia: 25.86, // energía
  tendones: 27.71, // tendones
  yp: 30.04, // ¿Y
  automatico: 32.00, // automático
  morir: 34.84, // morir
  eso: 35.56, // eso
  fin: 37.74, // FIN
};

const FONDO = "#1E1A2A";
const P: Pieza[] = [
  { e: "🦇", x: 540, y: 1060, s: 300 },
  { e: "🙃", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.colgados], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Cabezaabaj: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.colgados, T.alas], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🦇", x: 330, y: 1080, s: 170, d: T.colgados, mov: "late" },
        { e: "🦶", x: 750, y: 1080, s: 170, d: T.patas },
      ]}
      bucle={{ d: T.final, hasta: T.alas, texto: "qué pasa si muere: al final" }}
    />
  );
};

export const E1Nodespegan: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.alas, T.cuevas], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.alas, "sus alas son geniales"], [T.despegar, "pero no despegan del suelo"], [T.caer, "solo se sueltan y caen"]]}
      piezas={[
        { e: "🪽", x: 330, y: 1000, s: 150, d: T.alas, mov: "flota" },
        { e: "🚫", x: 750, y: 1000, s: 150, d: T.despegar, mov: "crece" },
        { e: "⬇️", x: 540, y: 1290, s: 150, d: T.caer, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.caer, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Sinesfuerz: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cuevas, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cuevas, "se esconden en cuevas"], [T.energia, "no gastan energía"], [T.tendones, "los tendones cierran las garras"]]}
      piezas={[
        { e: "🕳️", x: 330, y: 1000, s: 150, d: T.cuevas, mov: "sube" },
        { e: "🔋", x: 750, y: 1000, s: 150, d: T.energia, mov: "izq" },
        { e: "🪢", x: 540, y: 1290, s: 150, d: T.tendones, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.tendones, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.tendones, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Cierreauto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y uno muerto?"], [T.automatico, "el cierre es automático"], [T.morir, "sigue colgado al morir"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🔒", x: 750, y: 1000, s: 150, d: T.automatico, mov: "late" },
        { e: "💀", x: 540, y: 1290, s: 150, d: T.morir },
      ]}
      fx={[{ k: "destello", d: T.morir, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.morir+0.8, texto: "🦇 dormir = colgarse" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
