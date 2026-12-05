import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/plantasverdes/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  aprovechar: 2.40, // aprovechar
  negras: 4.44, // negras
  final: 6.76, // final
  clorofila: 10.11, // clorofila
  fotosintesis: 12.07, // fotosíntesis
  roja: 14.47, // roja
  refleja: 15.74, // refleja
  desperdicio: 17.31, // desperdicio
  algas: 21.53, // algas
  microbios: 22.91, // microbios
  sobraba: 25.75, // sobraba
  yp: 26.55, // ¿Y
  veinte: 28.00, // veinte
  estable: 31.89, // estable
  cambie: 32.95, // cambie
  eso: 33.82, // eso
  fin: 35.85, // FIN
};

const FONDO = "#163020";
const P: Pieza[] = [
  { e: "🌿", x: 540, y: 1060, s: 300 },
  { e: "⚫", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.aprovechar], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Porquenone: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.aprovechar, T.clorofila], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "☀️", x: 330, y: 1080, s: 170, d: T.aprovechar, mov: "late" },
        { e: "⚫", x: 750, y: 1080, s: 170, d: T.negras },
      ]}
      bucle={{ d: T.final, hasta: T.clorofila, texto: "qué sería más eficiente: al final" }}
    />
  );
};

export const E1Laclorofil: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.clorofila, T.desperdicio], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.clorofila, "por la clorofila"], [T.fotosintesis, "para la fotosíntesis"], [T.roja, "absorbe la luz roja y azul"], [T.refleja, "y refleja la verde"]]}
      piezas={[
        { e: "🌿", x: 330, y: 1000, s: 135, d: T.clorofila, mov: "flota" },
        { e: "☀️", x: 750, y: 1000, s: 135, d: T.fotosintesis, mov: "crece" },
        { e: "🔴", x: 330, y: 1290, s: 135, d: T.roja, mov: "cae" },
        { e: "🟢", x: 750, y: 1290, s: 135, d: T.refleja, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.refleja, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Undesperdi: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.desperdicio, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.desperdicio, "parece un desperdicio"], [T.algas, "las primeras algas"], [T.microbios, "bajo otros microbios"], [T.sobraba, "usaron lo que sobraba"]]}
      piezas={[
        { e: "🗑️", x: 330, y: 1000, s: 135, d: T.desperdicio, mov: "izq" },
        { e: "🦠", x: 750, y: 1000, s: 135, d: T.algas, mov: "der" },
        { e: "🔬", x: 330, y: 1290, s: 135, d: T.microbios, mov: "gira" },
        { e: "♻️", x: 750, y: 1290, s: 135, d: T.sobraba, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.sobraba, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.sobraba, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Estable: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y lo más eficiente?"], [T.veinte, "un estudio de 2020"], [T.estable, "absorber de forma estable"], [T.cambie, "aunque la luz cambie"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🗓️", x: 750, y: 1000, s: 135, d: T.veinte, mov: "flota" },
        { e: "⚖️", x: 330, y: 1290, s: 135, d: T.estable, mov: "crece" },
        { e: "🌤️", x: 750, y: 1290, s: 135, d: T.cambie, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.cambie, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.cambie+0.8, texto: "🌿 verde por estabilidad" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
