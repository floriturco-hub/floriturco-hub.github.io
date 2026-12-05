import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/hashtagorigen/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  redes: 2.73, // redes
  principio: 3.46, // principio
  final: 5.60, // final
  siete: 8.65, // siete
  messina: 9.49, // Messina
  twitter: 10.40, // Twitter
  numeral: 11.49, // numeral
  frikis: 16.14, // frikis
  incendios: 19.93, // incendios
  diego: 20.66, // Diego
  enlaces: 27.27, // enlaces
  yp: 30.11, // ¿Y
  telefonicos: 31.86, // telefónicos
  octothorpe: 33.24, // octothorpe
  eso: 35.45, // eso
  fin: 37.31, // FIN
};

const FONDO = "#1E1A2A";
const P: Pieza[] = [
  { e: "#️⃣", x: 540, y: 1060, s: 300 },
  { e: "💬", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.redes], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Nadieloque: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.redes, T.siete], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "📱", x: 330, y: 1080, s: 170, d: T.redes, mov: "late" },
        { e: "🙅", x: 750, y: 1080, s: 170, d: T.principio },
      ]}
      bucle={{ d: T.final, hasta: T.siete, texto: "el nombre técnico: al final" }}
    />
  );
};

export const E1Chrismessi: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.siete, T.frikis], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.siete, "en 2007"], [T.messina, "Chris Messina"], [T.twitter, "en Twitter"], [T.numeral, "el signo numeral"]]}
      piezas={[
        { e: "📅", x: 330, y: 1000, s: 135, d: T.siete, mov: "flota" },
        { e: "👨‍💻", x: 750, y: 1000, s: 135, d: T.messina, mov: "crece" },
        { e: "🐦", x: 330, y: 1290, s: 135, d: T.twitter, mov: "cae" },
        { e: "️⃣", x: 750, y: 1290, s: 101, d: T.numeral, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.numeral, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Sandiego: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.frikis, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.frikis, "algo para frikis"], [T.incendios, "unos incendios"], [T.diego, "en San Diego"], [T.enlaces, "los convirtió en enlaces"]]}
      piezas={[
        { e: "🤓", x: 330, y: 1000, s: 135, d: T.frikis, mov: "izq" },
        { e: "🔥", x: 750, y: 1000, s: 135, d: T.incendios, mov: "der" },
        { e: "🌴", x: 330, y: 1290, s: 135, d: T.diego, mov: "gira" },
        { e: "🔗", x: 750, y: 1290, s: 135, d: T.enlaces, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.enlaces, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.enlaces, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Octothorpe: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el nombre técnico?"], [T.telefonicos, "ingenieros telefónicos"], [T.octothorpe, "octothorpe"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "📞", x: 750, y: 1000, s: 150, d: T.telefonicos, mov: "flota" },
        { e: "octothorpe", x: 540, y: 1290, s: 112, d: T.octothorpe, mov: "crece", txt: true, color: C.white },
      ]}
      fx={[{ k: "destello", d: T.octothorpe, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.octothorpe+0.8, texto: "#️⃣ un símbolo de todos" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
