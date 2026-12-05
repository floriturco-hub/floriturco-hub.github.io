import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pastarayas/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  aprietas: 1.96, // Aprietas
  franjas: 3.49, // franjas
  final: 6.18, // final
  compartimentos: 8.73, // compartimentos
  fondo: 11.44, // fondo
  blanca: 14.87, // blanca
  pieza: 16.51, // pieza
  agujeros: 16.95, // agujeros
  empuja: 20.80, // empuja
  arrastra: 22.22, // arrastra
  yp: 25.82, // ¿Y
  espesa: 28.07, // espesa
  remolinos: 29.31, // remolinos
  eso: 30.40, // eso
  fin: 32.07, // FIN
};

const FONDO = "#1A2630";
const P: Pieza[] = [
  { e: "🪥", x: 540, y: 1060, s: 300 },
  { e: "🔴", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.aprietas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Franjasper: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.aprietas, T.compartimentos], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🪥", x: 330, y: 1080, s: 170, d: T.aprietas, mov: "late" },
        { e: "🔴", x: 750, y: 1080, s: 170, d: T.franjas },
      ]}
      bucle={{ d: T.final, hasta: T.compartimentos, texto: "por qué no se mezclan: al final" }}
    />
  );
};

export const E1Sincompart: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.compartimentos, T.pieza], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.compartimentos, "no hay compartimentos"], [T.fondo, "se llena por el fondo"], [T.blanca, "luego la blanca"]]}
      piezas={[
        { e: "🚫", x: 330, y: 1000, s: 150, d: T.compartimentos, mov: "flota" },
        { e: "⬇️", x: 750, y: 1000, s: 150, d: T.fondo, mov: "crece" },
        { e: "⚪", x: 540, y: 1290, s: 150, d: T.blanca, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.blanca, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Unapiezaco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.pieza, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.pieza, "una pieza en la boca"], [T.agujeros, "con agujeros pequeños"], [T.empuja, "la blanca empuja"], [T.arrastra, "y arrastra color"]]}
      piezas={[
        { e: "⚙️", x: 330, y: 1000, s: 135, d: T.pieza, mov: "sube" },
        { e: "🕳️", x: 750, y: 1000, s: 135, d: T.agujeros, mov: "izq" },
        { e: "➡️", x: 330, y: 1290, s: 135, d: T.empuja, mov: "der" },
        { e: "🔴", x: 750, y: 1290, s: 135, d: T.arrastra, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.arrastra, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.arrastra, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Espesa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y por qué no se mezclan?"], [T.espesa, "la pasta es espesa"], [T.remolinos, "fluye sin remolinos"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🧴", x: 750, y: 1000, s: 150, d: T.espesa },
        { e: "🚫", x: 540, y: 1290, s: 150, d: T.remolinos, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.remolinos, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.remolinos+0.8, texto: "🪥 un truco de fábrica" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
