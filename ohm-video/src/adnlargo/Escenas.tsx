import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/adnlargo/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  instrucciones: 3.75, // instrucciones
  arena: 7.27, // arena
  final: 8.22, // final
  metros: 13.38, // metros
  histonas: 17.24, // histonas
  ovillo: 21.09, // ovillo
  enredarse: 22.69, // enredarse
  leer: 25.82, // leer
  billones: 27.71, // billones
  yp: 29.19, // ¿Y
  sol: 32.95, // Sol
  cincuenta: 34.26, // cincuenta
  eso: 35.85, // eso
  fin: 37.89, // FIN
};

const FONDO = "#16202A";
const P: Pieza[] = [
  { e: "🧬", x: 540, y: 1060, s: 300 },
  { e: "☀️", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.instrucciones], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Unnucleodi: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.instrucciones, T.metros], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "📜", x: 330, y: 1080, s: 170, d: T.instrucciones, mov: "late" },
        { e: "⏳", x: 750, y: 1080, s: 170, d: T.arena },
      ]}
      bucle={{ d: T.final, hasta: T.metros, texto: "hasta dónde llegaría: al final" }}
    />
  );
};

export const E1Dosmetros: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.metros, T.enredarse], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.metros, "dos metros de ADN"], [T.histonas, "carretes llamados histonas"], [T.ovillo, "como un ovillo"]]}
      piezas={[
        { e: "2 m", x: 330, y: 1000, s: 112, d: T.metros, mov: "crece", txt: true, color: C.yellow },
        { e: "🧵", x: 750, y: 1000, s: 150, d: T.histonas, mov: "crece" },
        { e: "🧶", x: 540, y: 1290, s: 150, d: T.ovillo, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.ovillo, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Bienguarda: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.enredarse, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.enredarse, "sin enredarse"], [T.leer, "la parte que necesita leer"], [T.billones, "de células"]]}
      piezas={[
        { e: "🪢", x: 330, y: 1000, s: 150, d: T.enredarse, mov: "sube" },
        { e: "📖", x: 750, y: 1000, s: 150, d: T.leer, mov: "izq" },
        { e: "30 billones", x: 540, y: 1290, s: 112, d: T.billones, mov: "crece", txt: true, color: C.cyan },
      ]}
      fx={[{ k: "destello", d: T.billones, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.billones, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Alsol: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y todo junto?"], [T.sol, "iría al Sol"], [T.cincuenta, "más de cincuenta veces"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "☀️", x: 750, y: 1000, s: 150, d: T.sol, mov: "late" },
        { e: "50", x: 540, y: 1290, s: 112, d: T.cincuenta, mov: "crece", txt: true, color: C.white },
      ]}
      fx={[{ k: "destello", d: T.cincuenta, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.cincuenta+0.8, texto: "🧬 un hilo hasta el Sol" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
