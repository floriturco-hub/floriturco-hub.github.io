import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/ovejalana/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  salvajes: 3.38, // salvajes
  crecer: 6.62, // crecer
  final: 7.71, // final
  primavera: 12.44, // primavera
  miles: 14.04, // miles
  muda: 18.18, // muda
  acumula: 20.44, // acumula
  calor: 22.04, // calor
  ver: 23.34, // ver
  unas: 28.11, // uñas
  yp: 29.24, // ¿Y
  australia: 31.27, // Australia
  treinta: 32.58, // treinta
  eso: 35.02, // eso
  fin: 37.09, // FIN
};

const FONDO = "#26241E";
const P: Pieza[] = [
  { e: "🐑", x: 540, y: 1060, s: 300 },
  { e: "✂️", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.salvajes], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Lanasinfin: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.salvajes, T.primavera], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🐏", x: 330, y: 1080, s: 170, d: T.salvajes, mov: "late" },
        { e: "📈", x: 750, y: 1080, s: 170, d: T.crecer },
      ]}
      bucle={{ d: T.final, hasta: T.primavera, texto: "el récord de una oveja perdida: al final" }}
    />
  );
};

export const E1Lamuda: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.primavera, T.acumula], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.primavera, "cada primavera"], [T.muda, "perdieron la muda"]]}
      piezas={[
        { e: "🌸", x: 330, y: 1000, s: 150, d: T.primavera, mov: "flota" },
        { e: "miles de años", x: 750, y: 1000, s: 112, d: T.miles, mov: "crece", txt: true, color: C.yellow },
        { e: "✂️", x: 540, y: 1290, s: 150, d: T.muda, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.muda, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Demasiadal: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.acumula, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.acumula, "la lana se acumula"], [T.calor, "les da calor"], [T.ver, "les impide ver"], [T.unas, "como cortar uñas"]]}
      piezas={[
        { e: "📦", x: 330, y: 1000, s: 135, d: T.acumula, mov: "sube" },
        { e: "🔥", x: 750, y: 1000, s: 135, d: T.calor, mov: "izq" },
        { e: "🙈", x: 330, y: 1290, s: 135, d: T.ver, mov: "der" },
        { e: "💅", x: 750, y: 1290, s: 135, d: T.unas, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.unas, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.unas, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elrecord: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el récord?"], [T.australia, "en Australia"], [T.treinta, "treinta y cinco kilos"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🇦🇺", x: 750, y: 1000, s: 150, d: T.australia },
        { e: "35 kg", x: 540, y: 1290, s: 112, d: T.treinta, mov: "crece", txt: true, color: C.white },
      ]}
      fx={[{ k: "destello", d: T.treinta, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.treinta+0.8, texto: "🐑 un abrigo sin fin" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
