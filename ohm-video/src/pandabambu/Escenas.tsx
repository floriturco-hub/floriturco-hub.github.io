import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pandabambu/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Panda gigante: oso con intestino de carnívoro que digiere ~17 % del bambú; come 12-38 kg al día hasta 14 h; metabolismo muy bajo (Nie et al., 2015); pseudogén Tas1r1 (umami); "pulgar" del sesamoideo radial agrandado.
export const T = {
  gigante: 2.69, // gigante
  carnivoro: 5.75, // carnívoro
  final: 6.76, // final
  intestino: 9.16, // intestino
  quinta: 13.09, // quinta
  kilos: 16.29, // kilos
  catorce: 17.96, // catorce
  ahorra: 19.64, // ahorra
  pequeno: 24.95, // pequeño
  umami: 27.34, // umami
  apetitosa: 30.69, // apetitosa
  yp: 31.64, // ¿Y
  muneca: 33.45, // muñeca
  sexto: 35.71, // sexto
  eso: 37.74, // eso
  fin: 39.93, // FIN
};

const FONDO = "#1A2A1A";
const P: Pieza[] = [
  { e: "🐼", x: 540, y: 1040, s: 320 },
  { e: "🎋", x: 820, y: 1200, s: 160 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.gigante], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.gigante, T.intestino], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🐼", x: 400, y: 1060, s: 240, d: T.gigante, mov: "late" },
        { e: "🐻", x: 760, y: 980, s: 140, d: T.gigante+0.6 },
        { e: "🥩", x: 760, y: 1220, s: 120, d: T.carnivoro, mov: "cae" },
      ]}
      bucle={{ d: T.final, hasta: T.intestino, texto: "el pulgar falso que le ayuda: al final" }}
    />
  );
};

export const Intestino: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.intestino, T.ahorra], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.intestino, "su intestino corto aprovecha poco"], [T.quinta, "menos de una quinta parte del bambú"], [T.kilos, "come de 12 a 38 kilos al día"], [T.catorce, "hasta 14 horas comiendo"]]}
      piezas={[
        { e: "🎋", x: 540, y: 1000, s: 200, d: T.intestino, mov: "late" },
        { e: "1/5", x: 820, y: 900, s: 100, d: T.quinta, h: T.kilos, txt: true, color: C.yellow },
        { e: "38 kg", x: 820, y: 900, s: 90, d: T.kilos, mov: "crece", txt: true, color: C.yellow },
        { e: "🕐", x: 540, y: 1260, s: 130, d: T.catorce, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.kilos, x: 820, y: 900, color: C.yellow }]}
    />
  );
};

export const Ahorro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.ahorra, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.ahorra, "ahorra energía todo lo que puede"], [T.pequeno, "gasta como un animal mucho más pequeño"], [T.umami, "perdió el gen del sabor umami"], [T.apetitosa, "la carne no le resulta apetitosa"]]}
      piezas={[
        { e: "🔋", x: 340, y: 1000, s: 140, d: T.ahorra, h: T.umami, mov: "late" },
        { e: "😴", x: 740, y: 1000, s: 140, d: T.ahorra+0.6, h: T.umami },
        { e: "🧬", x: 340, y: 1000, s: 150, d: T.umami, mov: "gira" },
        { e: "🥩", x: 740, y: 1000, s: 140, d: T.apetitosa },
        { e: "❌", x: 740, y: 1000, s: 180, d: T.apetitosa+0.3 },
      ]}
      fx={[{ k: "onda", d: T.umami, x: 340, y: 1000, color: C.cyan }]}
    />
  );
};

export const Pulgar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el pulgar falso?"], [T.muneca, "un hueso de la muñeca creció mucho"], [T.sexto, "funciona como un sexto dedo"]]}
      piezas={[
        { e: "🐾", x: 540, y: 1000, s: 220, d: T.muneca, mov: "late" },
        { e: "6", x: 820, y: 900, s: 140, d: T.sexto, mov: "crece", txt: true, color: C.yellow },
        { e: "🎋", x: 540, y: 1260, s: 140, d: T.sexto+0.6, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.sexto, x: 820, y: 900, color: C.yellow }]}
      tarjeta={{ d: T.sexto+1.4, texto: "🎋 para agarrar el bambú" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
