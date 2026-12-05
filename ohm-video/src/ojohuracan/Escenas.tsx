import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/ojohuracan/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  doscientos: 3.71, // doscientos
  azul: 7.27, // azul
  final: 8.14, // final
  remolino: 12.04, // remolino
  mar: 14.54, // mar
  rapido: 16.14, // rápido
  fuera: 19.34, // fuera
  pared: 22.11, // pared
  hueco: 23.56, // hueco
  baja: 24.73, // baja
  despeja: 26.00, // despeja
  yp: 27.13, // ¿Y
  hora: 28.51, // hora
  contraria: 31.93, // contraria
  eso: 32.95, // eso
  fin: 34.62, // FIN
};

const FONDO = "#1A2430";
const P: Pieza[] = [
  { e: "🌀", x: 540, y: 1060, s: 300 },
  { e: "☀️", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.doscientos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Cieloazul: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.doscientos, T.remolino], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "200 km/h", x: 330, y: 1080, s: 127, d: T.doscientos, mov: "crece", txt: true, color: C.white },
        { e: "☀️", x: 750, y: 1080, s: 170, d: T.azul },
      ]}
      bucle={{ d: T.final, hasta: T.remolino, texto: "por qué la calma es trampa: al final" }}
    />
  );
};

export const E1Unremolino: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.remolino, T.pared], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.remolino, "un remolino gigante"], [T.mar, "que sube del mar"], [T.rapido, "gira más rápido al centro"], [T.fuera, "el giro lo empuja hacia fuera"]]}
      piezas={[
        { e: "🌀", x: 330, y: 1000, s: 135, d: T.remolino, mov: "flota" },
        { e: "🌊", x: 750, y: 1000, s: 135, d: T.mar, mov: "crece" },
        { e: "⚡", x: 330, y: 1290, s: 135, d: T.rapido, mov: "cae" },
        { e: "↔️", x: 750, y: 1290, s: 135, d: T.fuera, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.fuera, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Lapared: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.pared, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.pared, "se forma una pared de nubes"], [T.hueco, "alrededor de un hueco"], [T.baja, "el aire baja suave"], [T.despeja, "y despeja el cielo"]]}
      piezas={[
        { e: "🧱", x: 330, y: 1000, s: 135, d: T.pared, mov: "izq" },
        { e: "⭕", x: 750, y: 1000, s: 135, d: T.hueco, mov: "der" },
        { e: "⬇️", x: 330, y: 1290, s: 135, d: T.baja, mov: "gira" },
        { e: "☀️", x: 750, y: 1290, s: 135, d: T.despeja, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.despeja, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.despeja, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elotrolado: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la trampa?"], [T.hora, "tras una hora"], [T.contraria, "vientos en dirección contraria"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "⏰", x: 750, y: 1000, s: 150, d: T.hora, mov: "flota" },
        { e: "🔄", x: 540, y: 1290, s: 150, d: T.contraria, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.contraria, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.contraria+0.8, texto: "🌀 la calma es solo la mitad" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
