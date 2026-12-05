import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/parpadeooscuro/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  quince: 3.24, // quince
  decima: 6.25, // décima
  final: 7.93, // final
  diez: 12.00, // diez
  hora: 15.05, // hora
  lagrimas: 18.18, // lágrimas
  bebes: 20.66, // bebés
  pantalla: 23.13, // pantalla
  secan: 25.67, // secan
  yp: 26.84, // ¿Y
  apaga: 28.66, // apaga
  rellena: 31.49, // rellena
  eso: 33.82, // eso
  fin: 36.95, // FIN
};

const FONDO = "#1E1E2A";
const P: Pieza[] = [
  { e: "👁️", x: 540, y: 1060, s: 300 },
  { e: "⚫", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.quince], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E015porminut: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.quince, T.diez], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "15", x: 330, y: 1080, s: 127, d: T.quince, mov: "crece", txt: true, color: C.white },
        { e: "⏱️", x: 750, y: 1080, s: 170, d: T.decima },
      ]}
      bucle={{ d: T.final, hasta: T.diez, texto: "por qué no lo notas: al final" }}
    />
  );
};

export const E1Unahoraaos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.diez, T.bebes], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.diez, "casi el 10 % del día"], [T.hora, "más de una hora a oscuras"], [T.lagrimas, "reparte las lágrimas"]]}
      piezas={[
        { e: "10 %", x: 330, y: 1000, s: 112, d: T.diez, mov: "crece", txt: true, color: C.yellow },
        { e: "⏰", x: 750, y: 1000, s: 150, d: T.hora, mov: "crece" },
        { e: "💧", x: 540, y: 1290, s: 150, d: T.lagrimas, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.lagrimas, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Pantallas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.bebes, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.bebes, "los bebés parpadean menos"], [T.pantalla, "frente a una pantalla, también"], [T.secan, "y se secan los ojos"]]}
      piezas={[
        { e: "👶", x: 330, y: 1000, s: 150, d: T.bebes, mov: "sube" },
        { e: "📱", x: 750, y: 1000, s: 150, d: T.pantalla, mov: "izq" },
        { e: "🏜️", x: 540, y: 1290, s: 150, d: T.secan, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.secan, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.secan, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elcerebror: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y los apagones?"], [T.apaga, "el cerebro apaga la visión"], [T.rellena, "y rellena con la imagen anterior"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🧠", x: 750, y: 1000, s: 150, d: T.apaga, mov: "late" },
        { e: "🖼️", x: 540, y: 1290, s: 150, d: T.rellena },
      ]}
      fx={[{ k: "destello", d: T.rellena, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.rellena+0.8, texto: "👁️ más de 1 hora al día a oscuras" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
