import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/tiburonnadar/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  algunos: 2.40, // Algunos
  quietos: 4.22, // quietos
  final: 6.11, // final
  branquias: 10.04, // branquias
  oxigeno: 13.31, // oxígeno
  bombean: 14.95, // bombean
  blanco: 17.16, // blanco
  abierta: 21.16, // abierta
  asfixian: 24.07, // asfixian
  nodriza: 26.11, // nodriza
  yp: 29.53, // ¿Y
  reposo: 32.80, // reposo
  corrientes: 34.91, // corrientes
  eso: 37.16, // eso
  fin: 39.85, // FIN
};

const FONDO = "#1A2430";
const P: Pieza[] = [
  { e: "🦈", x: 540, y: 1060, s: 300 },
  { e: "🌊", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.algunos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Nuncaquiet: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.algunos, T.branquias], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🦈", x: 330, y: 1080, s: 170, d: T.algunos, mov: "late" },
        { e: "🚫", x: 750, y: 1080, s: 170, d: T.quietos },
      ]}
      bucle={{ d: T.final, hasta: T.branquias, texto: "cómo descansan: al final" }}
    />
  );
};

export const E1Branquias: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.branquias, T.blanco], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.branquias, "respiran con branquias"], [T.oxigeno, "sacan el oxígeno del agua"], [T.bombean, "muchos la bombean con la boca"]]}
      piezas={[
        { e: "🐟", x: 330, y: 1000, s: 150, d: T.branquias, mov: "flota" },
        { e: "💨", x: 750, y: 1000, s: 150, d: T.oxigeno, mov: "crece" },
        { e: "👄", x: 540, y: 1290, s: 150, d: T.bombean, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.bombean, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Ventilacio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.blanco, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.blanco, "el blanco o el mako"], [T.abierta, "nadan con la boca abierta"], [T.asfixian, "si paran, se asfixian"], [T.nodriza, "el nodriza sí puede parar"]]}
      piezas={[
        { e: "🦈", x: 330, y: 1000, s: 135, d: T.blanco, mov: "sube" },
        { e: "😮", x: 750, y: 1000, s: 135, d: T.abierta, mov: "izq" },
        { e: "⚠️", x: 330, y: 1290, s: 135, d: T.asfixian, mov: "der" },
        { e: "🪨", x: 750, y: 1290, s: 135, d: T.nodriza, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.nodriza, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.nodriza, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Descansoen: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y cómo descansan?"], [T.reposo, "reposan mientras nadan"], [T.corrientes, "o se quedan en corrientes"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "😴", x: 750, y: 1000, s: 150, d: T.reposo },
        { e: "🌊", x: 540, y: 1290, s: 150, d: T.corrientes, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.corrientes, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.corrientes+0.8, texto: "🦈 respirar = nadar" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
