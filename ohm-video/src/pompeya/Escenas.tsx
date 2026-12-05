import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pompeya/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  vesubio: 4.00, // Vesubio
  romana: 6.40, // romana
  final: 7.42, // final
  nube: 10.84, // nube
  grados: 13.24, // grados
  minutos: 15.93, // minutos
  ceniza: 18.47, // ceniza
  capsula: 21.31, // cápsula
  horno: 25.60, // horno
  olvidada: 26.58, // olvidada
  yp: 28.90, // ¿Y
  huecos: 30.98, // huecos
  yeso: 33.78, // yeso
  eso: 36.36, // eso
  fin: 38.26, // FIN
};

const FONDO = "#2A1A14";
const P: Pieza[] = [
  { e: "🌋", x: 540, y: 1060, s: 300 },
  { e: "🏛️", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.vesubio], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Elvesubio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.vesubio, T.nube], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🌋", x: 330, y: 1080, s: 170, d: T.vesubio, mov: "late" },
        { e: "🏛️", x: 750, y: 1080, s: 170, d: T.romana },
      ]}
      bucle={{ d: T.final, hasta: T.nube, texto: "cómo obtuvieron las figuras: al final" }}
    />
  );
};

export const E1Lanubeardi: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.nube, T.ceniza], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.nube, "una nube de gas ardiente"], [T.grados, "a cientos de grados"], [T.minutos, "en minutos"]]}
      piezas={[
        { e: "☁️", x: 330, y: 1000, s: 150, d: T.nube, mov: "flota" },
        { e: "🔥", x: 750, y: 1000, s: 150, d: T.grados, mov: "crece" },
        { e: "⏱️", x: 540, y: 1290, s: 150, d: T.minutos, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.minutos, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Capsuladel: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.ceniza, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.ceniza, "varios metros de ceniza"], [T.capsula, "una cápsula del tiempo"], [T.horno, "panes en el horno"], [T.olvidada, "estuvo olvidada"]]}
      piezas={[
        { e: "🌫️", x: 330, y: 1000, s: 135, d: T.ceniza, mov: "sube" },
        { e: "💊", x: 750, y: 1000, s: 135, d: T.capsula, mov: "izq" },
        { e: "🍞", x: 330, y: 1290, s: 135, d: T.horno, mov: "der" },
        { e: "📜", x: 750, y: 1290, s: 135, d: T.olvidada, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.olvidada, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.olvidada, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Yeso: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y las figuras?"], [T.huecos, "dejaron huecos"], [T.yeso, "los rellenaron con yeso"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🕳️", x: 750, y: 1000, s: 150, d: T.huecos },
        { e: "🗿", x: 540, y: 1290, s: 150, d: T.yeso, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.yeso, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.yeso+0.8, texto: "🌋 una ciudad sellada" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
