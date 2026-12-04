import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/arbolanillos/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Dendrocronología: cada año el cámbium añade una capa de madera; la de primavera es clara y ancha, la de finales de verano/otoño oscura y densa. Cada par forma un anillo anual. El ancho refleja lluvias o sequías y quedan cicatrices de incendios; con ellos se ha reconstruido el clima de miles de años.
export const T = {
  tronco: 2.40, // tronco
  circulos: 4.14, // círculos
  dentro: 5.31, // dentro
  final: 6.66, // final
  cuentan: 7.75, // cuentan
  cada: 9.20, // Cada
  afuera: 10.84, // afuera
  capa: 12.07, // capa
  corteza: 13.38, // corteza
  primavera: 14.44, // primavera
  rapido: 15.27, // rápido
  clara: 16.58, // clara
  otono: 17.93, // otoño
  despacio: 18.62, // despacio
  oscura: 20.29, // oscura
  linea: 22.47, // línea
  cuenta: 23.86, // Cuenta
  sabras: 24.80, // sabrás
  yp: 25.89, // ¿Y
  ancho: 27.78, // ancho
  lluvias: 29.09, // lluvias
  delgado: 29.96, // delgado
  sequia: 30.66, // sequía
  guardan: 31.89, // guardan
  incendios: 32.98, // incendios
  reconstruido: 34.55, // reconstruido
  miles: 35.74, // miles
  eso: 36.95, // eso
  fin: 38.98, // FIN
};

const FONDO = "#2A2014";
const P: Pieza[] = [
  { e: "🌳", x: 540, y: 1060, s: 320 },
  { e: "❓", x: 820, y: 860, s: 110 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.tronco], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.tronco, T.cada], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🪵", x: 540, y: 1080, s: 260, d: T.tronco },
        { e: "⭕", x: 540, y: 1080, s: 140, d: T.circulos, mov: "crece", txt: true, color: C.yellow },
      ]}
      bucle={{ d: T.final, hasta: T.cada, texto: "qué más cuentan esos anillos: al final" }}
    />
  );
};

export const Capa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cada, T.primavera], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cada, "cada año el árbol crece hacia afuera"], [T.capa, "añadiendo una capa de madera"], [T.corteza, "bajo la corteza"]]}
      piezas={[
        { e: "🌳", x: 540, y: 1060, s: 240, d: T.cada, mov: "crece" },
        { e: "➕", x: 800, y: 1300, s: 110, d: T.capa, mov: "late" },
      ]}
    />
  );
};

export const Estaciones: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.primavera, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.primavera, "en primavera crece rápido"], [T.clara, "madera clara y ancha"], [T.otono, "en otoño crece despacio"], [T.oscura, "madera oscura y apretada"], [T.linea, "queda una línea por año"], [T.cuenta, "cuenta los anillos y sabrás su edad"]]}
      piezas={[
        { e: "🌸", x: 340, y: 1000, s: 130, d: T.primavera },
        { e: "🟨", x: 340, y: 1200, s: 110, d: T.clara },
        { e: "🍂", x: 740, y: 1000, s: 130, d: T.otono },
        { e: "🟫", x: 740, y: 1200, s: 110, d: T.oscura },
        { e: "🔢", x: 540, y: 1360, s: 120, d: T.cuenta, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.sabras, x: 540, y: 1360, color: C.yellow }]}
    />
  );
};

export const Clima: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y qué más cuentan?"], [T.ancho, "anillo ancho: buenas lluvias"], [T.delgado, "delgado: sequía"], [T.guardan, "algunos guardan cicatrices de incendios"], [T.reconstruido, "han servido para reconstruir el clima"], [T.miles, "de miles de años"]]}
      piezas={[
        { e: "🌧️", x: 300, y: 1000, s: 120, d: T.lluvias },
        { e: "☀️", x: 540, y: 1000, s: 120, d: T.sequia, mov: "gira" },
        { e: "🔥", x: 780, y: 1000, s: 120, d: T.incendios, mov: "late" },
        { e: "🪵", x: 540, y: 1260, s: 200, d: T.reconstruido },
      ]}
      fx={[{ k: "destello", d: T.miles, x: 540, y: 1260, color: C.orange }]}
      tarjeta={{ d: T.miles+0.6, texto: "🌳 cada anillo, un año de historia" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
