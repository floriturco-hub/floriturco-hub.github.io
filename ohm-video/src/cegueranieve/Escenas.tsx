import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cegueranieve/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  montanistas: 1.96, // Montañistas
  soleado: 6.18, // soleado
  final: 7.20, // final
  refleja: 11.35, // refleja
  ochenta: 12.07, // ochenta
  doble: 14.76, // doble
  cornea: 17.82, // córnea
  arena: 23.31, // arena
  nubla: 25.09, // nubla
  yp: 28.22, // ¿Y
  hueso: 30.04, // hueso
  rendija: 31.34, // rendija
  eso: 34.55, // eso
  fin: 36.44, // FIN
};

const FONDO = "#1E2A30";
const P: Pieza[] = [
  { e: "❄️", x: 540, y: 1060, s: 300 },
  { e: "🕶️", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.montanistas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Ciegospord: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.montanistas, T.refleja], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🧗", x: 330, y: 1080, s: 170, d: T.montanistas, mov: "late" },
        { e: "☀️", x: 750, y: 1080, s: 170, d: T.soleado },
      ]}
      bucle={{ d: T.final, hasta: T.refleja, texto: "el truco de los inuit: al final" }}
    />
  );
};

export const E1Reflejaelu: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.refleja, T.cornea], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.refleja, "la nieve refleja la luz UV"], [T.ochenta, "hasta el 80 %"], [T.doble, "casi el doble de dosis"]]}
      piezas={[
        { e: "🪞", x: 330, y: 1000, s: 150, d: T.refleja, mov: "flota" },
        { e: "80 %", x: 750, y: 1000, s: 112, d: T.ochenta, mov: "crece", txt: true, color: C.yellow },
        { e: "x2", x: 540, y: 1290, s: 112, d: T.doble, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.doble, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Corneaquem: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cornea, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cornea, "quema la córnea"], [T.arena, "sientes arena en los ojos"], [T.nubla, "y la vista se nubla"]]}
      piezas={[
        { e: "👁️", x: 330, y: 1000, s: 150, d: T.cornea, mov: "sube" },
        { e: "🏜️", x: 750, y: 1000, s: 150, d: T.arena, mov: "izq" },
        { e: "🌫️", x: 540, y: 1290, s: 150, d: T.nubla, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.nubla, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.nubla, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Gafasderen: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y los inuit?"], [T.hueso, "gafas de hueso o madera"], [T.rendija, "con una rendija finita"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🦴", x: 750, y: 1000, s: 150, d: T.hueso, mov: "late" },
        { e: "➖", x: 540, y: 1290, s: 150, d: T.rendija },
      ]}
      fx={[{ k: "destello", d: T.rendija, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.rendija+0.8, texto: "❄️ quemadura solar en el ojo" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
