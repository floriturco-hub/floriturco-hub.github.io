import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/marterojo/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Marte: el hierro de su superficie se oxidó; el viento lo pulveriza en polvo fino que tiñe el cielo; Valantinas et al. (2025): el pigmento sería ferrihidrita, formada con agua. Bajo la capa de polvo, la roca perforada es gris.
export const T = {
  planeta: 1.89, // planeta
  clavo: 4.44, // clavo
  final: 5.75, // final
  suelo: 8.00, // suelo
  reacciono: 12.29, // reaccionó
  oxido: 15.56, // oxidó
  vientos: 16.51, // vientos
  polvo: 18.76, // polvo
  cielo: 22.91, // cielo
  caramelo: 23.67, // caramelo
  estudio: 24.69, // estudio
  liquida: 29.45, // líquida
  yp: 30.25, // ¿Y
  robots: 31.78, // robots
  gris: 34.76, // gris
  capa: 36.58, // capa
  eso: 38.18, // eso
  fin: 39.56, // FIN
};

const FONDO = "#2E140C";
const P: Pieza[] = [
  { e: "🔴", x: 540, y: 1060, s: 300 },
  { e: "🪐", x: 820, y: 880, s: 120 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.planeta], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.planeta, T.suelo], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🔴", x: 400, y: 1060, s: 240, d: T.planeta, mov: "late" },
        { e: "🔩", x: 760, y: 1060, s: 180, d: T.clavo, mov: "izq" },
      ]}
      fx={[{ k: "destello", d: T.clavo, x: 760, y: 1060, color: C.orange }]}
      bucle={{ d: T.final, hasta: T.suelo, texto: "de qué color es por dentro: al final" }}
    />
  );
};

export const Hierro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.suelo, T.vientos], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.suelo, "su suelo tiene mucho hierro"], [T.reacciono, "reaccionó con el oxígeno del agua y el aire"], [T.oxido, "y se oxidó"]]}
      piezas={[
        { e: "⛓️", x: 540, y: 1000, s: 200, d: T.suelo, mov: "late" },
        { e: "💧", x: 340, y: 1250, s: 110, d: T.reacciono },
        { e: "💨", x: 740, y: 1250, s: 110, d: T.reacciono+0.5 },
        { e: "🟤", x: 540, y: 1000, s: 220, d: T.oxido, mov: "crece" },
      ]}
      fx={[{ k: "particulas", d: T.oxido, x: 540, y: 1000, color: C.orange }]}
    />
  );
};

export const Polvo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.vientos, T.estudio], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.vientos, "los vientos lo pulverizaron"], [T.polvo, "en un polvo finísimo que lo cubre todo"], [T.cielo, "y tiñe hasta el cielo"], [T.caramelo, "de color caramelo"]]}
      piezas={[
        { e: "🌪️", x: 540, y: 1000, s: 220, d: T.vientos, mov: "gira" },
        { e: "🏜️", x: 540, y: 1250, s: 180, d: T.polvo, mov: "sube" },
      ]}
      fx={[{ k: "particulas", d: T.polvo, x: 540, y: 1050, color: C.orange }, { k: "destello", d: T.caramelo, x: 540, y: 900, color: C.orange, r: 220 }]}
    />
  );
};

export const Agua: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.estudio, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.estudio, "un estudio de 2025 sugiere"], [T.estudio+1.6, "que el óxido se formó cuando Marte tenía agua líquida"]]}
      piezas={[
        { e: "📄", x: 340, y: 1040, s: 150, d: T.estudio },
        { e: "🌊", x: 740, y: 1040, s: 200, d: T.liquida, mov: "flota" },
      ]}
      fx={[{ k: "onda", d: T.liquida, x: 740, y: 1040, color: C.cyan }]}
    />
  );
};

export const Dentro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y por dentro?"], [T.robots, "cuando los robots perforan las rocas"], [T.gris, "el polvo que sale es gris"], [T.capa, "el rojo es solo una capa de polvo"]]}
      piezas={[
        { e: "🤖", x: 340, y: 1000, s: 180, d: T.robots, mov: "late" },
        { e: "🪨", x: 740, y: 1040, s: 180, d: T.robots+0.8 },
        { e: "⚪", x: 740, y: 1260, s: 100, d: T.gris, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.gris, x: 740, y: 1260, color: C.white }]}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
