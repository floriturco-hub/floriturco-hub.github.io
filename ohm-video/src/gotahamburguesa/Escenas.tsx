import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/gotahamburguesa/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  emojis: 3.20, // emojis
  punta: 4.91, // punta
  final: 6.18, // final
  pequena: 9.67, // pequeña
  tension: 10.36, // tensión
  esfera: 13.38, // esfera
  aplasta: 17.02, // aplasta
  plana: 18.62, // plana
  hamburguesa: 20.58, // hamburguesa
  grifo: 23.93, // grifo
  yp: 24.66, // ¿Y
  cuatro: 26.76, // cuatro
  paracaidas: 29.09, // paracaídas
  rompe: 30.04, // rompe
  eso: 32.00, // eso
  fin: 34.40, // FIN
};

const FONDO = "#1A2430";
const P: Pieza[] = [
  { e: "💧", x: 540, y: 1060, s: 300 },
  { e: "🍔", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.emojis], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Puntaarrib: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.emojis, T.pequena], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "💧", x: 330, y: 1080, s: 170, d: T.emojis, mov: "late" },
        { e: "🔺", x: 750, y: 1080, s: 170, d: T.punta },
      ]}
      bucle={{ d: T.final, hasta: T.pequena, texto: "qué pasa si crece demasiado: al final" }}
    />
  );
};

export const E1Unaesfera: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.pequena, T.aplasta], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.pequena, "mientras es pequeña"], [T.tension, "la tensión superficial"], [T.esfera, "la mantiene redonda"]]}
      piezas={[
        { e: "🔵", x: 330, y: 1000, s: 150, d: T.pequena, mov: "flota" },
        { e: "🫧", x: 750, y: 1000, s: 150, d: T.tension, mov: "crece" },
        { e: "⚪", x: 540, y: 1290, s: 150, d: T.esfera, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.esfera, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Pandehambu: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.aplasta, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.aplasta, "el aire la aplasta"], [T.plana, "con la base plana"], [T.hamburguesa, "como un pan de hamburguesa"], [T.grifo, "la lágrima, solo en el grifo"]]}
      piezas={[
        { e: "⬇️", x: 330, y: 1000, s: 135, d: T.aplasta, mov: "sube" },
        { e: "➖", x: 750, y: 1000, s: 135, d: T.plana, mov: "izq" },
        { e: "🍔", x: 330, y: 1290, s: 135, d: T.hamburguesa, mov: "der" },
        { e: "🚰", x: 750, y: 1290, s: 135, d: T.grifo, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.grifo, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.grifo, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Paracaidas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y si crece demasiado?"], [T.cuatro, "pasados 4 milímetros"], [T.paracaidas, "se abolla como un paracaídas"], [T.rompe, "y se rompe"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "4 mm", x: 750, y: 1000, s: 101, d: T.cuatro, mov: "crece", txt: true, color: C.white },
        { e: "🪂", x: 330, y: 1290, s: 135, d: T.paracaidas, mov: "flota" },
        { e: "💥", x: 750, y: 1290, s: 135, d: T.rompe, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.rompe, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.rompe+0.8, texto: "💧 hamburguesa, no lágrima" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
