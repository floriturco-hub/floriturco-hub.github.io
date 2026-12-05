import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/rayotemperatura/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  fraccion: 2.47, // fracción
  treinta: 5.38, // treinta
  final: 7.13, // final
  superficie: 10.11, // superficie
  quinientos: 12.14, // quinientos
  cinco: 14.40, // cinco
  corriente: 16.51, // corriente
  centimetros: 19.24, // centímetros
  explosion: 22.98, // explosión
  trueno: 24.66, // trueno
  yp: 27.75, // ¿Y
  funde: 29.38, // funde
  vidrio: 31.27, // vidrio
  fulguritas: 32.87, // fulguritas
  eso: 34.22, // eso
  fin: 36.22, // FIN
};

const FONDO = "#1E1A30";
const P: Pieza[] = [
  { e: "⚡", x: 540, y: 1060, s: 300 },
  { e: "🌡️", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.fraccion], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E030000grado: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.fraccion, T.superficie], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "⏱️", x: 330, y: 1080, s: 170, d: T.fraccion, mov: "late" },
        { e: "30.000 °C", x: 750, y: 1080, s: 127, d: T.treinta, mov: "crece", txt: true, color: C.white },
      ]}
      bucle={{ d: T.final, hasta: T.superficie, texto: "qué deja en la arena: al final" }}
    />
  );
};

export const E1Cincosoles: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.superficie, T.corriente], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.superficie, "la superficie del Sol"], [T.quinientos, "unos 5500 grados"], [T.cinco, "cinco veces más caliente"]]}
      piezas={[
        { e: "☀️", x: 330, y: 1000, s: 150, d: T.superficie, mov: "flota" },
        { e: "5500 °C", x: 750, y: 1000, s: 112, d: T.quinientos, mov: "crece", txt: true, color: C.yellow },
        { e: "×5", x: 540, y: 1290, s: 112, d: T.cinco, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.cinco, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Uncanalfin: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.corriente, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.corriente, "una corriente enorme"], [T.centimetros, "un canal de centímetros"], [T.explosion, "se expande como una explosión"], [T.trueno, "eso es el trueno"]]}
      piezas={[
        { e: "⚡", x: 330, y: 1000, s: 135, d: T.corriente, mov: "sube" },
        { e: "📏", x: 750, y: 1000, s: 135, d: T.centimetros, mov: "izq" },
        { e: "💥", x: 330, y: 1290, s: 135, d: T.explosion, mov: "der" },
        { e: "🔊", x: 750, y: 1290, s: 135, d: T.trueno, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.trueno, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.trueno, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Fulguritas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y en la arena?"], [T.funde, "la funde al instante"], [T.vidrio, "deja tubos de vidrio"], [T.fulguritas, "las fulguritas"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🔥", x: 750, y: 1000, s: 135, d: T.funde },
        { e: "🧪", x: 330, y: 1290, s: 135, d: T.vidrio, mov: "flota" },
        { e: "⚡", x: 750, y: 1290, s: 135, d: T.fulguritas, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.fulguritas, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.fulguritas+0.8, texto: "⚡ 5 veces el Sol" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
