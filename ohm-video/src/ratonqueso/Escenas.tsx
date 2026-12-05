import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/ratonqueso/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  dibujos: 2.36, // dibujos
  agujeros: 4.80, // agujeros
  final: 5.96, // final
  semillas: 10.84, // semillas
  dulces: 13.31, // dulces
  curado: 15.93, // curado
  favorito: 21.56, // favorito
  inglaterra: 22.98, // Inglaterra
  cereales: 24.58, // cereales
  despensas: 28.55, // despensas
  yp: 31.34, // ¿Y
  mani: 33.31, // maní
  grasosa: 34.55, // grasosa
  trampa: 36.87, // trampa
  eso: 37.74, // eso
  fin: 39.93, // FIN
};

const FONDO = "#2A2414";
const P: Pieza[] = [
  { e: "🐭", x: 540, y: 1060, s: 300 },
  { e: "🧀", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.dibujos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Dibujosani: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.dibujos, T.semillas], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "📺", x: 330, y: 1080, s: 170, d: T.dibujos, mov: "late" },
        { e: "🧀", x: 750, y: 1080, s: 170, d: T.agujeros },
      ]}
      bucle={{ d: T.final, hasta: T.semillas, texto: "el mejor cebo: al final" }}
    />
  );
};

export const E1Sucomidare: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.semillas, T.inglaterra], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.semillas, "comen semillas"], [T.dulces, "cosas dulces"], [T.curado, "el queso curado"], [T.favorito, "no es su favorito"]]}
      piezas={[
        { e: "🌾", x: 330, y: 1000, s: 135, d: T.semillas, mov: "flota" },
        { e: "🍓", x: 750, y: 1000, s: 135, d: T.dulces, mov: "crece" },
        { e: "🧀", x: 330, y: 1290, s: 135, d: T.curado, mov: "cae" },
        { e: "❌", x: 750, y: 1290, s: 135, d: T.favorito, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.favorito, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Elmito: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.inglaterra, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.inglaterra, "un experimento en Inglaterra"], [T.cereales, "preferían cereales"], [T.despensas, "en despensas"]]}
      piezas={[
        { e: "🇬🇧", x: 330, y: 1000, s: 150, d: T.inglaterra, mov: "izq" },
        { e: "🥣", x: 750, y: 1000, s: 150, d: T.cereales, mov: "der" },
        { e: "🏠", x: 540, y: 1290, s: 150, d: T.despensas, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.despensas, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.despensas, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Mantequill: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el mejor cebo?"], [T.mani, "mantequilla de maní"], [T.grasosa, "dulce y grasosa"], [T.trampa, "sin activar la trampa"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🥜", x: 750, y: 1000, s: 135, d: T.mani },
        { e: "🧈", x: 330, y: 1290, s: 135, d: T.grasosa, mov: "flota" },
        { e: "🪤", x: 750, y: 1290, s: 135, d: T.trampa, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.trampa, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.trampa+0.8, texto: "🐭 un mito de dibujos" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
