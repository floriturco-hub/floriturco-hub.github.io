import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/siesta/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  tarde: 2.33, // tarde
  ojos: 2.84, // ojos
  final: 4.95, // final
  reloj: 7.93, // reloj
  madrugada: 11.13, // madrugada
  dos: 12.29, // dos
  almuerces: 15.46, // almuerces
  ideal: 18.84, // ideal
  diez: 19.71, // diez
  profundo: 22.84, // profundo
  aturdido: 24.07, // aturdido
  yp: 24.87, // ¿Y
  veintiseis: 26.51, // veintiséis
  pilotos: 27.64, // pilotos
  treinta: 29.60, // treinta
  eso: 31.45, // eso
  fin: 32.87, // FIN
};

const FONDO = "#2A2418";
const P: Pieza[] = [
  { e: "😴", x: 540, y: 1060, s: 300 },
  { e: "🍝", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.tarde], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Amediatard: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.tarde, T.reloj], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🌇", x: 330, y: 1080, s: 170, d: T.tarde, mov: "late" },
        { e: "😴", x: 750, y: 1080, s: 170, d: T.ojos },
      ]}
      bucle={{ d: T.final, hasta: T.reloj, texto: "lo que descubrió la NASA: al final" }}
    />
  );
};

export const E1Elbajon: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.reloj, T.ideal], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.reloj, "un reloj interno"], [T.madrugada, "de madrugada"], [T.dos, "entre las dos y las cuatro"], [T.almuerces, "aunque no almuerces"]]}
      piezas={[
        { e: "⏰", x: 330, y: 1000, s: 135, d: T.reloj, mov: "flota" },
        { e: "🌙", x: 750, y: 1000, s: 135, d: T.madrugada, mov: "crece" },
        { e: "2-4 pm", x: 330, y: 1290, s: 101, d: T.dos, mov: "crece", txt: true, color: C.yellow },
        { e: "🍝", x: 750, y: 1290, s: 135, d: T.almuerces, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.almuerces, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Lasiestaid: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.ideal, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.ideal, "la siesta ideal"], [T.diez, "entre diez y veinte"], [T.profundo, "sueño profundo"], [T.aturdido, "despiertas aturdido"]]}
      piezas={[
        { e: "😴", x: 330, y: 1000, s: 135, d: T.ideal, mov: "izq" },
        { e: "10-20 min", x: 750, y: 1000, s: 101, d: T.diez, mov: "crece", txt: true, color: C.cyan },
        { e: "🌀", x: 330, y: 1290, s: 135, d: T.profundo, mov: "gira" },
        { e: "😵", x: 750, y: 1290, s: 135, d: T.aturdido, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.aturdido, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.aturdido, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Lanasa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la NASA?"], [T.veintiseis, "veintiséis minutos"], [T.pilotos, "con pilotos"], [T.treinta, "un treinta y cuatro por ciento"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "26 min", x: 750, y: 1000, s: 101, d: T.veintiseis, mov: "crece", txt: true, color: C.white },
        { e: "👨‍✈️", x: 330, y: 1290, s: 135, d: T.pilotos, mov: "crece" },
        { e: "+34 %", x: 750, y: 1290, s: 101, d: T.treinta, mov: "crece", txt: true, color: C.white },
      ]}
      fx={[{ k: "destello", d: T.treinta, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.treinta+0.8, texto: "🚀 la siesta espacial" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
