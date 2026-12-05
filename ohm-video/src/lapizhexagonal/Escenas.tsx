import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/lapizhexagonal/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  madera: 3.49, // madera
  boligrafos: 5.67, // bolígrafos
  final: 7.49, // final
  rueda: 13.53, // rueda
  suelo: 14.62, // suelo
  mina: 15.42, // mina
  detiene: 18.36, // detiene
  dedos: 20.44, // dedos
  pulgar: 22.25, // pulgar
  resbala: 26.14, // resbala
  ninos: 28.22, // niños
  yp: 30.55, // ¿Y
  huecos: 33.02, // huecos
  panal: 33.82, // panal
  tabla: 34.84, // tabla
  eso: 37.31, // eso
  fin: 39.13, // FIN
};

const FONDO = "#2A2412";
const P: Pieza[] = [
  { e: "✏️", x: 540, y: 1060, s: 300 },
  { e: "⬡", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.madera], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Seiscaras: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.madera, T.rueda], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🪵", x: 330, y: 1080, s: 170, d: T.madera, mov: "late" },
        { e: "🖊️", x: 750, y: 1080, s: 170, d: T.boligrafos },
      ]}
      bucle={{ d: T.final, hasta: T.rueda, texto: "cuántos lápices ahorra la fábrica: al final" }}
    />
  );
};

export const E1Norueda: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.rueda, T.dedos], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.rueda, "un lápiz redondo rueda"], [T.suelo, "termina en el suelo"], [T.mina, "la mina se rompe"], [T.detiene, "se detiene enseguida"]]}
      piezas={[
        { e: "🛞", x: 330, y: 1000, s: 135, d: T.rueda, mov: "flota" },
        { e: "⬇️", x: 750, y: 1000, s: 135, d: T.suelo, mov: "crece" },
        { e: "✏️", x: 330, y: 1290, s: 135, d: T.mina, mov: "cae" },
        { e: "🛑", x: 750, y: 1290, s: 135, d: T.detiene, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.detiene, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Tresdedos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.dedos, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.dedos, "tres dedos lo sujetan"], [T.pulgar, "el pulgar, el índice y el medio"], [T.resbala, "no resbala"], [T.ninos, "los de colores para niños"]]}
      piezas={[
        { e: "✋", x: 330, y: 1000, s: 135, d: T.dedos, mov: "izq" },
        { e: "👍", x: 750, y: 1000, s: 135, d: T.pulgar, mov: "der" },
        { e: "🚫", x: 330, y: 1290, s: 135, d: T.resbala, mov: "gira" },
        { e: "🖍️", x: 750, y: 1290, s: 135, d: T.ninos, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.ninos, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.ninos, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Unpanal: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la fábrica?"], [T.huecos, "encajan sin huecos"], [T.panal, "como un panal"], [T.tabla, "de cada tabla salen más"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🧩", x: 750, y: 1000, s: 135, d: T.huecos, mov: "flota" },
        { e: "🐝", x: 330, y: 1290, s: 135, d: T.panal, mov: "crece" },
        { e: "🪵", x: 750, y: 1290, s: 135, d: T.tabla, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.tabla, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.tabla+0.8, texto: "✏️ seis caras con razón" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
