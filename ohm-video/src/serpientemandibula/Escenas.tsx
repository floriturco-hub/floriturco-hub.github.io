import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/serpientemandibula/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  piton: 2.98, // pitón
  ancho: 5.56, // ancho
  final: 7.05, // final
  mito: 11.05, // mito
  mitades: 15.86, // mitades
  ligamentos: 17.53, // ligamentos
  costillas: 19.60, // costillas
  piel: 21.75, // piel
  lado: 24.76, // lado
  caminara: 26.51, // caminara
  yp: 28.07, // ¿Y
  traquea: 29.78, // tráquea
  buceo: 31.89, // buceo
  eso: 32.80, // eso
  fin: 35.20, // FIN
};

const FONDO = "#1E2A16";
const P: Pieza[] = [
  { e: "🐍", x: 540, y: 1060, s: 300 },
  { e: "🥚", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.piton], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Masancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.piton, T.mito], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🐍", x: 330, y: 1080, s: 170, d: T.piton, mov: "late" },
        { e: "↔️", x: 750, y: 1080, s: 170, d: T.ancho },
      ]}
      bucle={{ d: T.final, hasta: T.mito, texto: "cómo respira mientras traga: al final" }}
    />
  );
};

export const E1Nosedesenc: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.mito, T.costillas], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.mito, "es un mito"], [T.mitades, "las dos mitades se separan"], [T.ligamentos, "ligamentos elásticos"]]}
      piezas={[
        { e: "💭", x: 330, y: 1000, s: 150, d: T.mito, mov: "flota" },
        { e: "✂️", x: 750, y: 1000, s: 150, d: T.mitades, mov: "crece" },
        { e: "🪢", x: 540, y: 1290, s: 150, d: T.ligamentos, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.ligamentos, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Cuerpoelas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.costillas, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.costillas, "costillas abiertas"], [T.piel, "su piel se estira"], [T.lado, "muerde de un lado y del otro"], [T.caminara, "como si caminara"]]}
      piezas={[
        { e: "🦴", x: 330, y: 1000, s: 135, d: T.costillas, mov: "sube" },
        { e: "🐍", x: 750, y: 1000, s: 135, d: T.piel, mov: "izq" },
        { e: "↔️", x: 330, y: 1290, s: 135, d: T.lado, mov: "der" },
        { e: "🚶", x: 750, y: 1290, s: 135, d: T.caminara, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.caminara, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.caminara, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Unesnorque: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y cómo respira?"], [T.traquea, "saca la tráquea"], [T.buceo, "como un tubo de buceo"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🫁", x: 750, y: 1000, s: 150, d: T.traquea },
        { e: "🤿", x: 540, y: 1290, s: 150, d: T.buceo, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.buceo, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.buceo+0.8, texto: "🐍 mandíbula en dos mitades" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
