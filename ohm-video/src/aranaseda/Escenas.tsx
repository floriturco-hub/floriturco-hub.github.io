import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/aranaseda/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  hilo: 1.85, // hilo
  fino: 3.13, // fino
  final: 5.16, // final
  acero: 11.49, // acero
  nailon: 13.16, // nailon
  tercio: 15.09, // tercio
  liquida: 17.45, // líquida
  hileras: 20.40, // hileras
  siete: 23.34, // siete
  yp: 27.56, // ¿Y
  lapiz: 31.31, // lápiz
  avion: 32.73, // avión
  eso: 33.82, // eso
  fin: 36.73, // FIN
};

const FONDO = "#1A1A22";
const P: Pieza[] = [
  { e: "🕷️", x: 540, y: 1060, s: 300 },
  { e: "🔩", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.hilo], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Casiinvisi: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.hilo, T.acero], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🕸️", x: 330, y: 1080, s: 170, d: T.hilo, mov: "late" },
        { e: "🧵", x: 750, y: 1080, s: 170, d: T.fino },
      ]}
      bucle={{ d: T.final, hasta: T.acero, texto: "qué podría detener: al final" }}
    />
  );
};

export const E1Masfuerte: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.acero, T.liquida], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.acero, "más tirón que el acero"], [T.nailon, "más elástica que el nailon"], [T.tercio, "estirarse un tercio"]]}
      piezas={[
        { e: "🔩", x: 330, y: 1000, s: 150, d: T.acero, mov: "flota" },
        { e: "🧶", x: 750, y: 1000, s: 150, d: T.nailon, mov: "crece" },
        { e: "📏", x: 540, y: 1290, s: 150, d: T.tercio, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.tercio, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Fabricades: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.liquida, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.liquida, "la guarda líquida"], [T.hileras, "sale por sus hileras"], [T.siete, "tipos de seda"]]}
      piezas={[
        { e: "💧", x: 330, y: 1000, s: 150, d: T.liquida, mov: "sube" },
        { e: "🕷️", x: 750, y: 1000, s: 150, d: T.hileras, mov: "izq" },
        { e: "7", x: 540, y: 1290, s: 112, d: T.siete, mov: "crece", txt: true, color: C.cyan },
      ]}
      fx={[{ k: "destello", d: T.siete, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.siete, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Unaredgiga: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la red gigante?"], [T.lapiz, "del grosor de un lápiz"], [T.avion, "frenar un avión"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "✏️", x: 750, y: 1000, s: 150, d: T.lapiz, mov: "late" },
        { e: "✈️", x: 540, y: 1290, s: 150, d: T.avion },
      ]}
      fx={[{ k: "destello", d: T.avion, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.avion+0.8, texto: "🕷️ acero de araña" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
