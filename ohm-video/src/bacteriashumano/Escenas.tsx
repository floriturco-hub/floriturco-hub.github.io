import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/bacteriashumano/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  decadas: 2.25, // décadas
  diez: 3.85, // diez
  final: 6.47, // final
  dieciseis: 9.09, // dieciséis
  treinta: 12.95, // treinta
  bacterias: 16.76, // bacterias
  intestino: 18.40, // intestino
  una: 20.51, // una
  pequenas: 22.84, // pequeñas
  doscientos: 25.13, // doscientos
  yp: 26.35, // ¿Y
  setenta: 29.31, // setenta
  cuarenta: 30.84, // cuarenta
  eso: 32.15, // eso
  fin: 34.69, // FIN
};

const FONDO = "#1A2A26";
const P: Pieza[] = [
  { e: "🦠", x: 540, y: 1060, s: 300 },
  { e: "🧍", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.decadas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E010a1: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.decadas, T.dieciseis], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "📜", x: 330, y: 1080, s: 170, d: T.decadas, mov: "late" },
        { e: "10 a 1", x: 750, y: 1080, s: 127, d: T.diez, mov: "crece", txt: true, color: C.white },
      ]}
      bucle={{ d: T.final, hasta: T.dieciseis, texto: "de dónde salió: al final" }}
    />
  );
};

export const E1Sevolvioac: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.dieciseis, T.una], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.dieciseis, "en 2016 se volvió a contar"], [T.treinta, "30 billones de células tuyas"], [T.bacterias, "y 38 billones de bacterias"], [T.intestino, "casi todas en el intestino"]]}
      piezas={[
        { e: "🗓️", x: 330, y: 1000, s: 135, d: T.dieciseis, mov: "flota" },
        { e: "30 billones", x: 750, y: 1000, s: 101, d: T.treinta, mov: "crece", txt: true, color: C.yellow },
        { e: "🦠", x: 330, y: 1290, s: 135, d: T.bacterias, mov: "cae" },
        { e: "🫃", x: 750, y: 1290, s: 135, d: T.intestino, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.intestino, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Unaauna: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.una, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.una, "más o menos una a una"], [T.pequenas, "son muy pequeñas"], [T.doscientos, "juntas pesan unos 200 gramos"]]}
      piezas={[
        { e: "1 a 1", x: 330, y: 1000, s: 112, d: T.una, mov: "crece", txt: true, color: C.cyan },
        { e: "🔬", x: 750, y: 1000, s: 150, d: T.pequenas, mov: "der" },
        { e: "200 g", x: 540, y: 1290, s: 112, d: T.doscientos, mov: "crece", txt: true, color: C.cyan },
      ]}
      fx={[{ k: "destello", d: T.doscientos, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.doscientos, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Uncalculov: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el número viejo?"], [T.setenta, "un cálculo de los años 70"], [T.cuarenta, "sin revisar en 40 años"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🧮", x: 750, y: 1000, s: 150, d: T.setenta },
        { e: "🗓️", x: 540, y: 1290, s: 150, d: T.cuarenta, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.cuarenta, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.cuarenta+0.8, texto: "🦠 mitad bacteria, no 10 veces" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
