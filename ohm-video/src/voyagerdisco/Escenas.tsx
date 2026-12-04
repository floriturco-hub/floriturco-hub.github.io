import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/voyagerdisco/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Discos de oro de las Voyager (1977): 115 imágenes, sonidos de la Tierra, saludos en 55 idiomas (incluido el español) y ~90 minutos de música; instrucciones y mapa de púlsares en la tapa. La Voyager 1 salió de la heliosfera; en ~40.000 años pasará a ~1,6 años luz de Gliese 445.
export const T = {
  n1977: 2.18, // 1977
  disco: 5.20, // disco
  final: 7.27, // final
  guarda: 10.84, // guarda
  sonidos: 12.84, // sonidos
  ballenas: 14.65, // ballenas
  saludos: 16.80, // saludos
  idiomas: 18.18, // idiomas
  musica: 21.02, // música
  tapa: 21.96, // tapa
  pulsares: 25.02, // púlsares
  burbuja: 28.51, // burbuja
  lejano: 30.76, // lejano
  yp: 31.56, // ¿Y
  cuarenta: 33.09, // cuarenta
  estrella: 35.20, // estrella
  eso: 36.11, // eso
  fin: 38.18, // FIN
};

const FONDO = "#0E0E26";
const P: Pieza[] = [
  { e: "🛰️", x: 540, y: 1000, s: 260 },
  { e: "💿", x: 760, y: 1240, s: 150 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.n1977], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.n1977, T.guarda], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "1977", x: 540, y: 900, s: 110, d: T.n1977, mov: "crece", txt: true, color: C.yellow },
        { e: "🚀", x: 340, y: 1160, s: 160, d: T.n1977+0.6, mov: "sube" },
        { e: "📀", x: 740, y: 1160, s: 180, d: T.disco, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.disco, x: 740, y: 1160, color: C.yellow, r: 200 }]}
      bucle={{ d: T.final, hasta: T.guarda, texto: "cuánto tardará en llegar cerca de otra estrella: al final" }}
    />
  );
};

export const Contenido: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.guarda, T.tapa], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.guarda, "115 imágenes"], [T.sonidos, "sonidos de la Tierra"], [T.saludos, "saludos en 55 idiomas, incluido el español"], [T.musica, "y 90 minutos de música"]]}
      piezas={[
        { e: "🖼️", x: 540, y: 1000, s: 160, d: T.guarda, h: T.sonidos },
        { e: "🌧️", x: 300, y: 1000, s: 110, d: T.sonidos },
        { e: "🐋", x: 540, y: 1000, s: 110, d: T.ballenas },
        { e: "😂", x: 780, y: 1000, s: 110, d: T.ballenas+0.6 },
        { e: "👋", x: 540, y: 1240, s: 140, d: T.saludos, h: T.musica, mov: "late" },
        { e: "🎵", x: 540, y: 1240, s: 150, d: T.musica, mov: "late" },
      ]}
      fx={[{ k: "particulas", d: T.musica, x: 540, y: 1240, color: C.cyan }]}
    />
  );
};

export const Tapa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.tapa, T.burbuja], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.tapa, "en la tapa: instrucciones para reproducirlo"], [T.pulsares, "y un mapa de púlsares para encontrar el Sol"]]}
      piezas={[
        { e: "📀", x: 540, y: 1000, s: 200, d: T.tapa, mov: "gira" },
        { e: "🗺️", x: 540, y: 1250, s: 140, d: T.pulsares, mov: "sube" },
      ]}
      fx={[{ k: "rayo", d: T.pulsares, x: 540, y: 1100, color: C.purpleLight }]}
    />
  );
};

export const Lejos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.burbuja, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.burbuja, "la Voyager 1 salió de la burbuja del Sol"], [T.lejano, "el objeto humano más lejano"]]}
      piezas={[
        { e: "☀️", x: 260, y: 1060, s: 140, d: T.burbuja },
        { e: "🛰️", x: 760, y: 1060, s: 160, d: T.burbuja+0.4, mov: "der" },
      ]}
      fx={[{ k: "onda", d: T.burbuja, x: 260, y: 1060, color: C.orange, r: 380 }, { k: "destello", d: T.lejano, x: 760, y: 1060, color: C.yellow }]}
    />
  );
};

export const Tiempo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y cuánto tardará?"], [T.cuarenta, "unos 40.000 años"], [T.estrella, "en pasar cerca de otra estrella"]]}
      piezas={[
        { e: "⏳", x: 540, y: 1000, s: 200, d: T.yp+0.4, mov: "gira" },
        { e: "40.000 años", x: 540, y: 1260, s: 90, d: T.cuarenta, mov: "crece", txt: true, color: C.yellow },
        { e: "⭐", x: 820, y: 880, s: 110, d: T.estrella, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.estrella, x: 820, y: 880, color: C.yellow }]}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
