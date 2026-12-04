import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/estrellapolar/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Estrella Polar (Polaris): casi alineada con el eje norte de la Tierra, por eso parece fija; su altura sobre el horizonte = latitud; precesión del eje (~26.000 años): hacia el año 14.000, Vega será la estrella polar.
export const T = {
  durante: 2.47, // durante
  giran: 4.44, // giran
  polar: 6.98, // Polar
  final: 8.00, // final
  tierra: 11.27, // Tierra
  trompo: 13.09, // trompo
  encima: 16.14, // encima
  vueltas: 20.44, // vueltas
  quieta: 22.62, // quieta
  marineros: 23.86, // marineros
  norte: 26.76, // norte
  latitud: 29.45, // latitud
  yp: 30.40, // ¿Y
  tambalea: 33.02, // tambalea
  doce: 34.91, // doce
  vega: 37.02, // Vega
  eso: 37.74, // eso
  fin: 39.64, // FIN
};

const FONDO = "#0C1430";
const P: Pieza[] = [
  { e: "⭐", x: 540, y: 1000, s: 260 },
  { e: "🌌", x: 540, y: 1260, s: 140 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.durante], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.durante, T.tierra], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "⭐", x: 540, y: 1060, s: 180, d: T.durante, mov: "late" },
        { e: "✨", x: 300, y: 900, s: 80, d: T.giran, mov: "gira" },
        { e: "✨", x: 800, y: 960, s: 80, d: T.giran+0.2, mov: "gira" },
        { e: "✨", x: 340, y: 1260, s: 80, d: T.giran+0.4, mov: "gira" },
        { e: "✨", x: 760, y: 1240, s: 80, d: T.giran+0.6, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.polar, x: 540, y: 1060, color: C.yellow, r: 200 }]}
      bucle={{ d: T.final, hasta: T.tierra, texto: "por qué no siempre será la estrella polar: al final" }}
    >
      <g opacity={0.35}><circle cx={540} cy={1060} r={160} fill="none" stroke="#8C88A8" strokeWidth={3} strokeDasharray="10 14" /><circle cx={540} cy={1060} r={280} fill="none" stroke="#8C88A8" strokeWidth={3} strokeDasharray="10 14" /></g>
    </Escena>
  );
};

export const Eje: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.tierra, T.marineros], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.tierra, "la Tierra gira sobre un eje, como un trompo"], [T.encima, "la Polar está casi encima del polo norte del eje"], [T.vueltas, "las demás dan vueltas a su alrededor"], [T.quieta, "y ella parece quieta"]]}
      piezas={[
        { e: "🌍", x: 540, y: 1160, s: 220, d: T.tierra, mov: "gira" },
        { e: "⭐", x: 540, y: 880, s: 110, d: T.encima, mov: "late" },
      ]}
      fx={[{ k: "rayo", d: T.encima, x: 540, y: 1060, color: C.yellow }, { k: "onda", d: T.quieta, x: 540, y: 880, color: C.cyan }]}
    />
  );
};

export const Marinos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.marineros, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.marineros, "los marineros la usaban para orientarse"], [T.norte, "siempre marca el norte"], [T.latitud, "su altura sobre el horizonte es tu latitud"]]}
      piezas={[
        { e: "⛵", x: 540, y: 1100, s: 220, d: T.marineros, mov: "flota" },
        { e: "🧭", x: 800, y: 900, s: 120, d: T.norte, mov: "late" },
        { e: "📐", x: 300, y: 900, s: 120, d: T.latitud },
      ]}
      fx={[{ k: "destello", d: T.norte, x: 800, y: 900, color: C.orange }]}
    />
  );
};

export const Vega: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y por qué no siempre?"], [T.tambalea, "el eje de la Tierra se tambalea despacio"], [T.doce, "dentro de unos 12.000 años..."], [T.vega, "...la estrella polar será Vega"]]}
      piezas={[
        { e: "🌍", x: 540, y: 1040, s: 200, d: T.tambalea, mov: "gira" },
        { e: "12.000 años", x: 540, y: 1270, s: 80, d: T.doce, mov: "crece", txt: true, color: C.yellow },
        { e: "⭐", x: 820, y: 880, s: 130, d: T.vega, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.vega, x: 820, y: 880, color: C.cyan, r: 200 }]}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
