import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/llantanegra/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// El caucho natural es blanquecino; las primeras llantas eran claras por el óxido de zinc y se gastaban rápido. Desde ~1910 se añade negro de humo (carbon black), que refuerza el caucho, mejora la resistencia a la abrasión, disipa calor y protege del ultravioleta. Por eso son negras.
export const T = {
  caucho: 2.11, // caucho
  blanco: 3.27, // blanco
  todas: 4.14, // todas
  final: 6.11, // final
  color: 6.98, // color
  gastaban: 10.26, // gastaban
  luego: 11.78, // Luego
  anadir: 12.95, // añadir
  negro: 13.38, // negro
  polvo: 14.40, // polvo
  hollin: 15.67, // hollín
  resistentes: 17.60, // resistentes
  refuerza: 19.27, // refuerza
  roce: 21.24, // roce
  disipa: 22.51, // disipa
  protege: 23.71, // protege
  agrieta: 25.82, // agrieta
  llanta: 27.56, // llanta
  yp: 28.66, // ¿Y
  blancas: 30.00, // blancas
  oxido: 31.60, // óxido
  zinc: 32.00, // zinc
  eso: 33.42, // eso
  fin: 34.98, // FIN
};

const FONDO = "#1E1E22";
const P: Pieza[] = [
  { e: "🛞", x: 540, y: 1060, s: 320 },
  { e: "❓", x: 820, y: 860, s: 110 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.caucho], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.caucho, T.gastaban], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🌳", x: 340, y: 1060, s: 170, d: T.caucho },
        { e: "⚪", x: 340, y: 1260, s: 100, d: T.blanco },
        { e: "🛞", x: 740, y: 1060, s: 200, d: T.todas, mov: "gira" },
      ]}
      bucle={{ d: T.final, hasta: T.gastaban, texto: "de qué color eran las primeras llantas: al final" }}
    />
  );
};

export const Humo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.gastaban, T.refuerza], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.gastaban, "las primeras se gastaban rapidísimo"], [T.anadir, "luego descubrieron que añadir"], [T.negro, "negro de humo"], [T.polvo, "polvo de carbono, como hollín"], [T.resistentes, "las hacía muchísimo más resistentes"]]}
      piezas={[
        { e: "🛞", x: 340, y: 1000, s: 140, d: T.gastaban },
        { e: "📉", x: 340, y: 1200, s: 100, d: T.gastaban+0.3 },
        { e: "💨", x: 740, y: 1000, s: 150, d: T.negro, mov: "sube" },
        { e: "⚫", x: 740, y: 1220, s: 110, d: T.polvo, mov: "late" },
        { e: "💪", x: 540, y: 1360, s: 120, d: T.resistentes, mov: "crece" },
      ]}
      fx={[{ k: "particulas", d: T.hollin, x: 740, y: 1100, color: C.grey }]}
    />
  );
};

export const Refuerza: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.refuerza, T.llanta], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.refuerza, "el carbono refuerza el caucho"], [T.roce, "aguanta mejor el roce con el asfalto"], [T.disipa, "disipa el calor"], [T.protege, "y lo protege del ultravioleta"], [T.agrieta, "así no se agrieta"]]}
      piezas={[
        { e: "🛣️", x: 340, y: 1000, s: 140, d: T.roce },
        { e: "🔥", x: 740, y: 1000, s: 120, d: T.disipa, mov: "sube" },
        { e: "☀️", x: 340, y: 1240, s: 120, d: T.protege, mov: "gira" },
        { e: "🛡️", x: 740, y: 1240, s: 130, d: T.protege+0.3 },
      ]}
      fx={[{ k: "destello", d: T.agrieta, x: 540, y: 1120, color: C.yellow }]}
    />
  );
};

export const Negra: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.llanta, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.llanta, "como el humo es negro, la llanta también"]]}
      piezas={[
        { e: "🛞", x: 540, y: 1080, s: 260, d: T.llanta, mov: "gira" },
      ]}
    />
  );
};

export const Blancas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y las primeras?"], [T.blancas, "eran blancas o grisáceas"], [T.oxido, "por el óxido de zinc que llevaban"]]}
      piezas={[
        { e: "🚗", x: 340, y: 1080, s: 180, d: T.blancas },
        { e: "⚪", x: 340, y: 1300, s: 100, d: T.blancas+0.3 },
        { e: "🧪", x: 740, y: 1080, s: 160, d: T.oxido, mov: "late" },
        { e: "Zn", x: 740, y: 1300, s: 110, d: T.zinc, mov: "crece", txt: true, color: C.cyan },
      ]}
      fx={[{ k: "destello", d: T.zinc, x: 740, y: 1300, color: C.cyan }]}
      tarjeta={{ d: T.zinc+0.8, texto: "🛞 el negro llegó hacia 1910" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
