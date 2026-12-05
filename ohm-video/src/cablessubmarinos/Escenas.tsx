import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cablessubmarinos/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  satelites: 3.09, // satélites
  mar: 5.89, // mar
  final: 6.76, // final
  noventa: 9.46, // noventa
  fibra: 13.31, // fibra
  quinientos: 14.91, // quinientos
  veinticinco: 18.11, // veinticinco
  manguera: 21.82, // manguera
  acero: 23.75, // acero
  anclas: 24.47, // anclas
  luz: 26.47, // luz
  yp: 28.10, // ¿Y
  tiburones: 29.24, // tiburones
  kevlar: 32.36, // kevlar
  eso: 33.27, // eso
  fin: 35.71, // FIN
};

const FONDO = "#0E1A2A";
const P: Pieza[] = [
  { e: "🌊", x: 540, y: 1060, s: 300 },
  { e: "🔌", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.satelites], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Nosonsatel: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.satelites, T.noventa], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🛰️", x: 330, y: 1080, s: 170, d: T.satelites, mov: "late" },
        { e: "🌊", x: 750, y: 1080, s: 170, d: T.mar },
      ]}
      bucle={{ d: T.final, hasta: T.noventa, texto: "qué animal los atacaba: al final" }}
    />
  );
};

export const E1Cablesdefi: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.noventa, T.manguera], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.noventa, "más del 95 % de los datos"], [T.fibra, "por cables de fibra óptica"], [T.quinientos, "hay más de 500"], [T.veinticinco, "25 vueltas a la Tierra"]]}
      piezas={[
        { e: "95 %", x: 330, y: 1000, s: 101, d: T.noventa, mov: "crece", txt: true, color: C.yellow },
        { e: "🔌", x: 750, y: 1000, s: 135, d: T.fibra, mov: "crece" },
        { e: "500+", x: 330, y: 1290, s: 101, d: T.quinientos, mov: "crece", txt: true, color: C.yellow },
        { e: "🌍", x: 750, y: 1290, s: 135, d: T.veinticinco, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.veinticinco, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Finoscomom: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.manguera, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.manguera, "finos como una manguera"], [T.acero, "con acero cerca de la costa"], [T.anclas, "contra anclas y redes"], [T.luz, "la luz lleva tus mensajes"]]}
      piezas={[
        { e: "🪢", x: 330, y: 1000, s: 135, d: T.manguera, mov: "izq" },
        { e: "🛡️", x: 750, y: 1000, s: 135, d: T.acero, mov: "der" },
        { e: "⚓", x: 330, y: 1290, s: 135, d: T.anclas, mov: "gira" },
        { e: "💡", x: 750, y: 1290, s: 135, d: T.luz, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.luz, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.luz, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Lostiburon: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el animal?"], [T.tiburones, "tiburones mordían los cables"], [T.kevlar, "se forraron con kevlar"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🦈", x: 750, y: 1000, s: 150, d: T.tiburones, mov: "flota" },
        { e: "🧵", x: 540, y: 1290, s: 150, d: T.kevlar, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.kevlar, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.kevlar+0.8, texto: "🌊 internet vive bajo el mar" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
