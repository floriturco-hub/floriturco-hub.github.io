import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/avionblanco/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Los aviones se pintan de blanco porque refleja la radiación solar (menos calentamiento en tierra), deja ver grietas, fugas de aceite y golpes en las inspecciones, y facilita revender o alquilar el avión cambiando solo el logo. La pintura de un avión grande pesa cientos de kilos; más de 500 kg en uno de gran tamaño.
export const T = {
  todos: 2.40, // todos
  pintados: 4.11, // pintados
  final: 5.75, // final
  pesa: 6.91, // pesa
  razon: 9.24, // razón
  refleja: 11.42, // refleja
  estacionado: 13.31, // estacionado
  calienta: 15.13, // calienta
  dentro: 16.51, // dentro
  ademas: 17.96, // Además
  facilmente: 19.49, // fácilmente
  grietas: 20.25, // grietas
  aceite: 21.56, // aceite
  golpes: 22.33, // golpes
  revisar: 24.00, // revisar
  vender: 26.04, // vender
  alquilar: 26.55, // alquilar
  cambiar: 29.24, // cambiar
  yp: 30.40, // ¿Y
  pintura: 31.56, // pintura
  grande: 32.36, // grande
  cientos: 33.38, // cientos
  quinientos: 35.05, // quinientos
  tamano: 36.51, // tamaño
  eso: 37.49, // eso
  fin: 39.13, // FIN
};

const FONDO = "#16263A";
const P: Pieza[] = [
  { e: "✈️", x: 540, y: 1060, s: 320 },
  { e: "⚪", x: 820, y: 860, s: 110 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.todos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.todos, T.razon], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "✈️", x: 300, y: 1000, s: 130, d: T.todos },
        { e: "✈️", x: 540, y: 1100, s: 150, d: T.todos+0.3 },
        { e: "✈️", x: 780, y: 1000, s: 130, d: T.todos+0.6 },
        { e: "🎨", x: 540, y: 1320, s: 120, d: T.pintados },
      ]}
      bucle={{ d: T.final, hasta: T.razon, texto: "cuánto pesa la pintura de un avión: al final" }}
    />
  );
};

export const Calor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.razon, T.ademas], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.razon, "primera razón: el calor"], [T.refleja, "el blanco refleja el sol"], [T.estacionado, "un avión en la pista"], [T.calienta, "se calienta mucho menos"], [T.dentro, "dentro y fuera"]]}
      piezas={[
        { e: "☀️", x: 340, y: 920, s: 150, d: T.refleja, mov: "gira" },
        { e: "↩️", x: 540, y: 1000, s: 100, d: T.refleja+0.3 },
        { e: "✈️", x: 680, y: 1160, s: 190, d: T.estacionado },
        { e: "🌡️", x: 340, y: 1320, s: 110, d: T.calienta, mov: "cae" },
      ]}
      fx={[{ k: "rayo", d: T.refleja, x: 540, y: 1000, color: C.yellow }]}
    />
  );
};

export const Grietas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.ademas, T.vender], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.ademas, "además, en blanco se ven fácilmente"], [T.grietas, "grietas"], [T.aceite, "manchas de aceite"], [T.golpes, "y golpes"], [T.revisar, "clave para revisar la seguridad"]]}
      piezas={[
        { e: "🔍", x: 540, y: 960, s: 140, d: T.facilmente },
        { e: "⚡", x: 300, y: 1180, s: 110, d: T.grietas },
        { e: "🛢️", x: 540, y: 1180, s: 110, d: T.aceite },
        { e: "💥", x: 780, y: 1180, s: 110, d: T.golpes },
        { e: "✅", x: 540, y: 1360, s: 110, d: T.revisar },
      ]}
    />
  );
};

export const Logo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.vender, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.vender, "es fácil vender o alquilar"], [T.alquilar, "un avión blanco a otra aerolínea"], [T.cambiar, "solo hay que cambiar el logo"]]}
      piezas={[
        { e: "✈️", x: 540, y: 1060, s: 220, d: T.vender },
        { e: "💰", x: 300, y: 1300, s: 110, d: T.vender+0.3 },
        { e: "🔄", x: 780, y: 1300, s: 120, d: T.cambiar, mov: "gira" },
      ]}
    />
  );
};

export const Peso: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el peso?"], [T.pintura, "la pintura de un avión grande"], [T.cientos, "puede pesar cientos de kilos"], [T.quinientos, "más de 500 en uno de gran tamaño"]]}
      piezas={[
        { e: "🎨", x: 340, y: 1060, s: 160, d: T.pintura },
        { e: "⚖️", x: 740, y: 1060, s: 170, d: T.cientos, mov: "late" },
        { e: "+500 kg", x: 540, y: 1300, s: 100, d: T.quinientos, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.quinientos, x: 540, y: 1300, color: C.yellow }]}
      tarjeta={{ d: T.tamano+0.6, texto: "⛽ más peso, más combustible" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
