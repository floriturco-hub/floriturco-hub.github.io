import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cocosuero/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  verde: 3.06, // verde
  esteril: 3.96, // estéril
  final: 6.69, // final
  forma: 10.54, // forma
  cascara: 12.58, // cáscara
  bacterias: 14.18, // bacterias
  potasio: 16.66, // potasio
  naturaleza: 18.73, // naturaleza
  sodio: 22.25, // sodio
  peligroso: 24.29, // peligroso
  yp: 25.16, // ¿Y
  guerra: 26.91, // Guerra
  vena: 29.27, // vena
  vida: 32.00, // vida
  eso: 32.84, // eso
  fin: 35.05, // FIN
};

const FONDO = "#1E2A1E";
const P: Pieza[] = [
  { e: "🥥", x: 540, y: 1060, s: 300 },
  { e: "💉", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.verde], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Aguaesteri: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.verde, T.forma], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🥥", x: 330, y: 1080, s: 170, d: T.verde, mov: "late" },
        { e: "✨", x: 750, y: 1080, s: 170, d: T.esteril },
      ]}
      bucle={{ d: T.final, hasta: T.forma, texto: "la emergencia real: al final" }}
    />
  );
};

export const E1Dentrodelf: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.forma, T.potasio], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.forma, "se forma dentro del fruto"], [T.cascara, "protegida por la cáscara"], [T.bacterias, "sin bacterias"]]}
      piezas={[
        { e: "🥥", x: 330, y: 1000, s: 150, d: T.forma, mov: "flota" },
        { e: "🛡️", x: 750, y: 1000, s: 150, d: T.cascara, mov: "crece" },
        { e: "🚫", x: 540, y: 1290, s: 150, d: T.bacterias, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.bacterias, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Noessuero: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.potasio, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.potasio, "tiene potasio"], [T.naturaleza, "«el suero de la naturaleza»"], [T.sodio, "pero tiene poco sodio"], [T.peligroso, "en la sangre, peligroso"]]}
      piezas={[
        { e: "K", x: 330, y: 1000, s: 101, d: T.potasio, mov: "crece", txt: true, color: C.cyan },
        { e: "🌴", x: 750, y: 1000, s: 135, d: T.naturaleza, mov: "izq" },
        { e: "Na", x: 330, y: 1290, s: 101, d: T.sodio, mov: "crece", txt: true, color: C.cyan },
        { e: "⚠️", x: 750, y: 1290, s: 135, d: T.peligroso, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.peligroso, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.peligroso, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Enlaguerra: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la emergencia?"], [T.guerra, "en la Segunda Guerra Mundial"], [T.vena, "la usaron por vena"], [T.vida, "y salvó vidas"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🪖", x: 750, y: 1000, s: 135, d: T.guerra },
        { e: "💉", x: 330, y: 1290, s: 135, d: T.vena, mov: "flota" },
        { e: "❤️", x: 750, y: 1290, s: 135, d: T.vida, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.vida, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.vida+0.8, texto: "🥥 solo en emergencias" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
