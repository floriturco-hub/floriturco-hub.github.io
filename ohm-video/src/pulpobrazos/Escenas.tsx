import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pulpobrazos/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  quinientos: 3.71, // quinientos
  perro: 5.75, // perro
  final: 6.69, // final
  tercios: 11.27, // tercios
  ocho: 14.40, // ocho
  control: 17.24, // control
  saborear: 18.87, // saborear
  agarrar: 21.31, // agarrar
  orden: 24.29, // orden
  detalles: 27.82, // detalles
  yp: 28.70, // ¿Y
  reaccionando: 31.13, // reaccionando
  boca: 35.34, // boca
  eso: 36.00, // eso
  fin: 38.47, // FIN
};

const FONDO = "#2A1A26";
const P: Pieza[] = [
  { e: "🐙", x: 540, y: 1060, s: 300 },
  { e: "🧠", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.quinientos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0500millone: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.quinientos, T.tercios], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "500 M", x: 330, y: 1080, s: 127, d: T.quinientos, mov: "crece", txt: true, color: C.white },
        { e: "🐶", x: 750, y: 1080, s: 170, d: T.perro },
      ]}
      bucle={{ d: T.final, hasta: T.tercios, texto: "qué hace un brazo cortado: al final" }}
    />
  );
};

export const E1Enlosbrazo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.tercios, T.saborear], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.tercios, "dos tercios de sus neuronas"], [T.ocho, "están en sus ocho brazos"], [T.control, "cada brazo tiene su control"]]}
      piezas={[
        { e: "2/3", x: 330, y: 1000, s: 112, d: T.tercios, mov: "crece", txt: true, color: C.yellow },
        { e: "🐙", x: 750, y: 1000, s: 150, d: T.ocho, mov: "crece" },
        { e: "🎛️", x: 540, y: 1290, s: 150, d: T.control, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.control, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Ordenesgen: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.saborear, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.saborear, "saborea con las ventosas"], [T.agarrar, "decide cómo agarrar"], [T.orden, "el cerebro da la orden"], [T.detalles, "los brazos, los detalles"]]}
      piezas={[
        { e: "👅", x: 330, y: 1000, s: 135, d: T.saborear, mov: "sube" },
        { e: "✊", x: 750, y: 1000, s: 135, d: T.agarrar, mov: "izq" },
        { e: "🧠", x: 330, y: 1290, s: 135, d: T.orden, mov: "der" },
        { e: "🔧", x: 750, y: 1290, s: 135, d: T.detalles, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.detalles, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.detalles, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Siguesolo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y un brazo cortado?"], [T.reaccionando, "sigue reaccionando"], [T.boca, "lleva la comida a la boca"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "⚡", x: 750, y: 1000, s: 150, d: T.reaccionando },
        { e: "🍤", x: 540, y: 1290, s: 150, d: T.boca, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.boca, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.boca+0.8, texto: "🐙 9 cerebros en un cuerpo" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
