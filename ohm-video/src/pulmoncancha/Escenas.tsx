import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pulmoncancha/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  pecho: 3.27, // pecho
  balones: 4.80, // balones
  final: 6.51, // final
  tubos: 10.98, // tubos
  trescientos: 13.82, // trescientos
  bolsitas: 15.74, // bolsitas
  oxigeno: 18.84, // oxígeno
  superficie: 21.45, // superficie
  area: 24.44, // área
  toalla: 28.29, // toalla
  yp: 29.75, // ¿Y
  alveolos: 32.29, // alvéolos
  cuadrados: 35.20, // cuadrados
  tenis: 37.02, // tenis
  eso: 38.00, // eso
  fin: 40.36, // FIN
};

const FONDO = "#1A2430";
const P: Pieza[] = [
  { e: "🫁", x: 540, y: 1060, s: 300 },
  { e: "🎾", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.pecho], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Entupecho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.pecho, T.tubos], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🫁", x: 330, y: 1080, s: 170, d: T.pecho, mov: "late" },
        { e: "🎈", x: 750, y: 1080, s: 170, d: T.balones },
      ]}
      bucle={{ d: T.final, hasta: T.tubos, texto: "con qué se compara su superficie: al final" }}
    />
  );
};

export const E1Alveolos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.tubos, T.superficie], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.tubos, "los tubos se dividen"], [T.trescientos, "de alvéolos"], [T.bolsitas, "bolsitas diminutas"], [T.oxigeno, "el oxígeno pasa a la sangre"]]}
      piezas={[
        { e: "🌳", x: 330, y: 1000, s: 135, d: T.tubos, mov: "flota" },
        { e: "300 millones", x: 750, y: 1000, s: 101, d: T.trescientos, mov: "crece", txt: true, color: C.yellow },
        { e: "🫧", x: 330, y: 1290, s: 135, d: T.bolsitas, mov: "cae" },
        { e: "💨", x: 750, y: 1290, s: 135, d: T.oxigeno, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.oxigeno, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Superficie: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.superficie, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.superficie, "tanta superficie"], [T.area, "más área, más oxígeno"], [T.toalla, "como una toalla con rizos"]]}
      piezas={[
        { e: "📐", x: 330, y: 1000, s: 150, d: T.superficie, mov: "izq" },
        { e: "➕", x: 750, y: 1000, s: 150, d: T.area, mov: "der" },
        { e: "🧺", x: 540, y: 1290, s: 150, d: T.toalla, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.toalla, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.toalla, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Mediacanch: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y extendida?"], [T.alveolos, "todos los alvéolos"], [T.cuadrados, "hasta setenta metros cuadrados"], [T.tenis, "media cancha de tenis"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🫧", x: 750, y: 1000, s: 135, d: T.alveolos },
        { e: "70 m²", x: 330, y: 1290, s: 101, d: T.cuadrados, mov: "crece", txt: true, color: C.white },
        { e: "🎾", x: 750, y: 1290, s: 135, d: T.tenis, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.tenis, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.tenis+0.8, texto: "🫁 una cancha en el pecho" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
