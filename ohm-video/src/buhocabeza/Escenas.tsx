import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/buhocabeza/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Búhos: ojos tubulares fijos; 14 vértebras cervicales; de Kok-Mercado et al. (Johns Hopkins, 2013): forámenes transversos ~10 veces más anchos que las arterias y reservorios vasculares en la base de la cabeza. En humanos, un giro brusco puede disecar arterias.
export const T = {
  buho: 2.25, // búho
  doscientos: 5.38, // doscientos
  final: 7.20, // final
  ojos: 10.11, // ojos
  tubos: 11.71, // tubos
  cabeza: 16.00, // cabeza
  catorce: 17.75, // catorce
  doble: 19.71, // doble
  arterias: 21.75, // arterias
  anchos: 23.75, // anchos
  reservas: 27.89, // reservas
  cerebro: 29.20, // cerebro
  yp: 31.15, // ¿Y
  brusco: 32.33, // brusco
  derrame: 34.95, // derrame
  eso: 35.71, // eso
  fin: 37.82, // FIN
};

const FONDO = "#1C1C30";
const P: Pieza[] = [
  { e: "🦉", x: 540, y: 1060, s: 340 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.buho], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.buho, T.ojos], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🦉", x: 540, y: 1060, s: 280, d: T.buho, mov: "gira" },
        { e: "270°", x: 540, y: 1320, s: 100, d: T.doscientos, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "onda", d: T.doscientos, x: 540, y: 1060, color: C.purpleLight }]}
      bucle={{ d: T.final, hasta: T.ojos, texto: "qué te pasaría si lo intentaras: al final" }}
    />
  );
};

export const Ojos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.ojos, T.catorce], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.ojos, "sus ojos no se mueven"], [T.tubos, "son tubos fijos en el cráneo"], [T.cabeza, "tiene que girar toda la cabeza"]]}
      piezas={[
        { e: "👀", x: 540, y: 1000, s: 220, d: T.ojos, mov: "late" },
        { e: "🔭", x: 540, y: 1240, s: 140, d: T.tubos },
        { e: "🔄", x: 820, y: 900, s: 120, d: T.cabeza, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.tubos, x: 540, y: 1240, color: C.yellow }]}
    />
  );
};

export const Cuello: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.catorce, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.catorce, "14 vértebras en el cuello"], [T.doble, "el doble que nosotros"], [T.arterias, "arterias en agujeros más anchos"], [T.anchos+0.6, "no se aprietan al girar"], [T.reservas, "y reservas de sangre para el cerebro"]]}
      piezas={[
        { e: "14", x: 340, y: 1020, s: 160, d: T.catorce, mov: "crece", txt: true, color: C.yellow },
        { e: "🦴", x: 740, y: 1020, s: 150, d: T.doble, mov: "late" },
        { e: "🩸", x: 540, y: 1250, s: 130, d: T.arterias, mov: "flota" },
        { e: "🧠", x: 800, y: 1250, s: 120, d: T.cerebro },
      ]}
      fx={[{ k: "onda", d: T.arterias, x: 540, y: 1250, color: C.red }, { k: "destello", d: T.reservas, x: 800, y: 1250, color: C.cyan }]}
    />
  );
};

export const Tu: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      golpe={T.brusco}
      titulos={[[T.yp, "¿y tú?"], [T.brusco, "un giro brusco puede dañar las arterias"], [T.derrame, "y causar un derrame"]]}
      piezas={[
        { e: "🧍", x: 540, y: 1040, s: 240, d: T.yp+0.3 },
        { e: "⚠️", x: 800, y: 900, s: 140, d: T.brusco, mov: "late" },
        { e: "🩸", x: 540, y: 1260, s: 120, d: T.derrame },
      ]}
      fx={[{ k: "onda", d: T.brusco, x: 540, y: 1040, color: C.red }]}
      tarjeta={{ d: T.derrame+0.6, texto: "🚫 no lo intentes" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
