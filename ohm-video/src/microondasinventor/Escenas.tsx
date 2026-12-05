import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/microondasinventor/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  accidente: 2.22, // accidente
  chocolate: 3.42, // chocolate
  final: 4.58, // final
  spencer: 9.89, // Spencer
  magnetrones: 11.05, // magnetrones
  radares: 12.69, // radares
  bolsillo: 15.05, // bolsillo
  maiz: 17.53, // maíz
  palomitas: 19.27, // palomitas
  huevo: 20.80, // huevo
  agua: 24.66, // agua
  yp: 28.00, // ¿Y
  metros: 29.96, // metros
  kilos: 32.66, // kilos
  refrigerador: 33.53, // refrigerador
  eso: 34.55, // eso
  fin: 37.02, // FIN
};

const FONDO = "#2A1E14";
const P: Pieza[] = [
  { e: "📡", x: 540, y: 1060, s: 300 },
  { e: "🍫", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.accidente], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Unaccident: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.accidente, T.spencer], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "💥", x: 330, y: 1080, s: 170, d: T.accidente, mov: "late" },
        { e: "🍫", x: 750, y: 1080, s: 170, d: T.chocolate },
      ]}
      bucle={{ d: T.final, hasta: T.spencer, texto: "cuánto pesaba el primero: al final" }}
    />
  );
};

export const E1Percyspenc: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.spencer, T.maiz], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.spencer, "Percy Spencer"], [T.magnetrones, "los magnetrones"], [T.radares, "de los radares"], [T.bolsillo, "el chocolate del bolsillo"]]}
      piezas={[
        { e: "👨‍🔬", x: 330, y: 1000, s: 135, d: T.spencer, mov: "flota" },
        { e: "📡", x: 750, y: 1000, s: 135, d: T.magnetrones, mov: "crece" },
        { e: "📡", x: 330, y: 1290, s: 135, d: T.radares, mov: "cae" },
        { e: "🍫", x: 750, y: 1290, s: 135, d: T.bolsillo, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.bolsillo, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Palomitas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.maiz, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.maiz, "granos de maíz"], [T.palomitas, "como palomitas"], [T.huevo, "un huevo estalló"], [T.agua, "moléculas de agua"]]}
      piezas={[
        { e: "🌽", x: 330, y: 1000, s: 135, d: T.maiz, mov: "izq" },
        { e: "🍿", x: 750, y: 1000, s: 135, d: T.palomitas, mov: "der" },
        { e: "🥚", x: 330, y: 1290, s: 135, d: T.huevo, mov: "gira" },
        { e: "💧", x: 750, y: 1290, s: 135, d: T.agua, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.agua, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.agua, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Ungigante: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el primero?"], [T.metros, "casi dos metros"], [T.kilos, "trescientos cuarenta kilos"], [T.refrigerador, "como un refrigerador"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "2 m", x: 750, y: 1000, s: 101, d: T.metros, mov: "crece", txt: true, color: C.white },
        { e: "340 kg", x: 330, y: 1290, s: 101, d: T.kilos, mov: "crece", txt: true, color: C.white },
        { e: "🧊", x: 750, y: 1290, s: 135, d: T.refrigerador, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.refrigerador, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.refrigerador+0.8, texto: "📡 un radar en la cocina" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
