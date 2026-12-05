import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/arcoirislunar/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  sol: 3.42, // sol
  lluvia: 4.51, // lluvia
  final: 5.38, // final
  lunares: 9.60, // lunares
  gotas: 13.09, // gotas
  colores: 16.66, // colores
  llena: 20.07, // llena
  brillante: 23.20, // brillante
  espalda: 25.24, // espalda
  cascada: 27.34, // cascada
  victoria: 29.34, // Victoria
  yp: 31.49, // ¿Y
  bastones: 34.51, // bastones
  camara: 36.80, // cámara
  eso: 38.40, // eso
  fin: 40.36, // FIN
};

const FONDO = "#14142A";
const P: Pieza[] = [
  { e: "🌙", x: 540, y: 1060, s: 300 },
  { e: "🌈", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.sol], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Conelsol: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.sol, T.lunares], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "☀️", x: 330, y: 1080, s: 170, d: T.sol, mov: "late" },
        { e: "🌧️", x: 750, y: 1080, s: 170, d: T.lluvia },
      ]}
      bucle={{ d: T.final, hasta: T.lunares, texto: "por qué parecen blancos: al final" }}
    />
  );
};

export const E1Lunares: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.lunares, T.brillante], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.lunares, "arcoíris lunares"], [T.gotas, "entra en las gotas"], [T.colores, "separada en colores"], [T.llena, "la Luna llena"]]}
      piezas={[
        { e: "🌙", x: 330, y: 1000, s: 135, d: T.lunares, mov: "flota" },
        { e: "💧", x: 750, y: 1000, s: 135, d: T.gotas, mov: "crece" },
        { e: "🌈", x: 330, y: 1290, s: 135, d: T.colores, mov: "cae" },
        { e: "🌕", x: 750, y: 1290, s: 135, d: T.llena, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.llena, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Lascondici: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.brillante, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.brillante, "una Luna brillante"], [T.espalda, "a tu espalda"], [T.cascada, "una cascada"], [T.victoria, "las cataratas Victoria"]]}
      piezas={[
        { e: "✨", x: 330, y: 1000, s: 135, d: T.brillante, mov: "izq" },
        { e: "🔙", x: 750, y: 1000, s: 135, d: T.espalda, mov: "der" },
        { e: "💦", x: 330, y: 1290, s: 135, d: T.cascada, mov: "gira" },
        { e: "🌍", x: 750, y: 1290, s: 135, d: T.victoria, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.victoria, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.victoria, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Blancos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el blanco?"], [T.bastones, "los bastones"], [T.camara, "una cámara sí"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "👁️", x: 750, y: 1000, s: 150, d: T.bastones, mov: "flota" },
        { e: "📷", x: 540, y: 1290, s: 150, d: T.camara, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.camara, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.camara+0.8, texto: "🌙 un arcoíris de luna" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
