import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pizzamargarita/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  famosa: 2.84, // famosa
  albahaca: 5.53, // albahaca
  final: 6.54, // final
  ochenta: 11.42, // ochenta
  reina: 12.44, // reina
  napoles: 14.33, // Nápoles
  esposito: 16.25, // Esposito
  tres: 17.45, // tres
  bandera: 24.07, // bandera
  honor: 27.24, // honor
  yp: 27.93, // ¿Y
  decadas: 31.93, // décadas
  falsa: 35.49, // falsa
  eso: 36.36, // eso
  fin: 38.62, // FIN
};

const FONDO = "#2A1814";
const P: Pieza[] = [
  { e: "🍕", x: 540, y: 1060, s: 300 },
  { e: "👑", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.famosa], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Lamasfamos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.famosa, T.ochenta], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🍕", x: 330, y: 1080, s: 170, d: T.famosa, mov: "late" },
        { e: "🌿", x: 750, y: 1080, s: 170, d: T.albahaca },
      ]}
      bucle={{ d: T.final, hasta: T.ochenta, texto: "qué dicen los historiadores: al final" }}
    />
  );
};

export const E1Lareina: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.ochenta, T.esposito], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.ochenta, "en 1889"], [T.reina, "la reina Margarita"], [T.napoles, "visitó Nápoles"]]}
      piezas={[
        { e: "1889", x: 330, y: 1000, s: 112, d: T.ochenta, mov: "crece", txt: true, color: C.yellow },
        { e: "👑", x: 750, y: 1000, s: 150, d: T.reina, mov: "crece" },
        { e: "🇮🇹", x: 540, y: 1290, s: 150, d: T.napoles, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.napoles, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Labandera: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.esposito, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.esposito, "Raffaele Esposito"], [T.tres, "le preparó tres pizzas"], [T.bandera, "rojo, blanco y verde"], [T.honor, "en su honor"]]}
      piezas={[
        { e: "👨‍🍳", x: 330, y: 1000, s: 135, d: T.esposito, mov: "sube" },
        { e: "3", x: 750, y: 1000, s: 101, d: T.tres, mov: "crece", txt: true, color: C.cyan },
        { e: "🇮🇹", x: 330, y: 1290, s: 135, d: T.bandera, mov: "der" },
        { e: "👑", x: 750, y: 1290, s: 135, d: T.honor, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.honor, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.honor, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Unaleyenda: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y los historiadores?"], [T.decadas, "recetas de décadas antes"], [T.falsa, "la carta podría ser falsa"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "⏳", x: 750, y: 1000, s: 150, d: T.decadas },
        { e: "📜", x: 540, y: 1290, s: 150, d: T.falsa, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.falsa, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.falsa+0.8, texto: "🍕 una leyenda muy rica" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
