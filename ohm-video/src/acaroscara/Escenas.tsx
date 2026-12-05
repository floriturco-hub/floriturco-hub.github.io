import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/acaroscara/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  adultos: 2.84, // adultos
  poros: 5.38, // poros
  final: 6.40, // final
  demodex: 10.26, // Demodex
  tercio: 11.56, // tercio
  nariz: 15.93, // nariz
  grasa: 19.16, // grasa
  noche: 20.36, // noche
  inofensivos: 23.93, // inofensivos
  yp: 25.02, // ¿Y
  ano: 27.13, // ano
  genoma: 30.55, // genoma
  eso: 32.80, // eso
  fin: 34.69, // FIN
};

const FONDO = "#1E2426";
const P: Pieza[] = [
  { e: "🔬", x: 540, y: 1060, s: 300 },
  { e: "😶", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.adultos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Entusporos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.adultos, T.demodex], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🧑", x: 330, y: 1080, s: 170, d: T.adultos, mov: "late" },
        { e: "🔬", x: 750, y: 1080, s: 170, d: T.poros },
      ]}
      bucle={{ d: T.final, hasta: T.demodex, texto: "el mito que se cayó: al final" }}
    />
  );
};

export const E1Demodex: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.demodex, T.grasa], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.demodex, "se llaman Demodex"], [T.tercio, "miden un tercio de milímetro"], [T.nariz, "en la nariz, cejas y pestañas"]]}
      piezas={[
        { e: "🪱", x: 330, y: 1000, s: 150, d: T.demodex, mov: "flota" },
        { e: "0,3 mm", x: 750, y: 1000, s: 112, d: T.tercio, mov: "crece", txt: true, color: C.yellow },
        { e: "👃", x: 540, y: 1290, s: 150, d: T.nariz, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.nariz, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Vidanoctur: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.grasa, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.grasa, "de día comen la grasa de tu piel"], [T.noche, "de noche salen a la superficie"], [T.inofensivos, "casi siempre son inofensivos"]]}
      piezas={[
        { e: "🫒", x: 330, y: 1000, s: 150, d: T.grasa, mov: "sube" },
        { e: "🌙", x: 750, y: 1000, s: 150, d: T.noche, mov: "izq" },
        { e: "😌", x: 540, y: 1290, s: 150, d: T.inofensivos, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.inofensivos, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.inofensivos, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Sitienen: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el mito?"], [T.ano, "se decía que no tenían ano"], [T.genoma, "su genoma dijo que sí"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🚫", x: 750, y: 1000, s: 150, d: T.ano, mov: "late" },
        { e: "🧬", x: 540, y: 1290, s: 150, d: T.genoma },
      ]}
      fx={[{ k: "destello", d: T.genoma, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.genoma+0.8, texto: "🔬 estudio de 2022" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
