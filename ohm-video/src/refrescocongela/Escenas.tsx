import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/refrescocongela/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  congelador: 3.13, // congelador
  granizado: 5.34, // granizado
  final: 6.54, // final
  cero: 10.91, // cero
  azucar: 12.07, // azúcar
  sobreenfriada: 16.36, // sobreenfriada
  gas: 17.67, // gas
  presion: 18.11, // presión
  burbujas: 22.04, // burbujas
  partida: 24.22, // partida
  ola: 26.40, // ola
  yp: 27.01, // ¿Y
  espacio: 29.93, // espacio
  revienta: 31.02, // revienta
  eso: 31.93, // eso
  fin: 34.11, // FIN
};

const FONDO = "#1A2A30";
const P: Pieza[] = [
  { e: "🥤", x: 540, y: 1060, s: 300 },
  { e: "🧊", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.congelador], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Granizadoa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.congelador, T.cero], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🧊", x: 330, y: 1080, s: 170, d: T.congelador, mov: "late" },
        { e: "🥤", x: 750, y: 1080, s: 170, d: T.granizado },
      ]}
      bucle={{ d: T.final, hasta: T.cero, texto: "por qué puede explotar: al final" }}
    />
  );
};

export const E1Sobreenfri: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cero, T.presion], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cero, "el agua se congela a cero"], [T.azucar, "con azúcar"], [T.sobreenfriada, "está sobreenfriada"], [T.gas, "y el gas baja más el punto"]]}
      piezas={[
        { e: "0 °C", x: 330, y: 1000, s: 101, d: T.cero, mov: "crece", txt: true, color: C.yellow },
        { e: "🍬", x: 750, y: 1000, s: 135, d: T.azucar, mov: "crece" },
        { e: "🥶", x: 330, y: 1290, s: 135, d: T.sobreenfriada, mov: "cae" },
        { e: "🫧", x: 750, y: 1290, s: 135, d: T.gas, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.gas, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Lasburbuja: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.presion, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.presion, "al abrir, la presión cae"], [T.burbujas, "salen burbujas"], [T.partida, "y dan el punto de partida"], [T.ola, "el hielo se extiende en ola"]]}
      piezas={[
        { e: "📉", x: 330, y: 1000, s: 135, d: T.presion, mov: "izq" },
        { e: "🫧", x: 750, y: 1000, s: 135, d: T.burbujas, mov: "der" },
        { e: "🏁", x: 330, y: 1290, s: 135, d: T.partida, mov: "gira" },
        { e: "🌊", x: 750, y: 1290, s: 135, d: T.ola, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.ola, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.ola, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Revienta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la explosión?"], [T.espacio, "el hielo ocupa más espacio"], [T.revienta, "y la lata revienta"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "📦", x: 750, y: 1000, s: 150, d: T.espacio, mov: "flota" },
        { e: "💥", x: 540, y: 1290, s: 150, d: T.revienta, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.revienta, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.revienta+0.8, texto: "🥤 líquido bajo cero" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
