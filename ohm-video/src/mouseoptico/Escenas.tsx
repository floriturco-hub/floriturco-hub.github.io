import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/mouseoptico/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  bolita: 2.40, // bolita
  roja: 4.00, // roja
  final: 5.46, // final
  camara: 9.16, // cámara
  miles: 10.76, // miles
  lado: 13.31, // lado
  rugosidades: 14.40, // rugosidades
  compara: 16.62, // compara
  direccion: 18.91, // dirección
  cursor: 22.25, // cursor
  yp: 24.00, // ¿Y
  transparente: 25.64, // transparente
  iguales: 29.02, // iguales
  eso: 29.89, // eso
  fin: 31.78, // FIN
};

const FONDO = "#1A1E2A";
const P: Pieza[] = [
  { e: "🖱️", x: 540, y: 1060, s: 300 },
  { e: "📷", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.bolita], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Sinbolita: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.bolita, T.camara], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "⚪", x: 330, y: 1080, s: 170, d: T.bolita, mov: "late" },
        { e: "🔴", x: 750, y: 1080, s: 170, d: T.roja },
      ]}
      bucle={{ d: T.final, hasta: T.camara, texto: "por qué no sirve sobre vidrio: al final" }}
    />
  );
};

export const E1Unacamara: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.camara, T.compara], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.camara, "hay una pequeña cámara"], [T.miles, "miles de fotos por segundo"], [T.lado, "la luz ilumina de lado"], [T.rugosidades, "para ver las rugosidades"]]}
      piezas={[
        { e: "📷", x: 330, y: 1000, s: 135, d: T.camara, mov: "flota" },
        { e: "miles/s", x: 750, y: 1000, s: 101, d: T.miles, mov: "crece", txt: true, color: C.yellow },
        { e: "💡", x: 330, y: 1290, s: 135, d: T.lado, mov: "cae" },
        { e: "⛰️", x: 750, y: 1290, s: 135, d: T.rugosidades, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.rugosidades, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Comparafot: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.compara, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.compara, "un chip compara cada foto"], [T.direccion, "calcula la dirección"], [T.cursor, "el cursor te sigue"]]}
      piezas={[
        { e: "🔍", x: 330, y: 1000, s: 150, d: T.compara, mov: "izq" },
        { e: "🧭", x: 750, y: 1000, s: 150, d: T.direccion, mov: "der" },
        { e: "🖱️", x: 540, y: 1290, s: 150, d: T.cursor, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.cursor, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.cursor, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elvidrio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el vidrio?"], [T.transparente, "es liso y transparente"], [T.iguales, "todas las fotos son iguales"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🪟", x: 750, y: 1000, s: 150, d: T.transparente },
        { e: "🟰", x: 540, y: 1290, s: 150, d: T.iguales, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.iguales, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.iguales+0.8, texto: "🖱️ una cámara bajo tu mano" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
