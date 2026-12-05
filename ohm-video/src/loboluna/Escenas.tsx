import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/loboluna/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  dibujos: 2.36, // dibujos
  llena: 5.56, // llena
  final: 6.47, // final
  estudios: 9.24, // estudios
  fases: 12.00, // fases
  manada: 15.20, // manada
  cazar: 16.87, // cazar
  perdido: 18.55, // perdido
  territorio: 20.87, // territorio
  diez: 24.22, // diez
  yp: 29.09, // ¿Y
  proyecta: 31.49, // proyecta
  colinas: 34.26, // colinas
  eso: 35.13, // eso
  fin: 37.53, // FIN
};

const FONDO = "#1A1A2A";
const P: Pieza[] = [
  { e: "🐺", x: 540, y: 1060, s: 300 },
  { e: "🌕", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.dibujos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Alalunalle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.dibujos, T.estudios], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "📺", x: 330, y: 1080, s: 170, d: T.dibujos, mov: "late" },
        { e: "🌕", x: 750, y: 1080, s: 170, d: T.llena },
      ]}
      bucle={{ d: T.final, hasta: T.estudios, texto: "por qué miran arriba: al final" }}
    />
  );
};

export const E1Noeslaluna: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.estudios, T.cazar], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.estudios, "los estudios no ven relación"], [T.fases, "con las fases de la luna"], [T.manada, "aúllan para su manada"]]}
      piezas={[
        { e: "📊", x: 330, y: 1000, s: 150, d: T.estudios, mov: "flota" },
        { e: "🌗", x: 750, y: 1000, s: 150, d: T.fases, mov: "crece" },
        { e: "🐺", x: 540, y: 1290, s: 150, d: T.manada, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.manada, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Paracomuni: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cazar, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cazar, "para reunirse antes de cazar"], [T.perdido, "encontrar a un perdido"], [T.territorio, "marcar territorio"], [T.diez, "se oye a 10 km"]]}
      piezas={[
        { e: "🦌", x: 330, y: 1000, s: 135, d: T.cazar, mov: "sube" },
        { e: "🔍", x: 750, y: 1000, s: 135, d: T.perdido, mov: "izq" },
        { e: "🚩", x: 330, y: 1290, s: 135, d: T.territorio, mov: "der" },
        { e: "10 km", x: 750, y: 1290, s: 101, d: T.diez, mov: "crece", txt: true, color: C.cyan },
      ]}
      fx={[{ k: "destello", d: T.diez, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.diez, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Megafono: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la cabeza levantada?"], [T.proyecta, "proyecta el sonido"], [T.colinas, "por encima de las colinas"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "📢", x: 750, y: 1000, s: 150, d: T.proyecta },
        { e: "⛰️", x: 540, y: 1290, s: 150, d: T.colinas, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.colinas, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.colinas+0.8, texto: "🐺 la luna no tiene nada que ver" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
