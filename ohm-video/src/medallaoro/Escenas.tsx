import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/medallaoro/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Medallas olímpicas de oro: al menos 92,5 % de plata y ~6 g de baño de oro (normas del COI); en París 2024 pesaban ~529 g y llevaban un trozo de hierro de la torre Eiffel; el bronce es sobre todo cobre. Las últimas de oro macizo, en Estocolmo 1912.
export const T = {
  olimpica: 3.06, // olímpica
  plata: 4.73, // plata
  final: 5.60, // final
  normas: 9.74, // normas
  noventa: 13.16, // noventa
  banada: 15.64, // bañada
  paris: 17.89, // París
  hierro: 22.84, // hierro
  bronce: 24.80, // bronce
  cobre: 26.69, // cobre
  yp: 27.49, // ¿Y
  estocolmo: 29.89, // Estocolmo
  eso: 32.15, // eso
  fin: 34.84, // FIN
};

const FONDO = "#2A2410";
const P: Pieza[] = [
  { e: "🥇", x: 540, y: 1060, s: 320 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.olimpica], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.olimpica, T.normas], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🥇", x: 400, y: 1060, s: 240, d: T.olimpica, mov: "late" },
        { e: "🥈", x: 740, y: 1060, s: 200, d: T.plata, mov: "izq" },
      ]}
      fx={[{ k: "destello", d: T.plata, x: 740, y: 1060, color: C.white }]}
      bucle={{ d: T.final, hasta: T.normas, texto: "cuándo se dieron medallas de oro puro por última vez: al final" }}
    />
  );
};

export const Normas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.normas, T.paris], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.normas, "según el Comité Olímpico"], [T.noventa, "al menos 92,5 % de plata"], [T.banada, "bañada con unos 6 gramos de oro"]]}
      piezas={[
        { e: "📜", x: 540, y: 960, s: 150, d: T.normas },
        { e: "92,5 %", x: 540, y: 1150, s: 110, d: T.noventa, mov: "crece", txt: true, color: C.white },
        { e: "6 g", x: 540, y: 1300, s: 100, d: T.banada, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.banada, x: 540, y: 1300, color: C.yellow }]}
    />
  );
};

export const Paris: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.paris, T.bronce], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.paris, "en París 2024 pesaba unos 529 gramos"], [T.hierro, "con un trozo de hierro de la torre Eiffel"]]}
      piezas={[
        { e: "🥇", x: 340, y: 1060, s: 200, d: T.paris },
        { e: "529 g", x: 340, y: 1300, s: 80, d: T.paris+1, txt: true, color: C.yellow },
        { e: "🗼", x: 760, y: 1060, s: 200, d: T.hierro, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.hierro, x: 760, y: 1060, color: C.orange }]}
    />
  );
};

export const Bronce: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.bronce, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.bronce, "la de bronce, en cambio"], [T.cobre, "es sobre todo cobre"]]}
      piezas={[
        { e: "🥉", x: 540, y: 1040, s: 220, d: T.bronce, mov: "late" },
        { e: "🟤", x: 540, y: 1270, s: 110, d: T.cobre, mov: "sube" },
      ]}
    />
  );
};

export const Puro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y las de oro puro?"], [T.estocolmo, "solo en Estocolmo 1912"]]}
      piezas={[
        { e: "🥇", x: 540, y: 1000, s: 220, d: T.estocolmo, mov: "late" },
        { e: "1912", x: 540, y: 1260, s: 120, d: T.estocolmo+0.4, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.estocolmo, x: 540, y: 1000, color: C.yellow, r: 220 }]}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
