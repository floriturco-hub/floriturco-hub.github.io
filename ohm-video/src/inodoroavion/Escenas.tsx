import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/inodoroavion/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  boton: 2.54, // botón
  rugido: 3.20, // rugido
  final: 6.33, // final
  agua: 10.84, // agua
  peso: 13.67, // peso
  vacio: 15.20, // vacío
  cola: 16.73, // cola
  valvula: 20.36, // válvula
  succiona: 22.04, // succiona
  vaso: 24.44, // vaso
  aire: 26.29, // aire
  yp: 27.64, // ¿Y
  azul: 29.64, // azul
  fugas: 30.55, // fugas
  eso: 33.38, // eso
  fin: 35.05, // FIN
};

const FONDO = "#1E2430";
const P: Pieza[] = [
  { e: "✈️", x: 540, y: 1060, s: 300 },
  { e: "🚽", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.boton], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Unrugido: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.boton, T.agua], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🔘", x: 330, y: 1080, s: 170, d: T.boton, mov: "late" },
        { e: "🔊", x: 750, y: 1080, s: 170, d: T.rugido },
      ]}
      bucle={{ d: T.final, hasta: T.agua, texto: "los baños antiguos: al final" }}
    />
  );
};

export const E1Pocopeso: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.agua, T.valvula], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.agua, "un inodoro normal usa mucha agua"], [T.peso, "sería demasiado peso"], [T.vacio, "por eso usan vacío"], [T.cola, "un depósito en la cola"]]}
      piezas={[
        { e: "💧", x: 330, y: 1000, s: 135, d: T.agua, mov: "flota" },
        { e: "⚖️", x: 750, y: 1000, s: 135, d: T.peso, mov: "crece" },
        { e: "🌀", x: 330, y: 1290, s: 135, d: T.vacio, mov: "cae" },
        { e: "✈️", x: 750, y: 1290, s: 135, d: T.cola, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.cola, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Succion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.valvula, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.valvula, "se abre una válvula"], [T.succiona, "la presión succiona todo"], [T.vaso, "con un vaso de agua"], [T.aire, "el ruido es el aire"]]}
      piezas={[
        { e: "🚪", x: 330, y: 1000, s: 135, d: T.valvula, mov: "izq" },
        { e: "🌪️", x: 750, y: 1000, s: 135, d: T.succiona, mov: "der" },
        { e: "🥛", x: 330, y: 1290, s: 135, d: T.vaso, mov: "gira" },
        { e: "💨", x: 750, y: 1290, s: 135, d: T.aire, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.aire, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.aire, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Hieloazul: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y los antiguos?"], [T.azul, "usaban un líquido azul"], [T.fugas, "y las fugas hacían hielo azul"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🔵", x: 750, y: 1000, s: 150, d: T.azul, mov: "flota" },
        { e: "🧊", x: 540, y: 1290, s: 150, d: T.fugas, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.fugas, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.fugas+0.8, texto: "🚽 vacío en vez de agua" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
