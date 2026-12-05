import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/parabrisasroto/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  piedra: 2.62, // piedra
  telarana: 4.29, // telaraña
  final: 7.20, // final
  laminado: 12.04, // laminado
  capas: 13.09, // capas
  plastico: 14.69, // plástico
  presion: 16.73, // presión
  pegados: 19.13, // pegados
  despedido: 21.82, // despedido
  resina: 25.20, // resina
  yp: 25.89, // ¿Y
  templado: 27.64, // templado
  cubitos: 29.75, // cubitos
  escapar: 31.27, // escapar
  eso: 32.15, // eso
  fin: 34.26, // FIN
};

const FONDO = "#1E2630";
const P: Pieza[] = [
  { e: "🚗", x: 540, y: 1060, s: 300 },
  { e: "🪟", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.piedra], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Unatelaran: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.piedra, T.laminado], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🪨", x: 330, y: 1080, s: 170, d: T.piedra, mov: "late" },
        { e: "🕸️", x: 750, y: 1080, s: 170, d: T.telarana },
      ]}
      bucle={{ d: T.final, hasta: T.laminado, texto: "por qué las laterales estallan: al final" }}
    />
  );
};

export const E1Vidriolami: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.laminado, T.pegados], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.laminado, "es vidrio laminado"], [T.capas, "dos capas de vidrio"], [T.plastico, "con plástico en medio"], [T.presion, "pegado con calor y presión"]]}
      piezas={[
        { e: "🪟", x: 330, y: 1000, s: 135, d: T.laminado, mov: "flota" },
        { e: "📚", x: 750, y: 1000, s: 135, d: T.capas, mov: "crece" },
        { e: "🟦", x: 330, y: 1290, s: 135, d: T.plastico, mov: "cae" },
        { e: "🔥", x: 750, y: 1290, s: 135, d: T.presion, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.presion, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Sequedapeg: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.pegados, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.pegados, "los trozos quedan pegados"], [T.despedido, "impide salir despedido"], [T.resina, "se repara con resina"]]}
      piezas={[
        { e: "🧲", x: 330, y: 1000, s: 150, d: T.pegados, mov: "izq" },
        { e: "🚫", x: 750, y: 1000, s: 150, d: T.despedido, mov: "der" },
        { e: "💉", x: 540, y: 1290, s: 150, d: T.resina, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.resina, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.resina, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Vidriotemp: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y las laterales?"], [T.templado, "son vidrio templado"], [T.cubitos, "estallan en cubitos"], [T.escapar, "para poder escapar"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🔥", x: 750, y: 1000, s: 135, d: T.templado },
        { e: "🧊", x: 330, y: 1290, s: 135, d: T.cubitos, mov: "flota" },
        { e: "🚪", x: 750, y: 1290, s: 135, d: T.escapar, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.escapar, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.escapar+0.8, texto: "🪟 laminado delante, templado a los lados" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
