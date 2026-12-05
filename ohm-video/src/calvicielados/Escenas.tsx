import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/calvicielados/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  hombres: 2.84, // hombres
  nuca: 6.69, // nuca
  final: 7.56, // final
  hormona: 12.36, // hormona
  dihidrotestosterona: 13.24, // dihidrotestosterona
  encogiendo: 17.09, // encogiendo
  fino: 19.34, // fino
  coronilla: 22.69, // coronilla
  lados: 25.24, // lados
  yp: 27.20, // ¿Y
  mudan: 28.58, // mudan
  resistentes: 31.64, // resistentes
  eso: 33.53, // eso
  fin: 35.56, // FIN
};

const FONDO = "#26201A";
const P: Pieza[] = [
  { e: "👨‍🦲", x: 540, y: 1060, s: 300 },
  { e: "💈", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.hombres], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Lacorona: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.hombres, T.hormona], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "👨", x: 330, y: 1080, s: 170, d: T.hombres, mov: "late" },
        { e: "💈", x: 750, y: 1080, s: 170, d: T.nuca },
      ]}
      bucle={{ d: T.final, hasta: T.hormona, texto: "por qué funcionan los trasplantes: al final" }}
    />
  );
};

export const E1Unahormona: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.hormona, T.fino], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.hormona, "depende de una hormona"], [T.dihidrotestosterona, "la dihidrotestosterona"], [T.encogiendo, "va encogiendo los folículos"]]}
      piezas={[
        { e: "🧪", x: 330, y: 1000, s: 150, d: T.hormona, mov: "flota" },
        { e: "DHT", x: 750, y: 1000, s: 112, d: T.dihidrotestosterona, mov: "crece", txt: true, color: C.yellow },
        { e: "📉", x: 540, y: 1290, s: 150, d: T.encogiendo, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.encogiendo, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Foliculoss: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.fino, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.fino, "cada pelo sale más fino"], [T.coronilla, "los de arriba son sensibles"], [T.lados, "los de los lados, casi no"]]}
      piezas={[
        { e: "🪡", x: 330, y: 1000, s: 150, d: T.fino, mov: "sube" },
        { e: "👨‍🦲", x: 750, y: 1000, s: 150, d: T.coronilla, mov: "izq" },
        { e: "💈", x: 540, y: 1290, s: 150, d: T.lados, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.lados, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.lados, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Semudan: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y los trasplantes?"], [T.mudan, "se mudan de la nuca a la coronilla"], [T.resistentes, "y siguen resistentes"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🚚", x: 750, y: 1000, s: 150, d: T.mudan, mov: "late" },
        { e: "💪", x: 540, y: 1290, s: 150, d: T.resistentes },
      ]}
      fx={[{ k: "destello", d: T.resistentes, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.resistentes+0.8, texto: "💈 el folículo recuerda de dónde viene" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
