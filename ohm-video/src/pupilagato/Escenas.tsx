import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pupilagato/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  redondas: 3.06, // redondas
  vertical: 5.24, // vertical
  final: 6.47, // final
  quince: 10.33, // quince
  doscientas: 13.20, // doscientas
  acechan: 17.09, // acechan
  zorros: 19.27, // zorros
  distancias: 21.64, // distancias
  saltar: 22.33, // saltar
  abre: 24.36, // abre
  yp: 27.44, // ¿Y
  horizontales: 30.25, // horizontales
  panoramica: 32.00, // panorámica
  eso: 35.13, // eso
  fin: 37.31, // FIN
};

const FONDO = "#1A2A1E";
const P: Pieza[] = [
  { e: "🐱", x: 540, y: 1060, s: 300 },
  { e: "🐐", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.redondas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Unarendija: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.redondas, T.quince], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "⚫", x: 330, y: 1080, s: 170, d: T.redondas, mov: "late" },
        { e: "🐱", x: 750, y: 1080, s: 170, d: T.vertical },
      ]}
      bucle={{ d: T.final, hasta: T.quince, texto: "la rendija acostada: al final" }}
    />
  );
};

export const E1200especie: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.quince, T.distancias], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.quince, "en 2015"], [T.doscientas, "compararon 200 especies"], [T.acechan, "cazadores que acechan"], [T.zorros, "como gatos y zorros"]]}
      piezas={[
        { e: "🗓️", x: 330, y: 1000, s: 135, d: T.quince, mov: "flota" },
        { e: "200", x: 750, y: 1000, s: 101, d: T.doscientas, mov: "crece", txt: true, color: C.yellow },
        { e: "🐈", x: 330, y: 1290, s: 135, d: T.acechan, mov: "cae" },
        { e: "🦊", x: 750, y: 1290, s: 135, d: T.zorros, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.zorros, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Parasaltar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.distancias, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.distancias, "calculan distancias"], [T.saltar, "para saltar sobre la presa"], [T.abre, "y se abre muchísimo más"]]}
      piezas={[
        { e: "📏", x: 330, y: 1000, s: 150, d: T.distancias, mov: "izq" },
        { e: "🐾", x: 750, y: 1000, s: 150, d: T.saltar, mov: "der" },
        { e: "👁️", x: 540, y: 1290, s: 150, d: T.abre, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.abre, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.abre, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Lascabras: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y las cabras?"], [T.horizontales, "las presas, pupilas horizontales"], [T.panoramica, "vista panorámica"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "➖", x: 750, y: 1000, s: 150, d: T.horizontales },
        { e: "🌄", x: 540, y: 1290, s: 150, d: T.panoramica, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.panoramica, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.panoramica+0.8, texto: "🐱 cazador vertical, presa horizontal" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
