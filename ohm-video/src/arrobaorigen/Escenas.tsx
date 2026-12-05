import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/arrobaorigen/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  correo: 2.47, // correo
  quinientos: 4.47, // quinientos
  final: 5.82, // final
  portugal: 9.38, // Portugal
  peso: 11.42, // peso
  kilos: 12.65, // kilos
  vino: 14.80, // vino
  mercaderes: 16.80, // mercaderes
  circulo: 19.49, // círculo
  ingles: 20.44, // inglés
  maquinas: 26.84, // máquinas
  yp: 28.17, // ¿Y
  setenta: 30.25, // setenta
  tomlinson: 32.00, // Tomlinson
  computadora: 35.42, // computadora
  eso: 36.55, // eso
  fin: 37.74, // FIN
};

const FONDO = "#1A1E2A";
const P: Pieza[] = [
  { e: "📧", x: 540, y: 1060, s: 300 },
  { e: "@", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.correo], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Unsimbolov: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.correo, T.portugal], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "📧", x: 330, y: 1080, s: 170, d: T.correo, mov: "late" },
        { e: "500 años", x: 750, y: 1080, s: 127, d: T.quinientos, mov: "crece", txt: true, color: C.white },
      ]}
      bucle={{ d: T.final, hasta: T.portugal, texto: "quién la puso en el correo: al final" }}
    />
  );
};

export const E1Unamedida: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.portugal, T.mercaderes], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.portugal, "España y Portugal"], [T.peso, "una medida de peso"], [T.kilos, "once kilos y medio"], [T.vino, "vino, aceite y trigo"]]}
      piezas={[
        { e: "🇵🇹", x: 330, y: 1000, s: 135, d: T.portugal, mov: "flota" },
        { e: "⚖️", x: 750, y: 1000, s: 135, d: T.peso, mov: "crece" },
        { e: "11,5 kg", x: 330, y: 1290, s: 101, d: T.kilos, mov: "crece", txt: true, color: C.yellow },
        { e: "🍷", x: 750, y: 1290, s: 135, d: T.vino, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.vino, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Alpreciode: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.mercaderes, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.mercaderes, "los mercaderes"], [T.circulo, "una a en un círculo"], [T.ingles, "en inglés"], [T.maquinas, "en las máquinas de escribir"]]}
      piezas={[
        { e: "🧔", x: 330, y: 1000, s: 135, d: T.mercaderes, mov: "izq" },
        { e: "⭕", x: 750, y: 1000, s: 135, d: T.circulo, mov: "der" },
        { e: "🇬🇧", x: 330, y: 1290, s: 135, d: T.ingles, mov: "gira" },
        { e: "⌨️", x: 750, y: 1290, s: 135, d: T.maquinas, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.maquinas, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.maquinas, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Raytomlins: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el primer correo?"], [T.setenta, "en mil novecientos setenta y uno"], [T.tomlinson, "Ray Tomlinson"], [T.computadora, "usuario y computadora"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "1971", x: 750, y: 1000, s: 101, d: T.setenta, mov: "crece", txt: true, color: C.white },
        { e: "👨‍💻", x: 330, y: 1290, s: 135, d: T.tomlinson, mov: "crece" },
        { e: "💻", x: 750, y: 1290, s: 135, d: T.computadora, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.computadora, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.computadora+0.8, texto: "@ medio kilo de historia" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
