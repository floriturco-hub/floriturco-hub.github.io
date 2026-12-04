import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cactusespinas/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Las espinas del cactus son hojas modificadas: sin hojas anchas pierde menos agua; la fotosíntesis la hace el tallo verde, que almacena agua. Las espinas defienden de animales, dan sombra, frenan el viento y atrapan una capa de aire húmedo que reduce la evaporación.
export const T = {
  solo: 3.85, // solo
  defenderse: 4.66, // defenderse
  final: 5.82, // final
  realidad: 7.05, // realidad
  desierto: 8.98, // desierto
  anchas: 10.04, // anchas
  perderian: 10.44, // perderían
  fotosintesis: 14.69, // fotosíntesis
  tallo: 15.78, // tallo
  guarda: 16.58, // guarda
  esponja: 17.67, // esponja
  protegen: 19.34, // protegen
  animales: 20.04, // animales
  beberse: 20.80, // beberse
  ademas: 22.14, // además
  sombra: 22.98, // sombra
  frenan: 23.53, // frenan
  atrapan: 24.58, // atrapan
  humedo: 25.89, // húmedo
  yp: 27.86, // ¿Y
  modificadas: 30.33, // modificadas
  millones: 32.69, // millones
  transformaron: 33.89, // transformaron
  agujas: 34.47, // agujas
  eso: 35.45, // eso
  fin: 37.09, // FIN
};

const FONDO = "#2A2416";
const P: Pieza[] = [
  { e: "🌵", x: 540, y: 1060, s: 320 },
  { e: "❓", x: 820, y: 860, s: 110 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.solo], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.solo, T.desierto], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🌵", x: 540, y: 1080, s: 260, d: T.solo },
        { e: "🛡️", x: 800, y: 900, s: 110, d: T.defenderse, mov: "late" },
      ]}
      bucle={{ d: T.final, hasta: T.desierto, texto: "qué son en realidad esas espinas: al final" }}
    />
  );
};

export const Tallo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.desierto, T.protegen], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.desierto, "en el desierto"], [T.anchas, "hojas anchas perderían muchísima agua"], [T.fotosintesis, "el cactus hace fotosíntesis en el tallo"], [T.guarda, "y guarda agua como una esponja"]]}
      piezas={[
        { e: "🏜️", x: 540, y: 900, s: 140, d: T.desierto },
        { e: "🍃", x: 340, y: 1150, s: 120, d: T.anchas },
        { e: "💧", x: 340, y: 1300, s: 90, d: T.perderian, mov: "cae" },
        { e: "🌵", x: 740, y: 1150, s: 180, d: T.tallo },
        { e: "🧽", x: 740, y: 1360, s: 100, d: T.esponja, mov: "late" },
      ]}
    />
  );
};

export const Funciones: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.protegen, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.protegen, "protegen de animales"], [T.beberse, "que quieren beberse su agua"], [T.sombra, "además dan sombra"], [T.frenan, "frenan el viento"], [T.atrapan, "y atrapan aire húmedo alrededor"]]}
      piezas={[
        { e: "🐐", x: 300, y: 1000, s: 120, d: T.animales },
        { e: "⛱️", x: 780, y: 1000, s: 120, d: T.sombra },
        { e: "💨", x: 300, y: 1260, s: 120, d: T.frenan, mov: "der" },
        { e: "🌫️", x: 780, y: 1260, s: 120, d: T.humedo, mov: "flota" },
        { e: "🌵", x: 540, y: 1130, s: 150, d: T.protegen },
      ]}
    />
  );
};

export const Hojas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y qué son?"], [T.modificadas, "son hojas modificadas"], [T.millones, "en millones de años"], [T.agujas, "se transformaron en agujas"]]}
      piezas={[
        { e: "🍃", x: 340, y: 1080, s: 170, d: T.modificadas },
        { e: "➡️", x: 540, y: 1080, s: 110, d: T.transformaron, mov: "der" },
        { e: "📍", x: 740, y: 1080, s: 150, d: T.agujas, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.agujas, x: 740, y: 1080, color: C.yellow }]}
      tarjeta={{ d: T.agujas+0.8, texto: "🌵 cada espina fue una hoja" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
