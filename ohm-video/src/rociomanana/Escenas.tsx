import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/rociomanana/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Rocío: el vapor del aire se condensa cuando una superficie se enfría por radiación nocturna por debajo del punto de rocío; bajo cero se forma escarcha. Las nubes devuelven radiación infrarroja al suelo, por eso casi no hay rocío en noches nubladas.
export const T = {
  mananas: 1.96, // mañanas
  pasto: 2.76, // pasto
  llovido: 5.42, // llovido
  final: 6.40, // final
  nubladas: 9.09, // nubladas
  vapor: 11.05, // vapor
  invisible: 11.71, // invisible
  hojas: 14.40, // hojas
  pierden: 15.56, // pierden
  enfrian: 16.51, // enfrían
  cuando: 18.11, // Cuando
  superficie: 18.69, // superficie
  toca: 21.67, // toca
  convierte: 22.18, // convierte
  vaso: 24.14, // vaso
  temperatura: 25.31, // temperatura
  punto: 26.55, // punto
  escarcha: 30.47, // escarcha
  yp: 31.34, // ¿Y
  funcionan: 32.36, // Funcionan
  manta: 33.31, // manta
  devuelven: 34.00, // devuelven
  bastante: 36.87, // bastante
  eso: 39.20, // eso
  fin: 40.44, // FIN
};

const FONDO = "#14262A";
const P: Pieza[] = [
  { e: "🌿", x: 540, y: 1080, s: 300 },
  { e: "💧", x: 700, y: 900, s: 120, mov: "late" },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.mananas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.mananas, T.vapor], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🌅", x: 540, y: 880, s: 140, d: T.mananas },
        { e: "🌿", x: 360, y: 1140, s: 180, d: T.pasto },
        { e: "💧", x: 720, y: 1100, s: 120, d: T.pasto+0.4, mov: "late" },
        { e: "🌧️", x: 720, y: 1300, s: 110, d: T.llovido },
        { e: "❌", x: 720, y: 1300, s: 130, d: T.llovido+0.3 },
      ]}
      bucle={{ d: T.final, hasta: T.vapor, texto: "por qué casi nunca hay rocío en noches nubladas: al final" }}
    />
  );
};

export const Vapor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.vapor, T.cuando], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.vapor, "el aire siempre lleva vapor de agua"], [T.invisible, "invisible"], [T.hojas, "de noche, pasto, hojas y autos"], [T.pierden, "pierden calor"], [T.enfrian, "y se enfrían más que el aire"]]}
      piezas={[
        { e: "💨", x: 540, y: 900, s: 130, d: T.vapor, mov: "flota" },
        { e: "🌿", x: 300, y: 1150, s: 130, d: T.hojas },
        { e: "🍃", x: 540, y: 1150, s: 130, d: T.hojas+0.3 },
        { e: "🚗", x: 780, y: 1150, s: 130, d: T.hojas+0.6 },
        { e: "🥶", x: 540, y: 1360, s: 120, d: T.enfrian, mov: "late" },
      ]}
      fx={[{ k: "onda", d: T.pierden, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const Gotas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cuando, T.temperatura], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.superficie, "si la superficie se enfría lo suficiente"], [T.toca, "el vapor que la toca"], [T.convierte, "se convierte en gotitas"], [T.vaso, "igual que en un vaso con hielo"]]}
      piezas={[
        { e: "💨", x: 360, y: 980, s: 120, d: T.toca, mov: "cae" },
        { e: "💧", x: 540, y: 1140, s: 140, d: T.convierte, mov: "crece" },
        { e: "🥤", x: 760, y: 1100, s: 160, d: T.vaso },
        { e: "🧊", x: 760, y: 1300, s: 100, d: T.vaso+0.3 },
      ]}
      fx={[{ k: "particulas", d: T.convierte, x: 540, y: 1140, color: C.cyan }]}
    />
  );
};

export const Punto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.temperatura, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.temperatura, "esa temperatura se llama"], [T.punto, "punto de rocío"], [T.escarcha, "con mucho frío: escarcha"]]}
      piezas={[
        { e: "🌡️", x: 360, y: 1100, s: 180, d: T.temperatura },
        { e: "💧", x: 720, y: 1000, s: 130, d: T.punto, mov: "late" },
        { e: "❄️", x: 720, y: 1260, s: 150, d: T.escarcha, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.escarcha, x: 720, y: 1260, color: C.white }]}
    />
  );
};

export const Nubes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y las nubes?"], [T.manta, "funcionan como una manta"], [T.devuelven, "devuelven el calor al suelo"], [T.bastante, "el pasto no se enfría lo bastante"]]}
      piezas={[
        { e: "☁️", x: 540, y: 900, s: 220, d: T.yp, mov: "flota" },
        { e: "⬇️", x: 540, y: 1110, s: 110, d: T.devuelven, mov: "cae" },
        { e: "🌿", x: 540, y: 1300, s: 160, d: T.devuelven+0.3 },
        { e: "🚫💧", x: 800, y: 1300, s: 90, d: T.bastante },
      ]}
      fx={[{ k: "onda", d: T.devuelven, x: 540, y: 1300, color: C.orange }]}
      tarjeta={{ d: T.bastante+0.8, texto: "☁️ sin enfriarse, no hay gotas" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
