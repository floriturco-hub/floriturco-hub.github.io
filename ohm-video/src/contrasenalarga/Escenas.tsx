import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/contrasenalarga/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  simbolos: 2.76, // símbolos
  frase: 3.78, // frase
  final: 6.11, // final
  millones: 10.33, // millones
  longitud: 13.93, // longitud
  multiplica: 15.86, // multiplica
  ocho: 18.04, // ocho
  veinte: 20.98, // veinte
  recordar: 23.71, // recordar
  famosa: 25.53, // famosa
  yp: 27.86, // ¿Y
  horas: 30.69, // horas
  siglos: 33.53, // siglos
  eso: 34.40, // eso
  fin: 36.66, // FIN
};

const FONDO = "#1A1E2A";
const P: Pieza[] = [
  { e: "🔐", x: 540, y: 1060, s: 300 },
  { e: "💻", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.simbolos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Simbolosof: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.simbolos, T.millones], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🔣", x: 330, y: 1080, s: 170, d: T.simbolos, mov: "late" },
        { e: "💬", x: 750, y: 1080, s: 170, d: T.frase },
      ]}
      bucle={{ d: T.final, hasta: T.millones, texto: "cuánto tardaría cada una: al final" }}
    />
  );
};

export const E1Lalongitud: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.millones, T.ocho], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.millones, "prueban millones por segundo"], [T.longitud, "lo que frena es la longitud"], [T.multiplica, "cada carácter multiplica"]]}
      piezas={[
        { e: "millones/s", x: 330, y: 1000, s: 112, d: T.millones, mov: "crece", txt: true, color: C.yellow },
        { e: "📏", x: 750, y: 1000, s: 150, d: T.longitud, mov: "crece" },
        { e: "✖️", x: 540, y: 1290, s: 150, d: T.multiplica, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.multiplica, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Facilderec: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.ocho, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.ocho, "ocho con símbolos"], [T.veinte, "vs. veinte letras"], [T.recordar, "la frase es fácil de recordar"], [T.famosa, "que no sea famosa"]]}
      piezas={[
        { e: "8", x: 330, y: 1000, s: 101, d: T.ocho, mov: "crece", txt: true, color: C.cyan },
        { e: "20", x: 750, y: 1000, s: 101, d: T.veinte, mov: "crece", txt: true, color: C.cyan },
        { e: "🧠", x: 330, y: 1290, s: 135, d: T.recordar, mov: "der" },
        { e: "🚫", x: 750, y: 1290, s: 135, d: T.famosa, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.famosa, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.famosa, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Horasvssig: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y cuánto tardarían?"], [T.horas, "la corta, en horas"], [T.siglos, "la frase, en siglos"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "⏰", x: 750, y: 1000, s: 150, d: T.horas },
        { e: "⏳", x: 540, y: 1290, s: 150, d: T.siglos, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.siglos, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.siglos+0.8, texto: "🔐 larga gana a rara" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
