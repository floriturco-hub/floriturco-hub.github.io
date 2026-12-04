import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/olvidarsuenos/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Olvido de sueños: en REM la noradrenalina está casi apagada y el hipocampo despierta tarde; solo se recuerda al despertar durante o justo después. Truco: no moverse, repasar y anotar.
export const T = {
  despiertas: 1.89, // despiertas
  esfumo: 5.53, // esfumó
  final: 6.54, // final
  rem: 10.76, // rem
  noradrenalina: 11.49, // noradrenalina
  apagada: 15.42, // apagada
  hipocampo: 16.95, // hipocampo
  ultimo: 20.14, // último
  graba: 24.00, // graba
  recuerdas: 24.95, // recuerdas
  yp: 28.36, // ¿Y
  muevas: 30.47, // muevas
  celular: 31.34, // celular
  anotalo: 34.18, // anótalo
  practica: 35.13, // práctica
  eso: 37.31, // eso
  fin: 38.76, // FIN
};

const FONDO = "#141A34";
const P: Pieza[] = [
  { e: "💭", x: 540, y: 1000, s: 340 },
  { e: "😴", x: 540, y: 1240, s: 150 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.despiertas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.despiertas, T.rem], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🤩", x: 540, y: 960, s: 220, d: T.despiertas, h: T.esfumo },
        { e: "💨", x: 540, y: 960, s: 220, d: T.esfumo, mov: "izq" },
        { e: "⏱️", x: 540, y: 1250, s: 120, d: T.despiertas+1.5, mov: "late" },
      ]}
      fx={[{ k: "particulas", d: T.esfumo, x: 540, y: 960, color: C.cyan }]}
      bucle={{ d: T.final, hasta: T.rem, texto: "un truco para recordarlos: al final" }}
    />
  );
};

export const Quimica: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.rem, T.hipocampo], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.rem, "en la fase REM"], [T.noradrenalina, "la noradrenalina, clave para guardar recuerdos"], [T.apagada, "está casi apagada"]]}
      piezas={[
        { e: "🧠", x: 540, y: 1020, s: 280, d: T.rem, mov: "late" },
        { e: "💡", x: 800, y: 860, s: 130, d: T.noradrenalina, h: T.apagada },
        { e: "🔌", x: 800, y: 860, s: 130, d: T.apagada, mov: "cae" },
      ]}
      fx={[{ k: "onda", d: T.rem, x: 540, y: 1020, color: C.purpleLight }, { k: "destello", d: T.noradrenalina, x: 800, y: 860, color: C.yellow }]}
    />
  );
};

export const Hipocampo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.hipocampo, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.hipocampo, "el hipocampo graba la memoria"], [T.ultimo, "es de lo último en despertar"], [T.graba, "el sueño ocurre, pero no se graba"], [T.recuerdas, "solo si despiertas durante o justo después"]]}
      piezas={[
        { e: "🐴", x: 540, y: 1000, s: 220, d: T.hipocampo, mov: "flota" },
        { e: "😪", x: 780, y: 860, s: 110, d: T.ultimo },
        { e: "📼", x: 540, y: 1260, s: 130, d: T.graba, h: T.recuerdas },
        { e: "❌", x: 540, y: 1260, s: 160, d: T.graba+0.4, h: T.recuerdas },
        { e: "⏰", x: 540, y: 1260, s: 130, d: T.recuerdas, mov: "late" },
      ]}
      fx={[{ k: "onda", d: T.graba, x: 540, y: 1260, color: C.red }]}
    />
  );
};

export const Truco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el truco?"], [T.muevas, "no te muevas ni mires el celular"], [T.anotalo, "repásalo con los ojos cerrados y anótalo"]]}
      piezas={[
        { e: "📱", x: 360, y: 1000, s: 180, d: T.celular },
        { e: "🚫", x: 360, y: 1000, s: 240, d: T.celular+0.3 },
        { e: "📝", x: 720, y: 1000, s: 200, d: T.anotalo, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.anotalo, x: 720, y: 1000, color: C.yellow }]}
      tarjeta={{ d: T.practica, texto: "📈 con práctica, recuerdas mucho más" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
