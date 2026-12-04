import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/tiburondientes/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Tiburones: dientes sin raíces anclados a la encía, con filas de repuesto que avanzan como una cinta (reemplazo en días o semanas); miles a lo largo de la vida. El esqueleto de cartílago casi no fosiliza: del megalodón casi solo hay dientes.
export const T = {
  puede: 2.87, // puede
  mil: 4.22, // mil
  final: 6.40, // final
  raices: 11.93, // raíces
  encia: 13.64, // encía
  fila: 14.76, // fila
  repuesto: 16.55, // repuesto
  cinta: 17.53, // cinta
  rompe: 19.78, // rompe
  avanza: 21.09, // avanza
  semanas: 23.64, // semanas
  yp: 24.51, // ¿Y
  cartilago: 26.55, // cartílago
  miles: 30.84, // miles
  megalodon: 33.56, // megalodón
  eso: 36.22, // eso
  fin: 38.47, // FIN
};

const FONDO = "#102430";
const P: Pieza[] = [
  { e: "🦈", x: 540, y: 1060, s: 340 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.puede], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.puede, T.raices], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🦈", x: 540, y: 1040, s: 260, d: T.puede, mov: "flota" },
        { e: "+20.000", x: 540, y: 1300, s: 100, d: T.mil, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.mil, x: 540, y: 1300, color: C.yellow }]}
      bucle={{ d: T.final, hasta: T.raices, texto: "por qué hay dientes fósiles por todas partes: al final" }}
    />
  );
};

export const Raices: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.raices, T.fila], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.raices, "sus dientes no tienen raíces"], [T.encia, "están pegados a la encía"]]}
      piezas={[
        { e: "🦷", x: 540, y: 1020, s: 220, d: T.raices, mov: "late" },
        { e: "❌", x: 540, y: 1240, s: 120, d: T.raices+0.5 },
      ]}
      fx={[{ k: "onda", d: T.encia, x: 540, y: 1020, color: C.red }]}
    />
  );
};

export const Cinta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.fila, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.fila, "detrás hay varias filas de repuesto"], [T.cinta, "como una cinta transportadora"], [T.rompe, "si se cae uno..."], [T.avanza, "el de atrás avanza y ocupa su lugar"], [T.semanas, "en días o semanas"]]}
      piezas={[
        { e: "🦷", x: 300, y: 1000, s: 100, d: T.fila },
        { e: "🦷", x: 450, y: 1000, s: 100, d: T.fila+0.15 },
        { e: "🦷", x: 600, y: 1000, s: 100, d: T.fila+0.3 },
        { e: "🦷", x: 750, y: 1000, s: 100, d: T.fila+0.45 },
        { e: "🦷", x: 300, y: 1140, s: 90, d: T.repuesto },
        { e: "🦷", x: 450, y: 1140, s: 90, d: T.repuesto+0.15 },
        { e: "🦷", x: 600, y: 1140, s: 90, d: T.repuesto+0.3 },
        { e: "🦷", x: 750, y: 1140, s: 90, d: T.repuesto+0.45 },
        { e: "⬆️", x: 600, y: 1290, s: 110, d: T.avanza, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.rompe, x: 600, y: 1000, color: C.red }, { k: "onda", d: T.avanza, x: 600, y: 1070, color: C.yellow }]}
    />
  );
};

export const Fosiles: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y los fósiles?"], [T.cartilago, "su esqueleto es de cartílago: casi no se fosiliza"], [T.miles, "pierden miles de dientes"], [T.megalodon, "del megalodón casi solo hay dientes"]]}
      piezas={[
        { e: "🦴", x: 360, y: 1000, s: 150, d: T.cartilago },
        { e: "❌", x: 360, y: 1000, s: 190, d: T.cartilago+0.6 },
        { e: "🦷", x: 720, y: 1000, s: 150, d: T.cartilago+1.4, mov: "late" },
        { e: "🏖️", x: 540, y: 1250, s: 150, d: T.miles, mov: "sube" },
        { e: "🦈", x: 540, y: 1250, s: 220, d: T.megalodon, mov: "crece" },
      ]}
      fx={[{ k: "particulas", d: T.miles, x: 540, y: 1250, color: C.white }, { k: "destello", d: T.megalodon, x: 540, y: 1250, color: C.orange, r: 220 }]}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
