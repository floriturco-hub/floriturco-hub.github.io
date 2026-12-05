import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/polvopiel/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  escuchaste: 2.54, // escuchaste
  muerta: 4.95, // muerta
  final: 6.25, // final
  millones: 9.82, // millones
  acaros: 12.04, // ácaros
  cientos: 15.86, // cientos
  sesenta: 19.13, // sesenta
  zapatos: 22.47, // zapatos
  polen: 23.38, // polen
  ventanas: 26.07, // ventanas
  yp: 26.91, // ¿Y
  fibras: 27.86, // fibras
  mascotas: 29.78, // mascotas
  algo: 32.58, // algo
  eso: 33.67, // eso
  fin: 36.29, // FIN
};

const FONDO = "#26222A";
const P: Pieza[] = [
  { e: "🧹", x: 540, y: 1060, s: 300 },
  { e: "🧍", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.escuchaste], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Pielmuerta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.escuchaste, T.millones], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "👂", x: 330, y: 1080, s: 170, d: T.escuchaste, mov: "late" },
        { e: "💀", x: 750, y: 1080, s: 170, d: T.muerta },
      ]}
      bucle={{ d: T.final, hasta: T.millones, texto: "de dónde viene: al final" }}
    />
  );
};

export const E1Sisoltamos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.millones, T.sesenta], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.millones, "millones de escamas al día"], [T.acaros, "y los ácaros se las comen"], [T.cientos, "se estudiaron cientos de casas"]]}
      piezas={[
        { e: "millones", x: 330, y: 1000, s: 112, d: T.millones, mov: "crece", txt: true, color: C.yellow },
        { e: "🕷️", x: 750, y: 1000, s: 150, d: T.acaros, mov: "crece" },
        { e: "🏠", x: 540, y: 1290, s: 150, d: T.cientos, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.cientos, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Vienedefue: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.sesenta, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.sesenta, "hasta el 60 % entra de la calle"], [T.zapatos, "tierra en los zapatos"], [T.polen, "polen y partículas del aire"], [T.ventanas, "que se cuelan por las ventanas"]]}
      piezas={[
        { e: "60 %", x: 330, y: 1000, s: 101, d: T.sesenta, mov: "crece", txt: true, color: C.cyan },
        { e: "👟", x: 750, y: 1000, s: 135, d: T.zapatos, mov: "izq" },
        { e: "🌼", x: 330, y: 1290, s: 135, d: T.polen, mov: "der" },
        { e: "🪟", x: 750, y: 1290, s: 135, d: T.ventanas, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.ventanas, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.ventanas, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Unpocodeto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el resto?"], [T.fibras, "fibras de ropa y alfombras"], [T.mascotas, "pelo de mascotas"], [T.algo, "y algo de piel"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🧶", x: 750, y: 1000, s: 135, d: T.fibras },
        { e: "🐕", x: 330, y: 1290, s: 135, d: T.mascotas, mov: "flota" },
        { e: "🧍", x: 750, y: 1290, s: 135, d: T.algo, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.algo, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.algo+0.8, texto: "🧹 más calle que piel" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
