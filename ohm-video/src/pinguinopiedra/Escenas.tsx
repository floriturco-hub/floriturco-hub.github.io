import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pinguinopiedra/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  lisa: 5.16, // lisa
  hembra: 6.52, // hembra
  final: 7.42, // final
  adelia: 11.56, // Adelia
  ramas: 15.13, // ramas
  deshielo: 19.89, // deshielo
  congelarlos: 21.02, // congelarlos
  valiosa: 23.05, // valiosa
  companero: 26.40, // compañero
  acepta: 27.89, // acepta
  yp: 30.28, // ¿Y
  roban: 32.22, // roban
  vecinos: 33.49, // vecinos
  eso: 35.45, // eso
  fin: 37.38, // FIN
};

const FONDO = "#182430";
const P: Pieza[] = [
  { e: "🐧", x: 540, y: 1060, s: 300 },
  { e: "🪨", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.lisa], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Unregalo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.lisa, T.adelia], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🪨", x: 330, y: 1080, s: 170, d: T.lisa, mov: "late" },
        { e: "🐧", x: 750, y: 1080, s: 170, d: T.hembra },
      ]}
      bucle={{ d: T.final, hasta: T.adelia, texto: "los pingüinos tramposos: al final" }}
    />
  );
};

export const E1Nidosdepie: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.adelia, T.valiosa], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.adelia, "los pingüinos de Adelia"], [T.ramas, "no hay ramas"], [T.deshielo, "el agua del deshielo"], [T.congelarlos, "podría congelarlos"]]}
      piezas={[
        { e: "🐧", x: 330, y: 1000, s: 135, d: T.adelia, mov: "flota" },
        { e: "🌿", x: 750, y: 1000, s: 135, d: T.ramas, mov: "crece" },
        { e: "💧", x: 330, y: 1290, s: 135, d: T.deshielo, mov: "cae" },
        { e: "❄️", x: 750, y: 1290, s: 135, d: T.congelarlos, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.congelarlos, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Unapromesa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.valiosa, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.valiosa, "una piedra valiosa"], [T.companero, "buen compañero"], [T.acepta, "si ella la acepta"]]}
      piezas={[
        { e: "💎", x: 330, y: 1000, s: 150, d: T.valiosa, mov: "izq" },
        { e: "💑", x: 750, y: 1000, s: 150, d: T.companero, mov: "der" },
        { e: "✅", x: 540, y: 1290, s: 150, d: T.acepta, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.acepta, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.acepta, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Ladrones: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y los tramposos?"], [T.roban, "roban piedras"], [T.vecinos, "de los nidos vecinos"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🦹", x: 750, y: 1000, s: 150, d: T.roban },
        { e: "🏠", x: 540, y: 1290, s: 150, d: T.vecinos, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.vecinos, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.vecinos+0.8, texto: "🐧 amor con piedras" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
