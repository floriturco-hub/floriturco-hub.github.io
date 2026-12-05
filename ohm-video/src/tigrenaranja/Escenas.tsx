import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/tigrenaranja/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  chillon: 3.64, // chillón
  selva: 5.82, // selva
  final: 7.13, // final
  truco: 9.67, // truco
  tres: 14.29, // tres
  rojo: 16.44, // rojo
  ciervos: 18.62, // ciervos
  distinguen: 21.78, // distinguen
  rayas: 24.51, // rayas
  yp: 28.29, // ¿Y
  verde: 31.75, // verde
  tarde: 35.42, // tarde
  eso: 36.22, // eso
  fin: 38.04, // FIN
};

const FONDO = "#2A1E14";
const P: Pieza[] = [
  { e: "🐅", x: 540, y: 1060, s: 300 },
  { e: "🦌", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.chillon], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Naranjachi: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.chillon, T.truco], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🟠", x: 330, y: 1080, s: 170, d: T.chillon, mov: "late" },
        { e: "🌿", x: 750, y: 1080, s: 170, d: T.selva },
      ]}
      bucle={{ d: T.final, hasta: T.truco, texto: "cómo lo ve un ciervo: al final" }}
    />
  );
};

export const E1Tresconos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.truco, T.ciervos], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.truco, "el truco está en las presas"], [T.tres, "nosotros tenemos tres conos"], [T.rojo, "rojo, verde y azul"]]}
      piezas={[
        { e: "🎩", x: 330, y: 1000, s: 150, d: T.truco, mov: "flota" },
        { e: "3", x: 750, y: 1000, s: 112, d: T.tres, mov: "crece", txt: true, color: C.yellow },
        { e: "🔴", x: 540, y: 1290, s: 150, d: T.rojo, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.rojo, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Dosconos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.ciervos, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.ciervos, "los ciervos solo tienen dos"], [T.distinguen, "no distinguen rojo y verde"], [T.rayas, "las rayas rompen la silueta"]]}
      piezas={[
        { e: "🦌", x: 330, y: 1000, s: 150, d: T.ciervos, mov: "sube" },
        { e: "🚫", x: 750, y: 1000, s: 150, d: T.distinguen, mov: "izq" },
        { e: "🦓", x: 540, y: 1290, s: 150, d: T.rayas, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.rayas, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.rayas, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Seveverde: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y cómo lo ve un ciervo?"], [T.verde, "el naranja se ve verde"], [T.tarde, "hasta que es tarde"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🟢", x: 750, y: 1000, s: 150, d: T.verde, mov: "late" },
        { e: "⏰", x: 540, y: 1290, s: 150, d: T.tarde },
      ]}
      fx={[{ k: "destello", d: T.tarde, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.tarde+0.8, texto: "🐅 camuflaje para ojos de ciervo" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
