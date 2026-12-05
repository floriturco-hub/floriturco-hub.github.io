import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/radioamnoche/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  cercanas: 4.14, // cercanas
  paises: 6.54, // países
  final: 8.07, // final
  recta: 12.87, // recta
  ionosfera: 15.42, // ionosfera
  electrones: 17.09, // electrones
  reflejar: 19.56, // reflejar
  absorbe: 22.47, // absorbe
  ponerse: 25.09, // ponerse
  desaparece: 26.40, // desaparece
  yp: 27.42, // ¿Y
  rebotan: 30.47, // rebotan
  miles: 31.71, // miles
  eso: 33.09, // eso
  fin: 35.27, // FIN
};

const FONDO = "#1A1A2A";
const P: Pieza[] = [
  { e: "📻", x: 540, y: 1060, s: 300 },
  { e: "🌙", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.cercanas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Emisorasle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cercanas, T.recta], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "📻", x: 330, y: 1080, s: 170, d: T.cercanas, mov: "late" },
        { e: "🌍", x: 750, y: 1080, s: 170, d: T.paises },
      ]}
      bucle={{ d: T.final, hasta: T.recta, texto: "qué capa hace de espejo: al final" }}
    />
  );
};

export const E1Laionosfer: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.recta, T.absorbe], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.recta, "viajan en línea recta"], [T.ionosfera, "en la ionosfera"], [T.electrones, "el Sol arranca electrones"], [T.reflejar, "capas que pueden reflejar"]]}
      piezas={[
        { e: "➡️", x: 330, y: 1000, s: 135, d: T.recta, mov: "flota" },
        { e: "🌐", x: 750, y: 1000, s: 135, d: T.ionosfera, mov: "crece" },
        { e: "⚛️", x: 330, y: 1290, s: 135, d: T.electrones, mov: "cae" },
        { e: "🪞", x: 750, y: 1290, s: 135, d: T.reflejar, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.reflejar, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Lacapadedi: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.absorbe, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.absorbe, "de día una capa las absorbe"], [T.ponerse, "al ponerse el sol"], [T.desaparece, "esa capa desaparece"]]}
      piezas={[
        { e: "🧽", x: 330, y: 1000, s: 150, d: T.absorbe, mov: "izq" },
        { e: "🌇", x: 750, y: 1000, s: 150, d: T.ponerse, mov: "der" },
        { e: "💨", x: 540, y: 1290, s: 150, d: T.desaparece, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.desaparece, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.desaparece, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elespejo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el espejo?"], [T.rebotan, "las ondas rebotan"], [T.miles, "y vuelven a miles de km"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🎱", x: 750, y: 1000, s: 150, d: T.rebotan },
        { e: "miles de km", x: 540, y: 1290, s: 112, d: T.miles, mov: "crece", txt: true, color: C.white },
      ]}
      fx={[{ k: "destello", d: T.miles, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.miles+0.8, texto: "📻 el cielo nocturno es un espejo" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
