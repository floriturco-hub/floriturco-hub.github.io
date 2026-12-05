import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/titanicinsumergible/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  frase: 2.84, // frase
  dios: 4.87, // Dios
  final: 6.73, // final
  dieciseis: 11.16, // dieciséis
  cuatro: 14.18, // cuatro
  cinco: 17.45, // cinco
  mamparos: 20.00, // mamparos
  botes: 22.66, // botes
  mitad: 23.67, // mitad
  yp: 25.38, // ¿Y
  publicidad: 28.22, // publicidad
  practicamente: 30.40, // prácticamente
  leyenda: 33.42, // leyenda
  eso: 35.09, // eso
  fin: 37.67, // FIN
};

const FONDO = "#14202E";
const P: Pieza[] = [
  { e: "🚢", x: 540, y: 1060, s: 300 },
  { e: "🧊", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.frase], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Nidios: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.frase, T.dieciseis], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "💬", x: 330, y: 1080, s: 170, d: T.frase, mov: "late" },
        { e: "☁️", x: 750, y: 1080, s: 170, d: T.dios },
      ]}
      bucle={{ d: T.final, hasta: T.dieciseis, texto: "de dónde salió la palabra: al final" }}
    />
  );
};

export const E116comparti: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.dieciseis, T.mamparos], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.dieciseis, "dieciséis compartimentos"], [T.cuatro, "aguantaba cuatro inundados"], [T.cinco, "el iceberg abrió cinco"]]}
      piezas={[
        { e: "16", x: 330, y: 1000, s: 112, d: T.dieciseis, mov: "crece", txt: true, color: C.yellow },
        { e: "4", x: 750, y: 1000, s: 112, d: T.cuatro, mov: "crece", txt: true, color: C.yellow },
        { e: "5", x: 540, y: 1290, s: 112, d: T.cinco, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.cinco, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Porarriba: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.mamparos, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.mamparos, "los mamparos no llegaban arriba"], [T.botes, "botes para la mitad"], [T.mitad, "de las personas"]]}
      piezas={[
        { e: "🧱", x: 330, y: 1000, s: 150, d: T.mamparos, mov: "sube" },
        { e: "🛶", x: 750, y: 1000, s: 150, d: T.botes, mov: "izq" },
        { e: "50 %", x: 540, y: 1290, s: 112, d: T.mitad, mov: "crece", txt: true, color: C.cyan },
      ]}
      fx={[{ k: "destello", d: T.mitad, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.mitad, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Laprensa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la palabra?"], [T.publicidad, "la naviera no lo prometió"], [T.practicamente, "«prácticamente insumergible»"], [T.leyenda, "la prensa la hizo leyenda"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "📢", x: 750, y: 1000, s: 135, d: T.publicidad, mov: "late" },
        { e: "📖", x: 330, y: 1290, s: 135, d: T.practicamente },
        { e: "📰", x: 750, y: 1290, s: 135, d: T.leyenda, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.leyenda, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.leyenda+0.8, texto: "🚢 nadie lo prometió" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
