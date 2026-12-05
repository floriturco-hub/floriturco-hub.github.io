import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pestanas/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  mamiferos: 2.59, // mamíferos
  largo: 4.14, // largo
  final: 5.53, // final
  quince: 8.14, // quince
  veintidos: 10.44, // veintidós
  erizo: 11.93, // erizo
  jirafa: 12.58, // jirafa
  tercio: 14.65, // tercio
  tunel: 16.29, // túnel
  frena: 19.38, // frena
  polvo: 22.40, // polvo
  lagrimas: 23.13, // lágrimas
  yp: 25.24, // ¿Y
  largas: 27.31, // largas
  secan: 29.38, // secan
  eso: 30.40, // eso
  fin: 32.66, // FIN
};

const FONDO = "#2A1E24";
const P: Pieza[] = [
  { e: "👁️", x: 540, y: 1060, s: 300 },
  { e: "💨", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.mamiferos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Elmismolar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.mamiferos, T.quince], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🦒", x: 330, y: 1080, s: 170, d: T.mamiferos, mov: "late" },
        { e: "📏", x: 750, y: 1080, s: 170, d: T.largo },
      ]}
      bucle={{ d: T.final, hasta: T.quince, texto: "qué pasa con las postizas: al final" }}
    />
  );
};

export const E1Untercio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.quince, T.tunel], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.quince, "en 2015"], [T.veintidos, "veintidós especies"], [T.erizo, "del erizo"], [T.jirafa, "a la jirafa"], [T.tercio, "un tercio del ojo"]]}
      piezas={[
        { e: "📅", x: 290, y: 1000, s: 120, d: T.quince, mov: "flota" },
        { e: "22", x: 540, y: 1000, s: 90, d: T.veintidos, mov: "crece", txt: true, color: C.yellow },
        { e: "🦔", x: 790, y: 1000, s: 120, d: T.erizo, mov: "cae" },
        { e: "🦒", x: 400, y: 1290, s: 120, d: T.jirafa, mov: "sube" },
        { e: "1/3", x: 680, y: 1290, s: 90, d: T.tercio, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.tercio, x: 680, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Tuneldevie: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.tunel, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.tunel, "un túnel de viento"], [T.frena, "el aire se frena"], [T.polvo, "la mitad de polvo"], [T.lagrimas, "las lágrimas"]]}
      piezas={[
        { e: "💨", x: 330, y: 1000, s: 135, d: T.tunel, mov: "der" },
        { e: "🛑", x: 750, y: 1000, s: 135, d: T.frena, mov: "gira" },
        { e: "🌫️", x: 330, y: 1290, s: 135, d: T.polvo, mov: "late" },
        { e: "💧", x: 750, y: 1290, s: 135, d: T.lagrimas },
      ]}
      fx={[{ k: "destello", d: T.lagrimas, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.lagrimas, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Laspostiza: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y las postizas?"], [T.largas, "demasiado largas"], [T.secan, "lo secan más"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "📏", x: 750, y: 1000, s: 150, d: T.largas, mov: "crece" },
        { e: "🏜️", x: 540, y: 1290, s: 150, d: T.secan, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.secan, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.secan+0.8, texto: "👁️ el largo justo" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
