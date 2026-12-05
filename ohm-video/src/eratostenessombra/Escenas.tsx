import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/eratostenessombra/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  griego: 4.76, // griego
  egipto: 7.27, // Egipto
  final: 8.44, // final
  eratostenes: 10.69, // Eratóstenes
  siena: 12.07, // Siena
  pozo: 15.78, // pozo
  alejandria: 19.27, // Alejandría
  palo: 21.16, // palo
  siete: 24.95, // siete
  veces: 29.96, // veces
  yp: 32.36, // ¿Y
  quince: 36.76, // quince
  eso: 38.11, // eso
  fin: 40.29, // FIN
};

const FONDO = "#2A2416";
const P: Pieza[] = [
  { e: "🌍", x: 540, y: 1060, s: 300 },
  { e: "📏", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.griego], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Sinsalirde: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.griego, T.eratostenes], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🏛️", x: 330, y: 1080, s: 170, d: T.griego, mov: "late" },
        { e: "🇪🇬", x: 750, y: 1080, s: 170, d: T.egipto },
      ]}
      bucle={{ d: T.final, hasta: T.eratostenes, texto: "cuánto se equivocó: al final" }}
    />
  );
};

export const E1Elpozo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.eratostenes, T.alejandria], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.eratostenes, "Eratóstenes leyó algo"], [T.siena, "en Siena, al mediodía"], [T.pozo, "el sol llegaba al fondo de un pozo"]]}
      piezas={[
        { e: "👴", x: 330, y: 1000, s: 150, d: T.eratostenes, mov: "flota" },
        { e: "🏜️", x: 750, y: 1000, s: 150, d: T.siena, mov: "crece" },
        { e: "🕳️", x: 540, y: 1290, s: 150, d: T.pozo, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.pozo, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Lasombra: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.alejandria, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.alejandria, "en Alejandría"], [T.palo, "un palo sí daba sombra"], [T.siete, "la sombra medía 7 grados"], [T.veces, "la Tierra medía 50 veces más"]]}
      piezas={[
        { e: "🏛️", x: 330, y: 1000, s: 135, d: T.alejandria, mov: "sube" },
        { e: "📍", x: 750, y: 1000, s: 135, d: T.palo, mov: "izq" },
        { e: "7°", x: 330, y: 1290, s: 101, d: T.siete, mov: "crece", txt: true, color: C.cyan },
        { e: "×50", x: 750, y: 1290, s: 101, d: T.veces, mov: "crece", txt: true, color: C.cyan },
      ]}
      fx={[{ k: "destello", d: T.veces, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.veces, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Casiexacto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y cuánto se equivocó?"], [T.quince, "entre un 2 y un 15 %"]]}
      piezas={[
        { e: "❓", x: 330, y: 1080, s: 170, d: T.yp, mov: "late" },
        { e: "2-15 %", x: 750, y: 1080, s: 127, d: T.quince, mov: "crece", txt: true, color: C.white },
      ]}
      fx={[{ k: "destello", d: T.quince, x: 750, y: 1080, color: C.yellow }]}
      tarjeta={{ d: T.quince+0.8, texto: "🌍 medida con un palo y un pozo" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
