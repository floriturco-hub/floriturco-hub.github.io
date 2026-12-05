import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/tsunamivelocidad/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  barco: 3.13, // barco
  notarlo: 4.98, // notarlo
  final: 6.04, // final
  terremoto: 10.26, // terremoto
  fondo: 12.51, // fondo
  columna: 14.26, // columna
  metro: 17.60, // metro
  setecientos: 19.42, // setecientos
  avion: 21.38, // avión
  frena: 23.13, // frena
  decenas: 26.69, // decenas
  yp: 28.02, // ¿Y
  valle: 30.25, // valle
  playa: 32.73, // playa
  alto: 35.34, // alto
  eso: 36.07, // eso
  fin: 37.96, // FIN
};

const FONDO = "#10202E";
const P: Pieza[] = [
  { e: "🌊", x: 540, y: 1060, s: 300 },
  { e: "✈️", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.barco], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Enaltamar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.barco, T.terremoto], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🚢", x: 330, y: 1080, s: 170, d: T.barco, mov: "late" },
        { e: "🤷", x: 750, y: 1080, s: 170, d: T.notarlo },
      ]}
      bucle={{ d: T.final, hasta: T.terremoto, texto: "por qué el mar se retira: al final" }}
    />
  );
};

export const E1Comonace: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.terremoto, T.metro], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.terremoto, "un terremoto submarino"], [T.fondo, "levanta el fondo"], [T.columna, "la columna de agua"]]}
      piezas={[
        { e: "🌍", x: 330, y: 1000, s: 150, d: T.terremoto, mov: "flota" },
        { e: "⬆️", x: 750, y: 1000, s: 150, d: T.fondo, mov: "crece" },
        { e: "💧", x: 540, y: 1290, s: 150, d: T.columna, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.columna, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Unaviondea: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.metro, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.metro, "apenas un metro"], [T.setecientos, "setecientos kilómetros"], [T.avion, "como un avión"], [T.frena, "al llegar frena"], [T.decenas, "decenas de metros"]]}
      piezas={[
        { e: "📏", x: 290, y: 1000, s: 120, d: T.metro, mov: "sube" },
        { e: "700 km/h", x: 540, y: 1000, s: 90, d: T.setecientos, mov: "crece", txt: true, color: C.cyan },
        { e: "✈️", x: 790, y: 1000, s: 120, d: T.avion, mov: "der" },
        { e: "🛑", x: 400, y: 1290, s: 120, d: T.frena, mov: "gira" },
        { e: "🌊", x: 680, y: 1290, s: 120, d: T.decenas, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.decenas, x: 680, y: 1290, color: C.cyan }, { k: "particulas", d: T.decenas, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elvalle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el mar que se retira?"], [T.valle, "el valle de la ola"], [T.playa, "la playa al descubierto"], [T.alto, "correr a lo alto"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "〰️", x: 750, y: 1000, s: 135, d: T.valle, mov: "flota" },
        { e: "🏖️", x: 330, y: 1290, s: 135, d: T.playa, mov: "crece" },
        { e: "⛰️", x: 750, y: 1290, s: 135, d: T.alto, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.alto, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.alto+0.8, texto: "🌊 la ola que no se ve" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
