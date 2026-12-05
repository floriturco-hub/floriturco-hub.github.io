import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/nieveroja/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  montanas: 2.54, // montañas
  jugo: 7.49, // jugo
  final: 8.40, // final
  alga: 10.54, // alga
  invierno: 12.95, // invierno
  deshielo: 15.16, // deshielo
  pigmento: 20.51, // pigmento
  protector: 21.75, // protector
  calor: 24.47, // calor
  glaciares: 30.62, // glaciares
  yp: 31.59, // ¿Y
  dulce: 33.89, // dulce
  sandia: 34.98, // sandía
  eso: 37.89, // eso
  fin: 39.27, // FIN
};

const FONDO = "#2A1418";
const P: Pieza[] = [
  { e: "🏔️", x: 540, y: 1060, s: 300 },
  { e: "🍉", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.montanas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Nieverosa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.montanas, T.alga], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🏔️", x: 330, y: 1080, s: 170, d: T.montanas, mov: "late" },
        { e: "🧃", x: 750, y: 1080, s: 170, d: T.jugo },
      ]}
      bucle={{ d: T.final, hasta: T.alga, texto: "a qué huele: al final" }}
    />
  );
};

export const E1Unalga: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.alga, T.pigmento], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.alga, "un alga microscópica"], [T.invierno, "en invierno duerme"], [T.deshielo, "con el deshielo"]]}
      piezas={[
        { e: "🦠", x: 330, y: 1000, s: 150, d: T.alga, mov: "flota" },
        { e: "❄️", x: 750, y: 1000, s: 150, d: T.invierno, mov: "crece" },
        { e: "💧", x: 540, y: 1290, s: 150, d: T.deshielo, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.deshielo, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Protectors: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.pigmento, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.pigmento, "un pigmento rojo"], [T.protector, "como un protector solar"], [T.calor, "absorbe más calor"], [T.glaciares, "el deshielo de los glaciares"]]}
      piezas={[
        { e: "🔴", x: 330, y: 1000, s: 135, d: T.pigmento, mov: "sube" },
        { e: "🧴", x: 750, y: 1000, s: 135, d: T.protector, mov: "izq" },
        { e: "🔥", x: 330, y: 1290, s: 135, d: T.calor, mov: "der" },
        { e: "🧊", x: 750, y: 1290, s: 135, d: T.glaciares, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.glaciares, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.glaciares, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Nievesandi: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el olor?"], [T.dulce, "un aroma dulce"], [T.sandia, "parecido a la sandía"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🍬", x: 750, y: 1000, s: 150, d: T.dulce },
        { e: "🍉", x: 540, y: 1290, s: 150, d: T.sandia, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.sandia, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.sandia+0.8, texto: "🍉 nieve que huele a sandía" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
