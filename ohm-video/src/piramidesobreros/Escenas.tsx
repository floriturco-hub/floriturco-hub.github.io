import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/piramidesobreros/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  peliculas: 2.47, // películas
  latigo: 5.16, // látigo
  final: 6.25, // final
  noventa: 9.67, // noventa
  guiza: 12.04, // Guiza
  honores: 15.27, // honores
  pagados: 17.89, // pagados
  nilo: 20.95, // Nilo
  medica: 23.64, // médica
  grafitis: 26.87, // grafitis
  yp: 29.02, // ¿Y
  cerveza: 30.58, // cerveza
  carne: 31.71, // carne
  eso: 36.04, // eso
  fin: 38.33, // FIN
};

const FONDO = "#2A2214";
const P: Pieza[] = [
  { e: "🔺", x: 540, y: 1060, s: 300 },
  { e: "👷", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.peliculas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Elmito: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.peliculas, T.noventa], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🎬", x: 330, y: 1080, s: 170, d: T.peliculas, mov: "late" },
        { e: "🪢", x: 750, y: 1080, s: 170, d: T.latigo },
      ]}
      bucle={{ d: T.final, hasta: T.noventa, texto: "qué comían los constructores: al final" }}
    />
  );
};

export const E1Lastumbas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.noventa, T.pagados], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.noventa, "en mil novecientos noventa"], [T.guiza, "junto a Guiza"], [T.honores, "con honores"]]}
      piezas={[
        { e: "1990", x: 330, y: 1000, s: 112, d: T.noventa, mov: "crece", txt: true, color: C.yellow },
        { e: "🔺", x: 750, y: 1000, s: 150, d: T.guiza, mov: "crece" },
        { e: "🏅", x: 540, y: 1290, s: 150, d: T.honores, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.honores, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Pagados: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.pagados, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.pagados, "trabajadores pagados"], [T.nilo, "cuando el Nilo inundaba"], [T.medica, "atención médica"], [T.grafitis, "dejaron grafitis"]]}
      piezas={[
        { e: "💰", x: 330, y: 1000, s: 135, d: T.pagados, mov: "sube" },
        { e: "🌊", x: 750, y: 1000, s: 135, d: T.nilo, mov: "izq" },
        { e: "🩺", x: 330, y: 1290, s: 135, d: T.medica, mov: "der" },
        { e: "✍️", x: 750, y: 1290, s: 135, d: T.grafitis, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.grafitis, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.grafitis, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Panycervez: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la comida?"], [T.cerveza, "pan y cerveza"], [T.carne, "mucha carne"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🍺", x: 750, y: 1000, s: 150, d: T.cerveza },
        { e: "🥩", x: 540, y: 1290, s: 150, d: T.carne, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.carne, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.carne+0.8, texto: "🔺 obreros, no esclavos" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
