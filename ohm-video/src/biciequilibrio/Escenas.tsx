import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/biciequilibrio/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Autoestabilidad de la bicicleta: al inclinarse, la dirección gira hacia el mismo lado y la bici vuelve a ponerse bajo su centro de masa, gracias al avance (trail) de la horquilla y al reparto de masas; el efecto giroscópico ayuda poco. En 2011 Kooijman y colegas (Science) construyeron una bici sin efecto giroscópico ni avance que se mantenía estable sola.
export const T = {
  parada: 1.82, // Parada
  enseguida: 3.71, // enseguida
  movimiento: 4.73, // movimiento
  sola: 6.33, // sola
  final: 7.20, // final
  descubrieron: 7.93, // descubrieron
  ciclista: 9.31, // ciclista
  efecto: 10.26, // efecto
  ruedas: 11.42, // ruedas
  principal: 13.42, // principal
  truco: 14.11, // truco
  inclinarse: 16.10, // inclinarse
  manubrio: 17.53, // manubrio
  mismo: 18.91, // mismo
  vuelve: 20.22, // vuelve
  debajo: 21.02, // debajo
  inclinacion: 23.09, // inclinación
  horquilla: 23.86, // horquilla
  reparte: 25.02, // reparte
  correcciones: 27.05, // correcciones
  darse: 28.36, // darse
  yp: 29.38, // ¿Y
  n2011: 30.84, // 2011
  cientificos: 31.82, // científicos
  construyeron: 32.40, // construyeron
  giroscopico: 34.11, // giroscópico
  mantenia: 35.82, // mantenía
  eso: 37.74, // eso
  fin: 39.27, // FIN
};

const FONDO = "#1E2A1E";
const P: Pieza[] = [
  { e: "🚲", x: 540, y: 1060, s: 320 },
  { e: "❓", x: 820, y: 860, s: 110 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.parada], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.parada, T.efecto], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🚲", x: 340, y: 1080, s: 180, d: T.parada, mov: "gira" },
        { e: "💥", x: 340, y: 1260, s: 100, d: T.enseguida },
        { e: "🚲", x: 740, y: 1080, s: 180, d: T.movimiento, mov: "der" },
        { e: "✅", x: 740, y: 1300, s: 100, d: T.sola },
      ]}
      bucle={{ d: T.final, hasta: T.efecto, texto: "qué descubrieron con una bici sin ciclista: al final" }}
    />
  );
};

export const Giro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.efecto, T.truco], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.efecto, "el efecto giroscópico de las ruedas"], [T.ruedas, "ayuda..."], [T.principal, "pero no es lo principal"]]}
      piezas={[
        { e: "🛞", x: 540, y: 1080, s: 220, d: T.ruedas, mov: "gira" },
        { e: "❌", x: 540, y: 1080, s: 260, d: T.principal },
      ]}
    />
  );
};

export const Manubrio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.truco, T.inclinacion], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.truco, "el truco: cuando empieza a inclinarse"], [T.manubrio, "el manubrio gira"], [T.mismo, "hacia el mismo lado"], [T.vuelve, "y la bici vuelve a ponerse"], [T.debajo, "debajo del peso"]]}
      piezas={[
        { e: "🚲", x: 540, y: 1080, s: 240, d: T.inclinarse, mov: "izq" },
        { e: "↩️", x: 540, y: 880, s: 120, d: T.manubrio, mov: "gira" },
        { e: "⬇️", x: 540, y: 1320, s: 110, d: T.debajo, mov: "cae" },
      ]}
      fx={[{ k: "onda", d: T.vuelve, x: 540, y: 1080, color: C.orange }]}
    />
  );
};

export const Horquilla: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.inclinacion, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.inclinacion, "gracias a la inclinación de la horquilla"], [T.reparte, "y a cómo reparte el peso"], [T.correcciones, "el ciclista hace correcciones parecidas"], [T.darse, "sin darse cuenta"]]}
      piezas={[
        { e: "📐", x: 340, y: 1060, s: 150, d: T.horquilla },
        { e: "⚖️", x: 740, y: 1060, s: 150, d: T.reparte },
        { e: "🚴", x: 540, y: 1300, s: 160, d: T.correcciones, mov: "der" },
      ]}
    />
  );
};

export const Science: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y sin ciclista?"], [T.n2011, "en 2011, unos científicos"], [T.construyeron, "construyeron una bici sin efecto giroscópico"], [T.mantenia, "y se mantenía sola en movimiento"]]}
      piezas={[
        { e: "2011", x: 540, y: 900, s: 110, d: T.n2011, mov: "crece", txt: true, color: C.yellow },
        { e: "🔬", x: 340, y: 1120, s: 130, d: T.cientificos },
        { e: "🚲", x: 740, y: 1120, s: 190, d: T.construyeron, mov: "der" },
        { e: "✅", x: 740, y: 1340, s: 110, d: T.mantenia, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.mantenia, x: 740, y: 1120, color: C.yellow }]}
      tarjeta={{ d: T.mantenia+1.0, texto: "🚲 la bici se corrige a sí misma" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
