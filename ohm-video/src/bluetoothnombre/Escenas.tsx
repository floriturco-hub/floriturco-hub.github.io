import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/bluetoothnombre/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// En 1997 Jim Kardach (Intel) leía la novela "Los barcos largos" sobre vikingos y propuso "Bluetooth" como nombre provisional, por Harald Blåtand, rey danés del siglo X que unió tribus de Dinamarca y Noruega. El apodo pudo deberse a un diente muerto oscuro. El logo une las runas de sus iniciales (H y B).
export const T = {
  usas: 2.62, // usas
  nombre: 3.85, // nombre
  vikingo: 5.09, // vikingo
  final: 6.11, // final
  logo: 7.71, // logo
  n1997: 8.62, // 1997
  ingeniero: 10.33, // ingeniero
  kardach: 11.35, // Kardach
  novela: 12.95, // novela
  vikingos: 13.49, // vikingos
  propuso: 14.26, // propuso
  temporal: 15.05, // temporal
  cables: 16.73, // cables
  harald: 17.49, // Harald
  diez: 19.49, // diez
  tribus: 20.76, // tribus
  dinamarca: 21.09, // Dinamarca
  noruega: 21.67, // Noruega
  ingles: 24.51, // inglés
  quiza: 25.13, // quizá
  muerto: 26.76, // muerto
  idea: 28.22, // idea
  uniria: 30.04, // uniría
  aparatos: 30.47, // aparatos
  quedo: 32.44, // quedó
  yp: 33.11, // ¿Y
  junta: 34.00, // Junta
  iniciales: 34.36, // iniciales
  runas: 37.09, // runas
  eso: 38.44, // eso
  fin: 39.93, // FIN
};

const FONDO = "#141E3A";
const P: Pieza[] = [
  { e: "🦷", x: 400, y: 1060, s: 240 },
  { e: "🔵", x: 720, y: 1060, s: 180 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.usas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.usas, T.n1997], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🎧", x: 340, y: 1060, s: 160, d: T.usas },
        { e: "📱", x: 540, y: 1060, s: 140, d: T.usas+0.3 },
        { e: "⚔️", x: 760, y: 1060, s: 170, d: T.vikingo, mov: "crece" },
      ]}
      bucle={{ d: T.final, hasta: T.n1997, texto: "qué significa su logo: al final" }}
    />
  );
};

export const Novela: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.n1997, T.harald], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.n1997, "1997"], [T.kardach, "el ingeniero Jim Kardach"], [T.novela, "leía una novela de vikingos"], [T.propuso, "y propuso un nombre temporal"], [T.cables, "para la tecnología sin cables"]]}
      piezas={[
        { e: "1997", x: 540, y: 900, s: 110, d: T.n1997, mov: "crece", txt: true, color: C.yellow },
        { e: "👨‍💻", x: 340, y: 1150, s: 150, d: T.ingeniero },
        { e: "📖", x: 740, y: 1150, s: 150, d: T.novela, mov: "late" },
        { e: "🔌", x: 540, y: 1360, s: 110, d: T.cables },
        { e: "❌", x: 540, y: 1360, s: 130, d: T.cables+0.3 },
      ]}
    />
  );
};

export const Harald: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.harald, T.ingles], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.harald, "Harald Bluetooth"], [T.diez, "rey del siglo X"], [T.tribus, "unió tribus"], [T.dinamarca, "de Dinamarca y Noruega"]]}
      piezas={[
        { e: "👑", x: 540, y: 1000, s: 200, d: T.harald, mov: "cae" },
        { e: "🛡️", x: 300, y: 1260, s: 120, d: T.tribus },
        { e: "🇩🇰", x: 540, y: 1260, s: 110, d: T.dinamarca },
        { e: "🛡️", x: 780, y: 1260, s: 120, d: T.noruega },
      ]}
      fx={[{ k: "destello", d: T.harald, x: 540, y: 1000, color: C.yellow }]}
    />
  );
};

export const Diente: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.ingles, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.ingles, "significa diente azul en inglés"], [T.quiza, "quizá tenía un diente muerto"], [T.idea, "la tecnología uniría aparatos distintos"], [T.quedo, "y el nombre se quedó"]]}
      piezas={[
        { e: "🦷", x: 340, y: 1060, s: 170, d: T.ingles },
        { e: "🔵", x: 340, y: 1060, s: 80, d: T.muerto, mov: "late" },
        { e: "💻", x: 680, y: 1000, s: 110, d: T.aparatos },
        { e: "🎧", x: 860, y: 1000, s: 110, d: T.aparatos+0.2 },
        { e: "⌚", x: 770, y: 1180, s: 110, d: T.aparatos+0.4 },
        { e: "✅", x: 540, y: 1360, s: 120, d: T.quedo, mov: "crece" },
      ]}
      fx={[{ k: "onda", d: T.uniria, x: 770, y: 1080, color: C.cyan }]}
    />
  );
};

export const Runas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el logo?"], [T.junta, "junta las iniciales del rey"], [T.runas, "escritas en runas vikingas"]]}
      piezas={[
        { e: "ᚼ", x: 380, y: 1080, s: 220, d: T.iniciales, mov: "crece", txt: true, color: C.cyan },
        { e: "+", x: 540, y: 1080, s: 120, d: T.iniciales+0.3, txt: true, color: C.white },
        { e: "ᛒ", x: 700, y: 1080, s: 220, d: T.iniciales+0.5, mov: "crece", txt: true, color: C.cyan },
      ]}
      fx={[{ k: "destello", d: T.runas, x: 540, y: 1080, color: C.cyan, r: 260 }]}
      tarjeta={{ d: T.runas+0.8, texto: "ᚼ H + ᛒ B = el logo de Bluetooth" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
