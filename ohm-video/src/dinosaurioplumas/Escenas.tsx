import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/dinosaurioplumas/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  peliculas: 2.33, // películas
  escamosa: 4.29, // escamosa
  final: 5.38, // final
  noventa: 9.24, // noventa
  china: 10.04, // China
  plumas: 11.71, // plumas
  velocirraptor: 17.24, // velocirraptor
  pavo: 19.64, // pavo
  calor: 26.14, // calor
  pareja: 28.07, // pareja
  yp: 28.73, // ¿Y
  aves: 30.18, // aves
  gallina: 32.58, // gallina
  tiranosaurio: 33.89, // tiranosaurio
  eso: 35.13, // eso
  fin: 36.95, // FIN
};

const FONDO = "#1E2A1A";
const P: Pieza[] = [
  { e: "🦖", x: 540, y: 1060, s: 300 },
  { e: "🪶", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.peliculas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Escamas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.peliculas, T.noventa], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🎬", x: 330, y: 1080, s: 170, d: T.peliculas, mov: "late" },
        { e: "🦎", x: 750, y: 1080, s: 170, d: T.escamosa },
      ]}
      bucle={{ d: T.final, hasta: T.noventa, texto: "el dinosaurio que tienes cerca: al final" }}
    />
  );
};

export const E1Fosilescon: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.noventa, T.velocirraptor], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.noventa, "desde los años 90"], [T.china, "en China"], [T.plumas, "fósiles con plumas"]]}
      piezas={[
        { e: "años 90", x: 330, y: 1000, s: 112, d: T.noventa, mov: "crece", txt: true, color: C.yellow },
        { e: "🇨🇳", x: 750, y: 1000, s: 150, d: T.china, mov: "crece" },
        { e: "🪶", x: 540, y: 1290, s: 150, d: T.plumas, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.plumas, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Elvelocirr: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.velocirraptor, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.velocirraptor, "el velocirraptor"], [T.pavo, "del tamaño de un pavo"], [T.calor, "las plumas daban calor"], [T.pareja, "y para lucirse ante su pareja"]]}
      piezas={[
        { e: "🦖", x: 330, y: 1000, s: 135, d: T.velocirraptor, mov: "sube" },
        { e: "🦃", x: 750, y: 1000, s: 135, d: T.pavo, mov: "izq" },
        { e: "🔥", x: 330, y: 1290, s: 135, d: T.calor, mov: "der" },
        { e: "💕", x: 750, y: 1290, s: 135, d: T.pareja, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.pareja, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.pareja, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Lasaves: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el que tienes cerca?"], [T.aves, "las aves son dinosaurios"], [T.gallina, "una gallina"], [T.tiranosaurio, "es pariente del tiranosaurio"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🐦", x: 750, y: 1000, s: 135, d: T.aves },
        { e: "🐔", x: 330, y: 1290, s: 135, d: T.gallina, mov: "flota" },
        { e: "🦖", x: 750, y: 1290, s: 135, d: T.tiranosaurio, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.tiranosaurio, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.tiranosaurio+0.8, texto: "🐔 dinosaurios con plumas" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
