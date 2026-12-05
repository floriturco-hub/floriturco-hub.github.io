import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/estomagopostre/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  lleno: 2.40, // lleno
  pastel: 5.71, // pastel
  final: 6.62, // final
  sensorial: 10.76, // sensorial
  sabor: 13.53, // sabor
  salado: 17.02, // salado
  nuevo: 19.56, // nuevo
  apetitoso: 21.64, // apetitoso
  buffets: 22.87, // buffets
  yp: 25.89, // ¿Y
  relajaba: 28.73, // relajaba
  sitio: 29.75, // sitio
  eso: 31.64, // eso
  fin: 33.24, // FIN
};

const FONDO = "#2A1A22";
const P: Pieza[] = [
  { e: "🍰", x: 540, y: 1060, s: 300 },
  { e: "🤰", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.lleno], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Lleno: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.lleno, T.sensorial], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🤰", x: 330, y: 1080, s: 170, d: T.lleno, mov: "late" },
        { e: "🍰", x: 750, y: 1080, s: 170, d: T.pastel },
      ]}
      bucle={{ d: T.final, hasta: T.sensorial, texto: "qué hace tu estómago: al final" }}
    />
  );
};

export const E1Secansaels: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.sensorial, T.nuevo], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.sensorial, "saciedad sensorial"], [T.sabor, "se cansa del sabor"], [T.salado, "después de mucho salado"]]}
      piezas={[
        { e: "👅", x: 330, y: 1000, s: 150, d: T.sensorial, mov: "flota" },
        { e: "😋", x: 750, y: 1000, s: 150, d: T.sabor, mov: "crece" },
        { e: "🧂", x: 540, y: 1290, s: 150, d: T.salado, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.salado, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Sabornuevo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.nuevo, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.nuevo, "un sabor nuevo"], [T.apetitoso, "vuelve a parecer apetitoso"], [T.buffets, "en los buffets"]]}
      piezas={[
        { e: "✨", x: 330, y: 1000, s: 150, d: T.nuevo, mov: "sube" },
        { e: "🤤", x: 750, y: 1000, s: 150, d: T.apetitoso, mov: "izq" },
        { e: "🍽️", x: 540, y: 1290, s: 150, d: T.buffets, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.buffets, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.buffets, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Hacesitio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y tu estómago?"], [T.relajaba, "se relajaba"], [T.sitio, "hacía sitio"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "😌", x: 750, y: 1000, s: 150, d: T.relajaba, mov: "late" },
        { e: "📦", x: 540, y: 1290, s: 150, d: T.sitio },
      ]}
      fx={[{ k: "destello", d: T.sitio, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.sitio+0.8, texto: "🍰 el segundo estómago" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
