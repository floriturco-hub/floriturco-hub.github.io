import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/submarinolastre/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  acero: 2.54, // acero
  toneladas: 3.49, // toneladas
  final: 6.25, // final
  casco: 8.87, // casco
  lastre: 11.64, // lastre
  valvulas: 13.60, // válvulas
  hunde: 18.87, // hunde
  comprimido: 20.91, // comprimido
  expulsa: 22.69, // expulsa
  flotar: 24.07, // flotar
  equilibran: 25.82, // equilibran
  yp: 28.58, // ¿Y
  peces: 29.82, // peces
  vejiga: 31.71, // vejiga
  eso: 33.02, // eso
  fin: 35.27, // FIN
};

const FONDO = "#14202E";
const P: Pieza[] = [
  { e: "🚢", x: 540, y: 1060, s: 300 },
  { e: "🌊", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.acero], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Untubodeac: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.acero, T.casco], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🔩", x: 330, y: 1080, s: 170, d: T.acero, mov: "late" },
        { e: "⚖️", x: 750, y: 1080, s: 170, d: T.toneladas },
      ]}
      bucle={{ d: T.final, hasta: T.casco, texto: "qué animal hace lo mismo: al final" }}
    />
  );
};

export const E1Tanquesdel: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.casco, T.comprimido], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.casco, "entre su casco"], [T.lastre, "tanques de lastre"], [T.valvulas, "abre las válvulas"], [T.hunde, "se hunde"]]}
      piezas={[
        { e: "🚢", x: 330, y: 1000, s: 135, d: T.casco, mov: "flota" },
        { e: "🛢️", x: 750, y: 1000, s: 135, d: T.lastre, mov: "crece" },
        { e: "🔧", x: 330, y: 1290, s: 135, d: T.valvulas, mov: "cae" },
        { e: "⬇️", x: 750, y: 1290, s: 135, d: T.hunde, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.hunde, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Airecompri: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.comprimido, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.comprimido, "aire comprimido"], [T.expulsa, "expulsa el agua"], [T.flotar, "vuelve a flotar"], [T.equilibran, "tanques pequeños"]]}
      piezas={[
        { e: "💨", x: 330, y: 1000, s: 135, d: T.comprimido, mov: "izq" },
        { e: "💦", x: 750, y: 1000, s: 135, d: T.expulsa, mov: "der" },
        { e: "⬆️", x: 330, y: 1290, s: 135, d: T.flotar, mov: "gira" },
        { e: "⚖️", x: 750, y: 1290, s: 135, d: T.equilibran, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.equilibran, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.equilibran, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elpez: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el animal?"], [T.peces, "los peces"], [T.vejiga, "vejiga natatoria"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🐟", x: 750, y: 1000, s: 150, d: T.peces, mov: "flota" },
        { e: "🎈", x: 540, y: 1290, s: 150, d: T.vejiga, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.vejiga, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.vejiga+0.8, texto: "🌊 subir y bajar" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
