import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pelofuerte/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  cabello: 2.47, // cabello
  arrancas: 4.07, // arrancas
  final: 6.91, // final
  queratina: 11.27, // queratina
  espirales: 13.24, // espirales
  cuerda: 15.42, // cuerda
  gramos: 18.33, // gramos
  manzana: 20.29, // manzana
  tercio: 23.09, // tercio
  mojado: 25.31, // mojado
  metales: 31.49, // metales
  yp: 32.36, // ¿Y
  cien: 33.82, // cien
  toneladas: 36.22, // toneladas
  elefantes: 37.49, // elefantes
  eso: 38.62, // eso
  fin: 40.58, // FIN
};

const FONDO = "#22180F";
const P: Pieza[] = [
  { e: "💇", x: 540, y: 1060, s: 300 },
  { e: "🏋️", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.cabello], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Parecefrag: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cabello, T.queratina], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "💇", x: 330, y: 1080, s: 170, d: T.cabello, mov: "late" },
        { e: "🤏", x: 750, y: 1080, s: 170, d: T.arrancas },
      ]}
      bucle={{ d: T.final, hasta: T.queratina, texto: "cuánto aguanta toda la cabeza: al final" }}
    />
  );
};

export const E1Unacuerda: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.queratina, T.gramos], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.queratina, "hecho de queratina"], [T.espirales, "enrollada en espirales"], [T.cuerda, "como una cuerda"]]}
      piezas={[
        { e: "🧬", x: 330, y: 1000, s: 150, d: T.queratina, mov: "flota" },
        { e: "🌀", x: 750, y: 1000, s: 150, d: T.espirales, mov: "crece" },
        { e: "🪢", x: 540, y: 1290, s: 150, d: T.cuerda, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.cuerda, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Ciengramos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.gramos, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.gramos, "cien gramos"], [T.manzana, "como una manzana"], [T.tercio, "estira un tercio"], [T.mojado, "mojado aguanta menos"], [T.metales, "como algunos metales"]]}
      piezas={[
        { e: "100 g", x: 290, y: 1000, s: 90, d: T.gramos, mov: "crece", txt: true, color: C.cyan },
        { e: "🍎", x: 540, y: 1000, s: 120, d: T.manzana, mov: "izq" },
        { e: "📏", x: 790, y: 1000, s: 120, d: T.tercio, mov: "der" },
        { e: "💧", x: 400, y: 1290, s: 120, d: T.mojado, mov: "gira" },
        { e: "🔩", x: 680, y: 1290, s: 120, d: T.metales, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.metales, x: 680, y: 1290, color: C.cyan }, { k: "particulas", d: T.metales, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Doselefant: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y toda la cabeza?"], [T.cien, "cabellos"], [T.toneladas, "diez toneladas"], [T.elefantes, "dos elefantes"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "100.000", x: 750, y: 1000, s: 101, d: T.cien, mov: "crece", txt: true, color: C.white },
        { e: "10 t", x: 330, y: 1290, s: 101, d: T.toneladas, mov: "crece", txt: true, color: C.white },
        { e: "🐘", x: 750, y: 1290, s: 135, d: T.elefantes, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.elefantes, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.elefantes+0.8, texto: "💇 una cuerda en tu cabeza" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
