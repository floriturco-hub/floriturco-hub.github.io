import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/aguilavista/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  conejo: 3.75, // conejo
  hierba: 4.87, // hierba
  final: 5.96, // final
  cabeza: 11.67, // cabeza
  doble: 13.96, // doble
  fovea: 18.55, // fóvea
  zoom: 21.02, // zoom
  lado: 25.27, // lado
  nitido: 27.42, // nítido
  yp: 28.48, // ¿Y
  periodico: 30.69, // periódico
  cancha: 32.29, // cancha
  eso: 33.67, // eso
  fin: 35.49, // FIN
};

const FONDO = "#1A2430";
const P: Pieza[] = [
  { e: "🦅", x: 540, y: 1060, s: 300 },
  { e: "🔭", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.conejo], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Desdeelcie: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.conejo, T.cabeza], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🐇", x: 330, y: 1080, s: 170, d: T.conejo, mov: "late" },
        { e: "🌾", x: 750, y: 1080, s: 170, d: T.hierba },
      ]}
      bucle={{ d: T.final, hasta: T.cabeza, texto: "qué podría leer: al final" }}
    />
  );
};

export const E1Ojosenorme: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cabeza, T.zoom], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cabeza, "una cabeza más pequeña"], [T.doble, "el doble de células"], [T.fovea, "la fóvea"]]}
      piezas={[
        { e: "🦅", x: 330, y: 1000, s: 150, d: T.cabeza, mov: "flota" },
        { e: "✖️", x: 750, y: 1000, s: 150, d: T.doble, mov: "crece" },
        { e: "🔍", x: 540, y: 1290, s: 150, d: T.fovea, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.fovea, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Doszooms: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.zoom, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.zoom, "como un zoom"], [T.lado, "de frente y de lado"], [T.nitido, "cuatro veces más nítido"]]}
      piezas={[
        { e: "🔭", x: 330, y: 1000, s: 150, d: T.zoom, mov: "sube" },
        { e: "↔️", x: 750, y: 1000, s: 150, d: T.lado, mov: "izq" },
        { e: "4x", x: 540, y: 1290, s: 112, d: T.nitido, mov: "crece", txt: true, color: C.cyan },
      ]}
      fx={[{ k: "destello", d: T.nitido, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.nitido, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Untitular: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y qué podría leer?"], [T.periodico, "un periódico"], [T.cancha, "una cancha de fútbol"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "📰", x: 750, y: 1000, s: 150, d: T.periodico, mov: "late" },
        { e: "⚽", x: 540, y: 1290, s: 150, d: T.cancha },
      ]}
      fx={[{ k: "destello", d: T.cancha, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.cancha+0.8, texto: "🦅 un zoom con plumas" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
