import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pompascolores/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  transparente: 2.98, // transparente
  remolinos: 5.16, // remolinos
  final: 8.07, // final
  pelicula: 11.05, // película
  pelo: 14.11, // pelo
  dos: 15.71, // dos
  grosor: 20.95, // grosor
  anulan: 23.86, // anulan
  gravedad: 26.00, // gravedad
  aceite: 28.87, // aceite
  yp: 30.11, // ¿Y
  negra: 33.38, // negra
  reventar: 35.34, // reventar
  eso: 36.36, // eso
  fin: 38.55, // FIN
};

const FONDO = "#1E1A2A";
const P: Pieza[] = [
  { e: "🫧", x: 540, y: 1060, s: 300 },
  { e: "🌈", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.transparente], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Transparen: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.transparente, T.pelicula], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "💧", x: 330, y: 1080, s: 170, d: T.transparente, mov: "late" },
        { e: "🌀", x: 750, y: 1080, s: 170, d: T.remolinos },
      ]}
      bucle={{ d: T.final, hasta: T.pelicula, texto: "qué color anuncia el final: al final" }}
    />
  );
};

export const E1Dosreflejo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.pelicula, T.anulan], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.pelicula, "la película"], [T.pelo, "más fina que un pelo"], [T.dos, "rebota dos veces"], [T.grosor, "según el grosor"]]}
      piezas={[
        { e: "🫧", x: 330, y: 1000, s: 135, d: T.pelicula, mov: "flota" },
        { e: "🧵", x: 750, y: 1000, s: 135, d: T.pelo, mov: "crece" },
        { e: "✌️", x: 330, y: 1290, s: 135, d: T.dos, mov: "cae" },
        { e: "📏", x: 750, y: 1290, s: 135, d: T.grosor, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.grosor, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Remolinos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.anulan, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.anulan, "otros se anulan"], [T.gravedad, "por la gravedad"], [T.aceite, "el aceite en un charco"]]}
      piezas={[
        { e: "➖", x: 330, y: 1000, s: 150, d: T.anulan, mov: "izq" },
        { e: "⬇️", x: 750, y: 1000, s: 150, d: T.gravedad, mov: "der" },
        { e: "🛢️", x: 540, y: 1290, s: 150, d: T.aceite, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.aceite, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.aceite, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Negra: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el color final?"], [T.negra, "se ve negra"], [T.reventar, "a punto de reventar"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "⚫", x: 750, y: 1000, s: 150, d: T.negra },
        { e: "💥", x: 540, y: 1290, s: 150, d: T.reventar, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.reventar, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.reventar+0.8, texto: "🫧 colores de grosor" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
