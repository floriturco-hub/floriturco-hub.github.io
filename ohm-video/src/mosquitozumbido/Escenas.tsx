import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/mosquitozumbido/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  pitido: 2.33, // pitido
  oscuridad: 3.13, // oscuridad
  final: 6.04, // final
  boca: 10.54, // boca
  alas: 11.64, // alas
  seiscientas: 12.80, // seiscientas
  cara: 18.00, // cara
  dioxido: 19.20, // dióxido
  calor: 21.16, // calor
  hembras: 23.27, // hembras
  yp: 26.33, // ¿Y
  tono: 29.31, // tono
  armonia: 30.98, // armonía
  vuelo: 34.04, // vuelo
  eso: 34.84, // eso
  fin: 36.66, // FIN
};

const FONDO = "#1E1E26";
const P: Pieza[] = [
  { e: "🦟", x: 540, y: 1060, s: 300 },
  { e: "🎵", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.pitido], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Elpitido: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.pitido, T.boca], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🔊", x: 330, y: 1080, s: 170, d: T.pitido, mov: "late" },
        { e: "🌙", x: 750, y: 1080, s: 170, d: T.oscuridad },
      ]}
      bucle={{ d: T.final, hasta: T.boca, texto: "para qué lo usan: al final" }}
    />
  );
};

export const E1Susalas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.boca, T.cara], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.boca, "no es la boca"], [T.alas, "son sus alas"], [T.seiscientas, "600 veces por segundo"]]}
      piezas={[
        { e: "👄", x: 330, y: 1000, s: 150, d: T.boca, mov: "flota" },
        { e: "🪽", x: 750, y: 1000, s: 150, d: T.alas, mov: "crece" },
        { e: "600/s", x: 540, y: 1290, s: 112, d: T.seiscientas, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.seiscientas, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Teencuentr: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cara, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cara, "se acerca a tu cara"], [T.dioxido, "atraído por tu CO₂"], [T.calor, "y el calor de tu piel"], [T.hembras, "solo pican las hembras"]]}
      piezas={[
        { e: "😴", x: 330, y: 1000, s: 135, d: T.cara, mov: "sube" },
        { e: "CO₂", x: 750, y: 1000, s: 101, d: T.dioxido, mov: "crece", txt: true, color: C.cyan },
        { e: "🔥", x: 330, y: 1290, s: 135, d: T.calor, mov: "der" },
        { e: "🦟", x: 750, y: 1290, s: 135, d: T.hembras, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.hembras, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.hembras, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Undueto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y para qué lo usan?"], [T.tono, "ajustan el tono"], [T.armonia, "hasta sonar en armonía"], [T.vuelo, "y se aparean en vuelo"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🎵", x: 750, y: 1000, s: 135, d: T.tono },
        { e: "🎶", x: 330, y: 1290, s: 135, d: T.armonia, mov: "flota" },
        { e: "💕", x: 750, y: 1290, s: 135, d: T.vuelo, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.vuelo, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.vuelo+0.8, texto: "🦟 una canción de amor" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
