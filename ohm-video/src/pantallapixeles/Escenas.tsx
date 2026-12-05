import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pantallapixeles/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  naranjas: 2.71, // naranjas
  punto: 4.95, // punto
  final: 6.33, // final
  pixel: 9.46, // píxel
  roja: 11.71, // roja
  intensidad: 14.04, // intensidad
  conos: 17.96, // conos
  juntos: 22.11, // juntos
  cerebro: 22.76, // cerebro
  yp: 26.25, // ¿Y
  lupa: 29.20, // lupa
  puntitos: 30.18, // puntitos
  eso: 31.64, // eso
  fin: 33.74, // FIN
};

const FONDO = "#1E1A2A";
const P: Pieza[] = [
  { e: "📱", x: 540, y: 1060, s: 300 },
  { e: "🌈", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.naranjas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Sinamarill: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.naranjas, T.pixel], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🟠", x: 330, y: 1080, s: 170, d: T.naranjas, mov: "late" },
        { e: "🟡", x: 750, y: 1080, s: 170, d: T.punto },
      ]}
      bucle={{ d: T.final, hasta: T.pixel, texto: "cómo comprobarlo con agua: al final" }}
    />
  );
};

export const E1Tresluces: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.pixel, T.conos], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.pixel, "cada píxel"], [T.roja, "una roja, una verde y una azul"], [T.intensidad, "con distinta intensidad"]]}
      piezas={[
        { e: "🔲", x: 330, y: 1000, s: 150, d: T.pixel, mov: "flota" },
        { e: "🔴", x: 750, y: 1000, s: 150, d: T.roja, mov: "crece" },
        { e: "🎚️", x: 540, y: 1290, s: 150, d: T.intensidad, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.intensidad, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Tresconos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.conos, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.conos, "tu ojo tiene tres conos"], [T.juntos, "rojo y verde juntos"], [T.cerebro, "tu cerebro ve amarillo"]]}
      piezas={[
        { e: "👁️", x: 330, y: 1000, s: 150, d: T.conos, mov: "sube" },
        { e: "🔴", x: 750, y: 1000, s: 150, d: T.juntos, mov: "izq" },
        { e: "🧠", x: 540, y: 1290, s: 150, d: T.cerebro, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.cerebro, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.cerebro, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Unalupadea: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la gota?"], [T.lupa, "funciona como lupa"], [T.puntitos, "verás los puntitos"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🔍", x: 750, y: 1000, s: 150, d: T.lupa, mov: "late" },
        { e: "🔴", x: 540, y: 1290, s: 150, d: T.puntitos },
      ]}
      fx={[{ k: "destello", d: T.puntitos, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.puntitos+0.8, texto: "📱 el amarillo lo pone tu cerebro" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
