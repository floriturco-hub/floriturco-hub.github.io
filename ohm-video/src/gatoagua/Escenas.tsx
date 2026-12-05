import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/gatoagua/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  banar: 2.54, // bañar
  aranazos: 4.44, // arañazos
  final: 5.67, // final
  montes: 10.76, // montés
  secas: 12.69, // secas
  nadar: 15.38, // nadar
  pelaje: 16.80, // pelaje
  pesa: 19.38, // pesa
  calor: 22.47, // calor
  olfato: 24.58, // olfato
  yp: 28.51, // ¿Y
  turco: 30.25, // turco
  chapotear: 34.69, // chapotear
  eso: 35.82, // eso
  fin: 37.60, // FIN
};

const FONDO = "#1A2230";
const P: Pieza[] = [
  { e: "🐱", x: 540, y: 1060, s: 300 },
  { e: "🚿", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.banar], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Aranazos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.banar, T.montes], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🛁", x: 330, y: 1080, s: 170, d: T.banar, mov: "late" },
        { e: "😾", x: 750, y: 1080, s: 170, d: T.aranazos },
      ]}
      bucle={{ d: T.final, hasta: T.montes, texto: "el gato que nada: al final" }}
    />
  );
};

export const E1Deldesiert: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.montes, T.pelaje], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.montes, "viene del gato montés africano"], [T.secas, "de zonas secas"], [T.nadar, "nunca tuvo que nadar"]]}
      piezas={[
        { e: "🐈", x: 330, y: 1000, s: 150, d: T.montes, mov: "flota" },
        { e: "🏜️", x: 750, y: 1000, s: 150, d: T.secas, mov: "crece" },
        { e: "🚫", x: 540, y: 1290, s: 150, d: T.nadar, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.nadar, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Pelajeempa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.pelaje, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.pelaje, "su pelaje no repele el agua"], [T.pesa, "se empapa y pesa"], [T.calor, "pierde calor y agilidad"], [T.olfato, "y el jabón le huele raro"]]}
      piezas={[
        { e: "🐱", x: 330, y: 1000, s: 135, d: T.pelaje, mov: "sube" },
        { e: "⚖️", x: 750, y: 1000, s: 135, d: T.pesa, mov: "izq" },
        { e: "🥶", x: 330, y: 1290, s: 135, d: T.calor, mov: "der" },
        { e: "👃", x: 750, y: 1290, s: 135, d: T.olfato, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.olfato, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.olfato, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elvanturco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la raza nadadora?"], [T.turco, "el Van turco"], [T.chapotear, "le encanta chapotear"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🇹🇷", x: 750, y: 1000, s: 150, d: T.turco },
        { e: "🏊", x: 540, y: 1290, s: 150, d: T.chapotear, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.chapotear, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.chapotear+0.8, texto: "🐱 pelaje que casi no se moja" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
