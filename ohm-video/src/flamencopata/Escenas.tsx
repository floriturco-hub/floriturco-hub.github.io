import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/flamencopata/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Flamencos en una pata: menos pérdida de calor por las patas desnudas; Chang y Ting (Georgia Tech/Emory, Atlanta, 2017): postura estable pasiva, el peso cae sobre el pie y las articulaciones se bloquean; un flamenco muerto se sostenía solo.
export const T = {
  flamencos: 2.11, // flamencos
  dormidos: 5.20, // dormidos
  final: 6.40, // final
  calor: 10.51, // calor
  plumas: 12.36, // plumas
  mitad: 17.60, // mitad
  n2017: 19.56, // 2017
  cuesta: 23.27, // cuesta
  encima: 27.60, // encima
  bloquean: 29.60, // bloquean
  balancean: 31.49, // balancean
  yp: 33.53, // ¿Y
  colocar: 35.27, // colocar
  sostenia: 36.98, // sostenía
  trabajando: 39.02, // trabajando
  eso: 40.11, // eso
  fin: 41.53, // FIN
};

const FONDO = "#2A1424";
const P: Pieza[] = [
  { e: "🦩", x: 540, y: 1060, s: 360 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.flamencos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.flamencos, T.calor], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🦩", x: 540, y: 1060, s: 300, d: T.flamencos, mov: "late" },
        { e: "💤", x: 760, y: 860, s: 120, d: T.dormidos, mov: "flota" },
      ]}
      bucle={{ d: T.final, hasta: T.calor, texto: "qué descubrieron con flamencos muertos: al final" }}
    />
  );
};

export const Calor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.calor, T.n2017], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.calor, "una razón: el calor"], [T.plumas, "patas largas y sin plumas en agua fría"], [T.mitad, "con una pata escondida, pierden la mitad"]]}
      piezas={[
        { e: "🦩", x: 400, y: 1040, s: 260, d: T.calor },
        { e: "🌡️", x: 760, y: 960, s: 140, d: T.plumas, mov: "late" },
        { e: "💧", x: 760, y: 1200, s: 120, d: T.plumas+0.5, mov: "cae" },
        { e: "½", x: 760, y: 1300, s: 120, d: T.mitad, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "onda", d: T.mitad, x: 760, y: 1300, color: C.cyan }]}
    />
  );
};

export const Ciencia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.n2017, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.n2017, "Atlanta, 2017"], [T.cuesta, "en una pata le cuesta menos esfuerzo"], [T.encima, "su peso queda justo encima del pie"], [T.bloquean, "las articulaciones se bloquean solas"], [T.balancean, "casi no se balancean"]]}
      piezas={[
        { e: "🔬", x: 300, y: 980, s: 150, d: T.n2017 },
        { e: "🦩", x: 620, y: 1060, s: 260, d: T.cuesta },
        { e: "⬇️", x: 620, y: 860, s: 110, d: T.encima, mov: "cae" },
        { e: "🔒", x: 760, y: 1220, s: 110, d: T.bloquean, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.bloquean, x: 760, y: 1220, color: C.yellow }]}
    />
  );
};

export const Muertos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y los flamencos muertos?"], [T.colocar, "al colocar uno sobre una pata..."], [T.sostenia, "...se sostenía solo"]]}
      piezas={[
        { e: "🦩", x: 540, y: 1060, s: 300, d: T.colocar, mov: "cae" },
        { e: "✅", x: 820, y: 900, s: 130, d: T.sostenia, mov: "late" },
      ]}
      fx={[{ k: "onda", d: T.sostenia, x: 540, y: 1060, color: C.purpleLight }]}
      tarjeta={{ d: T.trabajando, texto: "💪 sin ningún músculo trabajando" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
