import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/emojiorigen/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  diario: 2.47, // diario
  japoneses: 4.66, // japoneses
  final: 5.89, // final
  noventa: 9.09, // noventa
  kurita: 10.54, // Kurita
  ciento: 11.60, // ciento
  doce: 16.44, // doce
  palabra: 20.73, // palabra
  dibujo: 23.27, // dibujo
  letra: 24.87, // letra
  casualidad: 27.34, // casualidad
  yp: 28.29, // ¿Y
  dieciseis: 30.25, // dieciséis
  museo: 32.22, // Museo
  nueva: 33.42, // Nueva
  eso: 34.33, // eso
  fin: 37.16, // FIN
};

const FONDO = "#2A2414";
const P: Pieza[] = [
  { e: "😀", x: 540, y: 1060, s: 300 },
  { e: "📱", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.diario], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Telefonosj: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.diario, T.noventa], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "📅", x: 330, y: 1080, s: 170, d: T.diario, mov: "late" },
        { e: "🇯🇵", x: 750, y: 1080, s: 170, d: T.japoneses },
      ]}
      bucle={{ d: T.final, hasta: T.noventa, texto: "dónde están expuestos: al final" }}
    />
  );
};

export const E1Kurita: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.noventa, T.palabra], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.noventa, "en 1999"], [T.kurita, "Shigetaka Kurita"], [T.ciento, "ciento setenta y seis"], [T.doce, "doce por doce píxeles"]]}
      piezas={[
        { e: "📅", x: 330, y: 1000, s: 135, d: T.noventa, mov: "flota" },
        { e: "👨‍🎨", x: 750, y: 1000, s: 135, d: T.kurita, mov: "crece" },
        { e: "176", x: 330, y: 1290, s: 101, d: T.ciento, mov: "crece", txt: true, color: C.yellow },
        { e: "12×12", x: 750, y: 1290, s: 101, d: T.doce, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.doce, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Dibujoylet: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.palabra, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.palabra, "la palabra emoji"], [T.dibujo, "e, dibujo"], [T.letra, "moji, letra"], [T.casualidad, "pura casualidad"]]}
      piezas={[
        { e: "💬", x: 330, y: 1000, s: 135, d: T.palabra, mov: "izq" },
        { e: "🖼️", x: 750, y: 1000, s: 135, d: T.dibujo, mov: "der" },
        { e: "🔤", x: 330, y: 1290, s: 135, d: T.letra, mov: "gira" },
        { e: "🎲", x: 750, y: 1290, s: 135, d: T.casualidad, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.casualidad, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.casualidad, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elmuseo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y expuestos?"], [T.dieciseis, "desde 2016"], [T.museo, "el Museo de Arte Moderno"], [T.nueva, "en Nueva York"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "📅", x: 750, y: 1000, s: 135, d: T.dieciseis, mov: "flota" },
        { e: "🏛️", x: 330, y: 1290, s: 135, d: T.museo, mov: "crece" },
        { e: "🗽", x: 750, y: 1290, s: 135, d: T.nueva, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.nueva, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.nueva+0.8, texto: "😀 el arte de los emojis" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
