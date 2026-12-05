import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/gladiadorescebada/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  carnivoros: 3.35, // carnívoros
  huesos: 5.31, // huesos
  final: 7.42, // final
  catorce: 10.98, // catorce
  efeso: 15.05, // Éfeso
  cebada: 17.24, // cebada
  hordearii: 21.24, // hordearii
  grasa: 25.02, // grasa
  organos: 26.14, // órganos
  publico: 28.14, // público
  yp: 28.95, // ¿Y
  ceniza: 30.33, // ceniza
  vinagre: 31.93, // vinagre
  calcio: 33.45, // calcio
  eso: 35.64, // eso
  fin: 38.26, // FIN
};

const FONDO = "#2A2216";
const P: Pieza[] = [
  { e: "⚔️", x: 540, y: 1060, s: 300 },
  { e: "🌾", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.carnivoros], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Carnivoros: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.carnivoros, T.catorce], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🍖", x: 330, y: 1080, s: 170, d: T.carnivoros, mov: "late" },
        { e: "🦴", x: 750, y: 1080, s: 170, d: T.huesos },
      ]}
      bucle={{ d: T.final, hasta: T.catorce, texto: "la bebida rara: al final" }}
    />
  );
};

export const E1Efeso: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.catorce, T.hordearii], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.catorce, "en 2014"], [T.efeso, "huesos de Éfeso"], [T.cebada, "comían cebada y legumbres"]]}
      piezas={[
        { e: "🗓️", x: 330, y: 1000, s: 150, d: T.catorce, mov: "flota" },
        { e: "🏛️", x: 750, y: 1000, s: 150, d: T.efeso, mov: "crece" },
        { e: "🌾", x: 540, y: 1290, s: 150, d: T.cebada, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.cebada, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Hombresdec: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.hordearii, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.hordearii, "los llamaban hordearii"], [T.grasa, "la grasa los protegía"], [T.organos, "protegía sus órganos"], [T.publico, "y lucían para el público"]]}
      piezas={[
        { e: "hordearii", x: 330, y: 1000, s: 101, d: T.hordearii, mov: "crece", txt: true, color: C.cyan },
        { e: "🛡️", x: 750, y: 1000, s: 135, d: T.grasa, mov: "izq" },
        { e: "🫀", x: 330, y: 1290, s: 135, d: T.organos, mov: "der" },
        { e: "👥", x: 750, y: 1290, s: 135, d: T.publico, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.publico, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.publico, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Cenizaenvi: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la bebida?"], [T.ceniza, "ceniza de plantas"], [T.vinagre, "en vinagre o agua"], [T.calcio, "rica en calcio"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🪨", x: 750, y: 1000, s: 135, d: T.ceniza },
        { e: "🍶", x: 330, y: 1290, s: 135, d: T.vinagre, mov: "flota" },
        { e: "🦴", x: 750, y: 1290, s: 135, d: T.calcio, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.calcio, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.calcio+0.8, texto: "⚔️ cebada, no carne" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
