import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/nieveblanca/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  transparente: 2.51, // transparente
  blanquisima: 5.16, // blanquísima
  final: 6.69, // final
  copo: 9.82, // copo
  cristales: 11.46, // cristales
  aire: 14.84, // aire
  rebota: 18.18, // rebota
  miles: 20.76, // miles
  colores: 23.27, // colores
  azucar: 27.05, // azúcar
  yp: 28.61, // ¿Y
  roja: 31.56, // roja
  profundo: 32.87, // profundo
  sobrevive: 33.74, // sobrevive
  eso: 35.05, // eso
  fin: 36.58, // FIN
};

const FONDO = "#1E2630";
const P: Pieza[] = [
  { e: "❄️", x: 540, y: 1060, s: 300 },
  { e: "🧊", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.transparente], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Hielotrans: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.transparente, T.copo], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🧊", x: 330, y: 1080, s: 170, d: T.transparente, mov: "late" },
        { e: "❄️", x: 750, y: 1080, s: 170, d: T.blanquisima },
      ]}
      bucle={{ d: T.final, hasta: T.copo, texto: "por qué se ve azul: al final" }}
    />
  );
};

export const E1Muchoscris: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.copo, T.rebota], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.copo, "un copo de nieve"], [T.cristales, "muchísimos cristales"], [T.aire, "y mucho aire entre ellos"]]}
      piezas={[
        { e: "❄️", x: 330, y: 1000, s: 150, d: T.copo, mov: "flota" },
        { e: "💎", x: 750, y: 1000, s: 150, d: T.cristales, mov: "crece" },
        { e: "💨", x: 540, y: 1290, s: 150, d: T.aire, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.aire, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Milesdereb: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.rebota, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.rebota, "la luz rebota"], [T.miles, "después de miles de rebotes"], [T.colores, "sale con todos los colores"], [T.azucar, "igual que el azúcar"]]}
      piezas={[
        { e: "🎱", x: 330, y: 1000, s: 135, d: T.rebota, mov: "sube" },
        { e: "miles", x: 750, y: 1000, s: 101, d: T.miles, mov: "crece", txt: true, color: C.cyan },
        { e: "🌈", x: 330, y: 1290, s: 135, d: T.colores, mov: "der" },
        { e: "🍬", x: 750, y: 1290, s: 135, d: T.azucar, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.azucar, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.azucar, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Luzazul: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la nieve azul?"], [T.roja, "el hielo absorbe luz roja"], [T.profundo, "en un agujero profundo"], [T.sobrevive, "solo sobrevive el azul"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🔴", x: 750, y: 1000, s: 135, d: T.roja },
        { e: "🕳️", x: 330, y: 1290, s: 135, d: T.profundo, mov: "flota" },
        { e: "🔵", x: 750, y: 1290, s: 135, d: T.sobrevive, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.sobrevive, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.sobrevive+0.8, texto: "❄️ miles de espejos diminutos" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
