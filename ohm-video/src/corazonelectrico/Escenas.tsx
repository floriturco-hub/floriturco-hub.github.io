import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/corazonelectrico/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  cerebro: 2.76, // cerebro
  latido: 3.93, // latido
  final: 4.95, // final
  pared: 8.33, // pared
  sinusal: 10.58, // sinusal
  marcapasos: 12.22, // marcapasos
  chispa: 15.64, // chispa
  musculo: 17.16, // músculo
  ritmo: 21.02, // ritmo
  artificiales: 24.87, // artificiales
  yp: 26.98, // ¿Y
  oxigeno: 28.69, // oxígeno
  trasplantes: 32.47, // trasplantes
  eso: 33.45, // eso
  fin: 35.49, // FIN
};

const FONDO = "#2A1418";
const P: Pieza[] = [
  { e: "❤️", x: 540, y: 1060, s: 300 },
  { e: "⚡", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.cerebro], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Sinordenes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cerebro, T.pared], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🧠", x: 330, y: 1080, s: 170, d: T.cerebro, mov: "late" },
        { e: "💓", x: 750, y: 1080, s: 170, d: T.latido },
      ]}
      bucle={{ d: T.final, hasta: T.pared, texto: "un corazón fuera del cuerpo: al final" }}
    />
  );
};

export const E1Marcapasos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.pared, T.chispa], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.pared, "en su pared"], [T.sinusal, "el nodo sinusal"], [T.marcapasos, "un marcapasos natural"]]}
      piezas={[
        { e: "❤️", x: 330, y: 1000, s: 150, d: T.pared, mov: "flota" },
        { e: "⚡", x: 750, y: 1000, s: 150, d: T.sinusal, mov: "crece" },
        { e: "🔋", x: 540, y: 1290, s: 150, d: T.marcapasos, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.marcapasos, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Lachispa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.chispa, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.chispa, "una chispa eléctrica"], [T.musculo, "recorre el músculo"], [T.ritmo, "ajusta el ritmo"], [T.artificiales, "los marcapasos artificiales"]]}
      piezas={[
        { e: "⚡", x: 330, y: 1000, s: 135, d: T.chispa, mov: "sube" },
        { e: "💪", x: 750, y: 1000, s: 135, d: T.musculo, mov: "izq" },
        { e: "🎵", x: 330, y: 1290, s: 135, d: T.ritmo, mov: "der" },
        { e: "🔧", x: 750, y: 1290, s: 135, d: T.artificiales, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.artificiales, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.artificiales, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Fueradelcu: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y fuera del cuerpo?"], [T.oxigeno, "con oxígeno y nutrientes"], [T.trasplantes, "como en los trasplantes"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🫧", x: 750, y: 1000, s: 150, d: T.oxigeno },
        { e: "🏥", x: 540, y: 1290, s: 150, d: T.trasplantes, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.trasplantes, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.trasplantes+0.8, texto: "❤️ un motor con chispa propia" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
