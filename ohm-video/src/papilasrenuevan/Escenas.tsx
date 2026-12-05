import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/papilasrenuevan/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  dias: 4.07, // días
  aspera: 6.07, // áspera
  final: 6.98, // final
  calor: 10.26, // calor
  papilas: 13.46, // papilas
  receptores: 15.78, // receptores
  apagados: 19.20, // apagados
  lija: 21.13, // lija
  curan: 25.09, // curan
  yp: 25.82, // ¿Y
  catorce: 28.62, // catorce
  semanas: 30.40, // semanas
  eso: 32.62, // eso
  fin: 34.69, // FIN
};

const FONDO = "#2E1A1E";
const P: Pieza[] = [
  { e: "👅", x: 540, y: 1060, s: 300 },
  { e: "🔥", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.dias], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Lenguaquem: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.dias, T.calor], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🗓️", x: 330, y: 1080, s: 170, d: T.dias, mov: "late" },
        { e: "🪵", x: 750, y: 1080, s: 170, d: T.aspera },
      ]}
      bucle={{ d: T.final, hasta: T.calor, texto: "cada cuánto se renueva: al final" }}
    />
  );
};

export const E1Papilasdan: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.calor, T.apagados], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.calor, "el calor daña las células"], [T.papilas, "y las papilas"], [T.receptores, "donde están los receptores"]]}
      piezas={[
        { e: "🔥", x: 330, y: 1000, s: 150, d: T.calor, mov: "flota" },
        { e: "👅", x: 750, y: 1000, s: 150, d: T.papilas, mov: "crece" },
        { e: "🍭", x: 540, y: 1290, s: 150, d: T.receptores, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.receptores, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Saboresapa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.apagados, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.apagados, "los sabores llegan apagados"], [T.lija, "la sientes como lija"], [T.curan, "pero se cura muy rápido"]]}
      piezas={[
        { e: "🔇", x: 330, y: 1000, s: 150, d: T.apagados, mov: "sube" },
        { e: "🪵", x: 750, y: 1000, s: 150, d: T.lija, mov: "izq" },
        { e: "🩹", x: 540, y: 1290, s: 150, d: T.curan, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.curan, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.curan, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Celulasnue: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y las células del gusto?"], [T.catorce, "se renuevan en 10 a 14 días"], [T.semanas, "en dos semanas, sabor normal"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "10-14 días", x: 750, y: 1000, s: 112, d: T.catorce, mov: "crece", txt: true, color: C.white },
        { e: "😋", x: 540, y: 1290, s: 150, d: T.semanas },
      ]}
      fx={[{ k: "destello", d: T.semanas, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.semanas+0.8, texto: "👅 papilas nuevas cada 2 semanas" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
