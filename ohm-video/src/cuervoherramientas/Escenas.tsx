import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cuervoherramientas/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  caledonia: 3.27, // Caledonia
  insectos: 5.09, // insectos
  final: 6.91, // final
  ramitas: 11.42, // ramitas
  pico: 15.05, // pico
  sierras: 18.76, // sierras
  jovenes: 21.24, // jóvenes
  padres: 22.76, // padres
  simios: 25.38, // simios
  yp: 26.98, // ¿Y
  betty: 29.09, // Betty
  alambre: 30.18, // alambre
  tubo: 34.91, // tubo
  eso: 35.64, // eso
  fin: 38.33, // FIN
};

const FONDO = "#1A1A22";
const P: Pieza[] = [
  { e: "🐦‍⬛", x: 540, y: 1060, s: 300 },
  { e: "🪝", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.caledonia], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Ganchos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.caledonia, T.ramitas], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🏝️", x: 330, y: 1080, s: 170, d: T.caledonia, mov: "late" },
        { e: "🐛", x: 750, y: 1080, s: 170, d: T.insectos },
      ]}
      bucle={{ d: T.final, hasta: T.ramitas, texto: "el experimento de Betty: al final" }}
    />
  );
};

export const E1Artesanos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.ramitas, T.jovenes], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.ramitas, "arrancan ramitas"], [T.pico, "moldean un gancho con el pico"], [T.sierras, "hojas como sierras"]]}
      piezas={[
        { e: "🌿", x: 330, y: 1000, s: 150, d: T.ramitas, mov: "flota" },
        { e: "🐦‍⬛", x: 750, y: 1000, s: 150, d: T.pico, mov: "crece" },
        { e: "🪚", x: 540, y: 1290, s: 150, d: T.sierras, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.sierras, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Aprenden: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.jovenes, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.jovenes, "los jóvenes aprenden"], [T.padres, "mirando a sus padres"], [T.simios, "como pocos fuera de los simios"]]}
      piezas={[
        { e: "🐣", x: 330, y: 1000, s: 150, d: T.jovenes, mov: "sube" },
        { e: "👀", x: 750, y: 1000, s: 150, d: T.padres, mov: "izq" },
        { e: "🦍", x: 540, y: 1290, s: 150, d: T.simios, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.simios, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.simios, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Betty: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el experimento?"], [T.betty, "una cuerva llamada Betty"], [T.alambre, "dobló un alambre"], [T.tubo, "y sacó comida del tubo"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🐦‍⬛", x: 750, y: 1000, s: 135, d: T.betty, mov: "late" },
        { e: "🪝", x: 330, y: 1290, s: 135, d: T.alambre },
        { e: "🧪", x: 750, y: 1290, s: 135, d: T.tubo, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.tubo, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.tubo+0.8, texto: "🐦‍⬛ herramientas hechas a pico" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
