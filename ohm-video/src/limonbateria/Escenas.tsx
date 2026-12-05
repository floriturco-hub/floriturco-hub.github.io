import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/limonbateria/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  monedas: 3.35, // monedas
  foco: 5.53, // foco
  final: 6.51, // final
  metales: 10.84, // metales
  zinc: 13.74, // zinc
  cobre: 14.98, // cobre
  acido: 16.18, // ácido
  electrones: 18.40, // electrones
  corriente: 22.84, // corriente
  puente: 29.31, // puente
  voltio: 31.42, // voltio
  yp: 32.17, // ¿Y
  cientos: 34.07, // cientos
  horas: 35.34, // horas
  eso: 36.15, // eso
  fin: 38.62, // FIN
};

const FONDO = "#2A2814";
const P: Pieza[] = [
  { e: "🍋", x: 540, y: 1060, s: 300 },
  { e: "🔋", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.monedas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Unfoco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.monedas, T.metales], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🪙", x: 330, y: 1080, s: 170, d: T.monedas, mov: "late" },
        { e: "💡", x: 750, y: 1080, s: 170, d: T.foco },
      ]}
      bucle={{ d: T.final, hasta: T.metales, texto: "cuántos limones para un celular: al final" }}
    />
  );
};

export const E1Dosmetales: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.metales, T.acido], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.metales, "dos metales distintos"], [T.zinc, "un clavo de zinc"], [T.cobre, "una moneda de cobre"]]}
      piezas={[
        { e: "🔩", x: 330, y: 1000, s: 150, d: T.metales, mov: "flota" },
        { e: "⚙️", x: 750, y: 1000, s: 150, d: T.zinc, mov: "crece" },
        { e: "🟠", x: 540, y: 1290, s: 150, d: T.cobre, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.cobre, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Electrones: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.acido, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.acido, "el jugo ácido"], [T.electrones, "suelta electrones"], [T.corriente, "es corriente eléctrica"], [T.puente, "el limón es el puente"], [T.voltio, "menos de un voltio"]]}
      piezas={[
        { e: "🍋", x: 290, y: 1000, s: 120, d: T.acido, mov: "sube" },
        { e: "⚡", x: 540, y: 1000, s: 120, d: T.electrones, mov: "izq" },
        { e: "🔌", x: 790, y: 1000, s: 120, d: T.corriente, mov: "der" },
        { e: "🌉", x: 400, y: 1290, s: 120, d: T.puente, mov: "gira" },
        { e: "1 V", x: 680, y: 1290, s: 90, d: T.voltio, mov: "crece", txt: true, color: C.cyan },
      ]}
      fx={[{ k: "destello", d: T.voltio, x: 680, y: 1290, color: C.cyan }, { k: "particulas", d: T.voltio, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Cientosdel: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el celular?"], [T.cientos, "cientos de limones"], [T.horas, "durante horas"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🍋", x: 750, y: 1000, s: 150, d: T.cientos, mov: "flota" },
        { e: "⏳", x: 540, y: 1290, s: 150, d: T.horas, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.horas, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.horas+0.8, texto: "🍋 la pila más ácida" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
