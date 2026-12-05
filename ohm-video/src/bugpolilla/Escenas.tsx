import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/bugpolilla/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  ingles: 2.25, // inglés
  bicho: 3.93, // bicho
  final: 6.29, // final
  cuarenta: 9.38, // cuarenta
  harvard: 11.13, // Harvard
  mark: 13.46, // Mark
  polilla: 18.33, // polilla
  rele: 19.45, // relé
  cinta: 20.73, // cinta
  real: 23.42, // real
  grace: 25.75, // Grace
  edison: 30.84, // Edison
  yp: 31.64, // ¿Y
  pagina: 32.58, // página
  museo: 33.38, // museo
  washington: 33.82, // Washington
  eso: 34.76, // eso
  fin: 36.66, // FIN
};

const FONDO = "#1E1E2A";
const P: Pieza[] = [
  { e: "🐛", x: 540, y: 1060, s: 300 },
  { e: "💻", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.ingles], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Unbicho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.ingles, T.cuarenta], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🇬🇧", x: 330, y: 1080, s: 170, d: T.ingles, mov: "late" },
        { e: "🐛", x: 750, y: 1080, s: 170, d: T.bicho },
      ]}
      bucle={{ d: T.final, hasta: T.cuarenta, texto: "dónde está hoy: al final" }}
    />
  );
};

export const E1Lapolilla: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cuarenta, T.cinta], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cuarenta, "en 1947"], [T.harvard, "en Harvard"], [T.mark, "la Mark II"], [T.polilla, "una polilla"], [T.rele, "en un relé"]]}
      piezas={[
        { e: "📅", x: 290, y: 1000, s: 120, d: T.cuarenta, mov: "flota" },
        { e: "🏛️", x: 540, y: 1000, s: 120, d: T.harvard, mov: "crece" },
        { e: "💻", x: 790, y: 1000, s: 120, d: T.mark, mov: "cae" },
        { e: "🦋", x: 400, y: 1290, s: 120, d: T.polilla, mov: "sube" },
        { e: "🔌", x: 680, y: 1290, s: 120, d: T.rele, mov: "izq" },
      ]}
      fx={[{ k: "destello", d: T.rele, x: 680, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Elcuaderno: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cinta, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cinta, "la pegaron con cinta"], [T.real, "primer caso real"], [T.grace, "Grace Hopper"], [T.edison, "desde Edison"]]}
      piezas={[
        { e: "📎", x: 330, y: 1000, s: 135, d: T.cinta, mov: "der" },
        { e: "📓", x: 750, y: 1000, s: 135, d: T.real, mov: "gira" },
        { e: "👩‍💻", x: 330, y: 1290, s: 135, d: T.grace, mov: "late" },
        { e: "💡", x: 750, y: 1290, s: 135, d: T.edison },
      ]}
      fx={[{ k: "destello", d: T.edison, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.edison, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elmuseo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y hoy?"], [T.pagina, "esa página"], [T.museo, "en un museo"], [T.washington, "en Washington"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "📄", x: 750, y: 1000, s: 135, d: T.pagina, mov: "crece" },
        { e: "🏛️", x: 330, y: 1290, s: 135, d: T.museo, mov: "cae" },
        { e: "🇺🇸", x: 750, y: 1290, s: 135, d: T.washington, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.washington, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.washington+0.8, texto: "🐛 el bicho original" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
