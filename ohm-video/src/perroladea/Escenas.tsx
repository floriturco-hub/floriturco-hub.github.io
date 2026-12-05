import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/perroladea/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  aguda: 2.84, // aguda
  inclina: 4.07, // inclina
  final: 6.18, // final
  ideas: 9.09, // ideas
  sonido: 12.00, // sonido
  oreja: 13.16, // oreja
  hocico: 15.49, // hocico
  boca: 18.47, // boca
  veintidos: 20.25, // veintidós
  yp: 23.13, // ¿Y
  juguetes: 25.75, // juguetes
  atencion: 30.18, // atención
  eso: 32.22, // eso
  fin: 33.89, // FIN
};

const FONDO = "#2A2218";
const P: Pieza[] = [
  { e: "🐶", x: 540, y: 1060, s: 300 },
  { e: "❓", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.aguda], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Vozaguda: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.aguda, T.ideas], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🗣️", x: 330, y: 1080, s: 170, d: T.aguda, mov: "late" },
        { e: "🐶", x: 750, y: 1080, s: 170, d: T.inclina },
      ]}
      bucle={{ d: T.final, hasta: T.ideas, texto: "qué perros lo hacen más: al final" }}
    />
  );
};

export const E1Ubicarelso: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.ideas, T.hocico], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.ideas, "hay varias ideas"], [T.sonido, "ubicar de dónde viene el sonido"], [T.oreja, "moviendo una oreja"]]}
      piezas={[
        { e: "💡", x: 330, y: 1000, s: 150, d: T.ideas, mov: "flota" },
        { e: "🔊", x: 750, y: 1000, s: 150, d: T.sonido, mov: "crece" },
        { e: "👂", x: 540, y: 1290, s: 150, d: T.oreja, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.oreja, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Vertelacar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.hocico, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.hocico, "su hocico le tapa tu cara"], [T.boca, "al inclinarse te ve la boca"], [T.veintidos, "un estudio de 2022"]]}
      piezas={[
        { e: "🐽", x: 330, y: 1000, s: 150, d: T.hocico, mov: "sube" },
        { e: "👄", x: 750, y: 1000, s: 150, d: T.boca, mov: "izq" },
        { e: "🗓️", x: 540, y: 1290, s: 150, d: T.veintidos, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.veintidos, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.veintidos, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Prestanate: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y qué perros?"], [T.juguetes, "los que sabían muchos juguetes"], [T.atencion, "lo hacen cuando prestan atención"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🧸", x: 750, y: 1000, s: 150, d: T.juguetes, mov: "late" },
        { e: "🎯", x: 540, y: 1290, s: 150, d: T.atencion },
      ]}
      fx={[{ k: "destello", d: T.atencion, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.atencion+0.8, texto: "🐶 ladea cuando reconoce algo" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
