import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cangurobebe/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  metros: 4.58, // metros
  cucharilla: 6.54, // cucharilla
  final: 7.78, // final
  mes: 12.22, // mes
  ciego: 13.38, // ciego
  gominola: 15.53, // gominola
  gramo: 17.31, // gramo
  trepa: 18.76, // trepa
  bolsa: 20.36, // bolsa
  pezon: 24.33, // pezón
  seis: 25.45, // seis
  yp: 26.98, // ¿Y
  grande: 29.89, // grande
  diminuta: 31.60, // diminuta
  distinta: 33.82, // distinta
  eso: 35.93, // eso
  fin: 38.04, // FIN
};

const FONDO = "#2A2016";
const P: Pieza[] = [
  { e: "🦘", x: 540, y: 1060, s: 300 },
  { e: "🍬", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.metros], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Enunacucha: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.metros, T.mes], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "📏", x: 330, y: 1080, s: 170, d: T.metros, mov: "late" },
        { e: "🥄", x: 750, y: 1080, s: 170, d: T.cucharilla },
      ]}
      bucle={{ d: T.final, hasta: T.mes, texto: "el truco de la madre: al final" }}
    />
  );
};

export const E1Unagominol: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.mes, T.trepa], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.mes, "tras un mes"], [T.ciego, "ciego y sin pelo"], [T.gominola, "del tamaño de una gominola"], [T.gramo, "menos de un gramo"]]}
      piezas={[
        { e: "🗓️", x: 330, y: 1000, s: 135, d: T.mes, mov: "flota" },
        { e: "🙈", x: 750, y: 1000, s: 135, d: T.ciego, mov: "crece" },
        { e: "🍬", x: 330, y: 1290, s: 135, d: T.gominola, mov: "cae" },
        { e: "1 g", x: 750, y: 1290, s: 101, d: T.gramo, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.gramo, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Trepasolo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.trepa, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.trepa, "trepa por el pelo"], [T.bolsa, "hasta la bolsa"], [T.pezon, "se engancha a un pezón"], [T.seis, "seis meses"]]}
      piezas={[
        { e: "🧗", x: 330, y: 1000, s: 135, d: T.trepa, mov: "izq" },
        { e: "👜", x: 750, y: 1000, s: 135, d: T.bolsa, mov: "der" },
        { e: "🍼", x: 330, y: 1290, s: 135, d: T.pezon, mov: "gira" },
        { e: "6 meses", x: 750, y: 1290, s: 101, d: T.seis, mov: "crece", txt: true, color: C.cyan },
      ]}
      fx={[{ k: "destello", d: T.seis, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.seis, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Dosleches: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el truco?"], [T.grande, "una cría grande fuera"], [T.diminuta, "y otra diminuta dentro"], [T.distinta, "leche distinta"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🦘", x: 750, y: 1000, s: 135, d: T.grande, mov: "flota" },
        { e: "🍬", x: 330, y: 1290, s: 135, d: T.diminuta, mov: "crece" },
        { e: "🍼", x: 750, y: 1290, s: 135, d: T.distinta, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.distinta, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.distinta+0.8, texto: "🦘 de gominola a 2 metros" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
