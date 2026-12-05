import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/malaltura/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  cuatro: 2.04, // cuatro
  playa: 5.46, // playa
  final: 6.47, // final
  presion: 10.47, // presión
  respiracion: 14.33, // respiración
  cuarenta: 17.49, // cuarenta
  sangre: 19.27, // sangre
  nauseas: 22.55, // náuseas
  globulos: 26.73, // glóbulos
  yp: 28.02, // ¿Y
  andes: 29.82, // Andes
  miles: 31.78, // miles
  eso: 35.89, // eso
  fin: 37.38, // FIN
};

const FONDO = "#1A2630";
const P: Pieza[] = [
  { e: "🏔️", x: 540, y: 1060, s: 300 },
  { e: "😵", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.cuatro], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Mismooxige: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cuatro, T.presion], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "4000 m", x: 330, y: 1080, s: 127, d: T.cuatro, mov: "crece", txt: true, color: C.white },
        { e: "🏖️", x: 750, y: 1080, s: 170, d: T.playa },
      ]}
      bucle={{ d: T.final, hasta: T.presion, texto: "quién no se marea: al final" }}
    />
  );
};

export const E1Menospresi: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.presion, T.sangre], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.presion, "lo que cambia es la presión"], [T.respiracion, "en cada respiración"], [T.cuarenta, "entra un 40 % menos de oxígeno"]]}
      piezas={[
        { e: "🎈", x: 330, y: 1000, s: 150, d: T.presion, mov: "flota" },
        { e: "🫁", x: 750, y: 1000, s: 150, d: T.respiracion, mov: "crece" },
        { e: "−40 %", x: 540, y: 1290, s: 112, d: T.cuarenta, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.cuarenta, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Maldealtur: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.sangre, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.sangre, "la sangre se carga peor"], [T.nauseas, "dolor de cabeza y náuseas"], [T.globulos, "el cuerpo hace más glóbulos rojos"]]}
      piezas={[
        { e: "🩸", x: 330, y: 1000, s: 150, d: T.sangre, mov: "sube" },
        { e: "🤢", x: 750, y: 1000, s: 150, d: T.nauseas, mov: "izq" },
        { e: "🔴", x: 540, y: 1290, s: 150, d: T.globulos, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.globulos, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.globulos, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Adaptados: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y quienes viven arriba?"], [T.andes, "en los Andes, el Tíbet y Etiopía"], [T.miles, "miles de años cambiaron su sangre"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🏔️", x: 750, y: 1000, s: 150, d: T.andes, mov: "late" },
        { e: "🧬", x: 540, y: 1290, s: 150, d: T.miles },
      ]}
      fx={[{ k: "destello", d: T.miles, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.miles+0.8, texto: "🏔️ el aire está menos apretado" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
