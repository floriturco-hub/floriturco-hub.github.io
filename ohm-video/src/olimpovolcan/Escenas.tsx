import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/olimpovolcan/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  tierra: 2.62, // Tierra
  everest: 4.51, // Everest
  final: 5.53, // final
  olimpo: 8.62, // Olimpo
  veintidos: 10.84, // veintidós
  tres: 12.98, // tres
  polonia: 15.86, // Polonia
  placas: 18.58, // placas
  punto: 23.31, // punto
  gravedad: 25.53, // gravedad
  yp: 29.96, // ¿Y
  laderas: 31.42, // laderas
  horizonte: 33.42, // horizonte
  llanura: 36.62, // llanura
  eso: 37.53, // eso
  fin: 40.07, // FIN
};

const FONDO = "#2A160E";
const P: Pieza[] = [
  { e: "🌋", x: 540, y: 1060, s: 300 },
  { e: "🔴", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.tierra], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Noenlatier: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.tierra, T.olimpo], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🌍", x: 330, y: 1080, s: 170, d: T.tierra, mov: "late" },
        { e: "🏔️", x: 750, y: 1080, s: 170, d: T.everest },
      ]}
      bucle={{ d: T.final, hasta: T.olimpo, texto: "qué verías en su cumbre: al final" }}
    />
  );
};

export const E1Monteolimp: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.olimpo, T.placas], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.olimpo, "el Monte Olimpo"], [T.veintidos, "veintidós kilómetros"], [T.tres, "casi tres veces el Everest"], [T.polonia, "tan ancha como Polonia"]]}
      piezas={[
        { e: "🔴", x: 330, y: 1000, s: 135, d: T.olimpo, mov: "flota" },
        { e: "22 km", x: 750, y: 1000, s: 101, d: T.veintidos, mov: "crece", txt: true, color: C.yellow },
        { e: "3x", x: 330, y: 1290, s: 101, d: T.tres, mov: "crece", txt: true, color: C.yellow },
        { e: "🇵🇱", x: 750, y: 1290, s: 135, d: T.polonia, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.polonia, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Sinplacas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.placas, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.placas, "no hay placas tectónicas"], [T.punto, "por el mismo punto"], [T.gravedad, "la gravedad es más débil"]]}
      piezas={[
        { e: "🧩", x: 330, y: 1000, s: 150, d: T.placas, mov: "izq" },
        { e: "📍", x: 750, y: 1000, s: 150, d: T.punto, mov: "der" },
        { e: "🪶", x: 540, y: 1290, s: 150, d: T.gravedad, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.gravedad, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.gravedad, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Unallanura: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y desde la cumbre?"], [T.laderas, "sus laderas"], [T.horizonte, "el horizonte"], [T.llanura, "una llanura"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "⛰️", x: 750, y: 1000, s: 135, d: T.laderas },
        { e: "🌅", x: 330, y: 1290, s: 135, d: T.horizonte, mov: "flota" },
        { e: "🏜️", x: 750, y: 1290, s: 135, d: T.llanura, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.llanura, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.llanura+0.8, texto: "🔴 un gigante en Marte" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
