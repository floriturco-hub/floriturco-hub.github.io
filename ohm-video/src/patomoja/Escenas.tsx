import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/patomoja/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  sumerge: 2.84, // sumerge
  gotas: 5.96, // gotas
  final: 7.05, // final
  aceite: 11.56, // aceite
  cola: 14.40, // cola
  forma: 17.45, // forma
  barbas: 19.56, // barbas
  huecos: 22.18, // huecos
  aire: 25.45, // aire
  calientes: 29.09, // calientes
  yp: 30.11, // ¿Y
  empapa: 32.69, // empapa
  hundirse: 34.44, // hundirse
  eso: 36.26, // eso
  fin: 38.04, // FIN
};

const FONDO = "#1A2630";
const P: Pieza[] = [
  { e: "🦆", x: 540, y: 1060, s: 300 },
  { e: "💧", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.sumerge], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Elaguaresb: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.sumerge, T.aceite], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🦆", x: 330, y: 1080, s: 170, d: T.sumerge, mov: "late" },
        { e: "💧", x: 750, y: 1080, s: 170, d: T.gotas },
      ]}
      bucle={{ d: T.final, hasta: T.aceite, texto: "qué pasa con el jabón: al final" }}
    />
  );
};

export const E1Aceite: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.aceite, T.barbas], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.aceite, "se pensó que era el aceite"], [T.cola, "de una glándula en la cola"], [T.forma, "pero lo clave es la forma"]]}
      piezas={[
        { e: "🫒", x: 330, y: 1000, s: 150, d: T.aceite, mov: "flota" },
        { e: "🦆", x: 750, y: 1000, s: 150, d: T.cola, mov: "crece" },
        { e: "🪶", x: 540, y: 1290, s: 150, d: T.forma, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.forma, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Barbasdimi: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.barbas, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.barbas, "barbas que se enganchan"], [T.huecos, "huecos donde el agua no entra"], [T.aire, "y atrapan aire"], [T.calientes, "que los mantiene calientes"]]}
      piezas={[
        { e: "🔬", x: 330, y: 1000, s: 135, d: T.barbas, mov: "sube" },
        { e: "🕸️", x: 750, y: 1000, s: 135, d: T.huecos, mov: "izq" },
        { e: "🫧", x: 330, y: 1290, s: 135, d: T.aire, mov: "der" },
        { e: "🔥", x: 750, y: 1290, s: 135, d: T.calientes, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.calientes, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.calientes, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Eljabon: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el jabón?"], [T.empapa, "el agua empapa las plumas"], [T.hundirse, "y puede hundirse"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "💦", x: 750, y: 1000, s: 150, d: T.empapa },
        { e: "⬇️", x: 540, y: 1290, s: 150, d: T.hundirse, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.hundirse, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.hundirse+0.8, texto: "🦆 plumas impermeables por su forma" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
