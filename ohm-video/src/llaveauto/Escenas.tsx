import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/llaveauto/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  boton: 2.40, // botón
  metros: 4.07, // metros
  final: 7.71, // final
  cambiantes: 12.14, // cambiantes
  secreto: 14.69, // secreto
  formula: 15.56, // fórmula
  nuevo: 17.75, // nuevo
  calcula: 18.84, // calcula
  validos: 20.22, // válidos
  graba: 22.69, // graba
  uso: 25.24, // usó
  yp: 25.82, // ¿Y
  tocarlas: 27.86, // tocarlas
  aparatos: 29.45, // aparatos
  eso: 32.07, // eso
  fin: 33.82, // FIN
};

const FONDO = "#1E2430";
const P: Pieza[] = [
  { e: "🚗", x: 540, y: 1060, s: 300 },
  { e: "🔑", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.boton], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Avariosmet: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.boton, T.cambiantes], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🔘", x: 330, y: 1080, s: 170, d: T.boton, mov: "late" },
        { e: "📏", x: 750, y: 1080, s: 170, d: T.metros },
      ]}
      bucle={{ d: T.final, hasta: T.cambiantes, texto: "el truco de los ladrones: al final" }}
    />
  );
};

export const E1Codigoscam: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cambiantes, T.calcula], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cambiantes, "códigos cambiantes"], [T.secreto, "un número secreto"], [T.formula, "y una fórmula"], [T.nuevo, "cada vez, un código nuevo"]]}
      piezas={[
        { e: "🔄", x: 330, y: 1000, s: 135, d: T.cambiantes, mov: "flota" },
        { e: "🤫", x: 750, y: 1000, s: 135, d: T.secreto, mov: "crece" },
        { e: "🧮", x: 330, y: 1290, s: 135, d: T.formula, mov: "cae" },
        { e: "🆕", x: 750, y: 1290, s: 135, d: T.nuevo, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.nuevo, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Noserepite: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.calcula, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.calcula, "el auto calcula"], [T.validos, "acepta solo los válidos"], [T.graba, "si alguien graba uno"], [T.uso, "ya se usó"]]}
      piezas={[
        { e: "🧮", x: 330, y: 1000, s: 135, d: T.calcula, mov: "izq" },
        { e: "✅", x: 750, y: 1000, s: 135, d: T.validos, mov: "der" },
        { e: "🎙️", x: 330, y: 1290, s: 135, d: T.graba, mov: "gira" },
        { e: "🚫", x: 750, y: 1290, s: 135, d: T.uso, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.uso, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.uso, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Alargarlas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el truco?"], [T.tocarlas, "llaves sin tocarlas"], [T.aparatos, "dos aparatos alargan la señal"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🖐️", x: 750, y: 1000, s: 150, d: T.tocarlas, mov: "flota" },
        { e: "📡", x: 540, y: 1290, s: 150, d: T.aparatos, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.aparatos, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.aparatos+0.8, texto: "🔑 cada código sirve una vez" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
