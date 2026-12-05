import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/saturnohexagono/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  polo: 2.62, // polo
  tierras: 6.69, // Tierras
  final: 7.71, // final
  voyager: 11.56, // Voyager
  cassini: 14.84, // Cassini
  viento: 18.11, // viento
  trescientos: 19.42, // trescientos
  chorro: 21.75, // chorro
  ondas: 26.44, // ondas
  esquinas: 27.42, // esquinas
  tanque: 29.96, // tanque
  yp: 31.64, // ¿Y
  azul: 32.95, // azul
  dorado: 33.42, // dorado
  verano: 36.29, // verano
  eso: 37.16, // eso
  fin: 39.05, // FIN
};

const FONDO = "#1E1A10";
const P: Pieza[] = [
  { e: "🪐", x: 540, y: 1060, s: 300 },
  { e: "⬡", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.polo], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Seislados: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.polo, T.voyager], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🧭", x: 330, y: 1080, s: 170, d: T.polo, mov: "late" },
        { e: "🌍", x: 750, y: 1080, s: 170, d: T.tierras },
      ]}
      bucle={{ d: T.final, hasta: T.voyager, texto: "de qué color cambió: al final" }}
    />
  );
};

export const E1Lassondas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.voyager, T.chorro], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.voyager, "la sonda Voyager"], [T.cassini, "la sonda Cassini"], [T.viento, "una corriente de viento"]]}
      piezas={[
        { e: "🛰️", x: 330, y: 1000, s: 135, d: T.voyager, mov: "flota" },
        { e: "🛰️", x: 750, y: 1000, s: 135, d: T.cassini, mov: "crece" },
        { e: "💨", x: 330, y: 1290, s: 135, d: T.viento, mov: "cae" },
        { e: "300 km/h", x: 750, y: 1290, s: 101, d: T.trescientos, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.trescientos, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Ondas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.chorro, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.chorro, "un chorro de viento"], [T.ondas, "se forman ondas"], [T.esquinas, "en esquinas"], [T.tanque, "un tanque giratorio"]]}
      piezas={[
        { e: "🌀", x: 330, y: 1000, s: 135, d: T.chorro, mov: "izq" },
        { e: "〰️", x: 750, y: 1000, s: 135, d: T.ondas, mov: "der" },
        { e: "📐", x: 330, y: 1290, s: 135, d: T.esquinas, mov: "gira" },
        { e: "🧪", x: 750, y: 1290, s: 135, d: T.tanque, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.tanque, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.tanque, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Azuladorad: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el color?"], [T.azul, "pasó de azul"], [T.dorado, "a dorado"], [T.verano, "con el verano"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🔵", x: 750, y: 1000, s: 135, d: T.azul, mov: "flota" },
        { e: "🟡", x: 330, y: 1290, s: 135, d: T.dorado, mov: "crece" },
        { e: "☀️", x: 750, y: 1290, s: 135, d: T.verano, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.verano, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.verano+0.8, texto: "🪐 un hexágono de viento" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
