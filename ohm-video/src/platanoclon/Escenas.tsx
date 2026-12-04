import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/platanoclon/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// La mayoría del plátano de exportación es Cavendish: triploide, sin semillas viables, propagado por hijuelos, así que las plantas son clones. La Gros Michel, más sabrosa, fue arrasada a mediados del siglo XX por el mal de Panamá (Fusarium); hoy la raza tropical 4 amenaza a la Cavendish.
export const T = {
  comes: 2.91, // comes
  identico: 4.22, // idéntico
  demas: 5.38, // demás
  final: 6.84, // final
  abuelos: 9.16, // abuelos
  variedad: 10.33, // variedad
  cavendish: 12.22, // Cavendish
  semillas: 14.26, // semillas
  siembran: 15.93, // siembran
  plantan: 16.84, // plantan
  brotes: 17.20, // brotes
  base: 18.25, // base
  copia: 20.87, // copia
  exacta: 21.89, // exacta
  problema: 24.00, // problema
  enfermedad: 25.16, // enfermedad
  acabar: 26.91, // acabar
  yp: 28.29, // ¿Y
  gros: 30.04, // Gros
  sabroso: 31.16, // sabroso
  hongo: 32.22, // hongo
  mediados: 33.20, // mediados
  veinte: 33.93, // veinte
  eso: 34.69, // eso
  fin: 36.87, // FIN
};

const FONDO = "#2A2614";
const P: Pieza[] = [
  { e: "🍌", x: 380, y: 1060, s: 230 },
  { e: "🍌", x: 700, y: 1060, s: 230 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.comes], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.comes, T.variedad], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🍌", x: 300, y: 1060, s: 150, d: T.comes },
        { e: "=", x: 540, y: 1060, s: 110, d: T.identico, txt: true, color: C.white },
        { e: "🍌", x: 780, y: 1060, s: 150, d: T.identico+0.2 },
        { e: "👵", x: 540, y: 1320, s: 120, d: T.abuelos },
      ]}
      bucle={{ d: T.final, hasta: T.variedad, texto: "qué pasó con el plátano de tus abuelos: al final" }}
    />
  );
};

export const Cavendish: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.variedad, T.siembran], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.variedad, "la variedad más vendida del mundo"], [T.cavendish, "es la Cavendish"], [T.semillas, "sus frutos no tienen semillas útiles"]]}
      piezas={[
        { e: "🌎", x: 340, y: 1060, s: 160, d: T.variedad },
        { e: "🍌", x: 740, y: 1060, s: 180, d: T.cavendish, mov: "late" },
        { e: "🌱", x: 540, y: 1300, s: 110, d: T.semillas },
        { e: "❌", x: 540, y: 1300, s: 130, d: T.semillas+0.3 },
      ]}
    />
  );
};

export const Brotes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.siembran, T.problema], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.siembran, "no se siembran"], [T.brotes, "se plantan brotes"], [T.base, "de la base de otra planta"], [T.copia, "cada planta es una copia"], [T.exacta, "genética exacta"]]}
      piezas={[
        { e: "🌴", x: 340, y: 1080, s: 200, d: T.brotes },
        { e: "🌱", x: 560, y: 1260, s: 110, d: T.base, mov: "sube" },
        { e: "🌴", x: 760, y: 1080, s: 200, d: T.copia },
        { e: "🧬", x: 540, y: 900, s: 110, d: T.exacta, mov: "gira" },
      ]}
    />
  );
};

export const Riesgo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.problema, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.problema, "eso tiene un problema"], [T.enfermedad, "si una enfermedad ataca a una"], [T.acabar, "puede acabar con todas"]]}
      piezas={[
        { e: "🌴", x: 300, y: 1100, s: 140, d: T.problema },
        { e: "🌴", x: 540, y: 1100, s: 140, d: T.problema+0.2 },
        { e: "🌴", x: 780, y: 1100, s: 140, d: T.problema+0.4 },
        { e: "🦠", x: 300, y: 920, s: 110, d: T.enfermedad, mov: "late" },
        { e: "💀", x: 540, y: 1320, s: 140, d: T.acabar, mov: "crece" },
      ]}
      fx={[{ k: "particulas", d: T.acabar, x: 540, y: 1100, color: C.red }]}
    />
  );
};

export const Gros: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el de los abuelos?"], [T.gros, "era el Gros Michel"], [T.sabroso, "más sabroso"], [T.hongo, "otro hongo lo arrasó"], [T.mediados, "a mediados del siglo XX"]]}
      piezas={[
        { e: "🍌", x: 340, y: 1060, s: 190, d: T.gros },
        { e: "😋", x: 340, y: 1300, s: 110, d: T.sabroso },
        { e: "🍄", x: 740, y: 1060, s: 160, d: T.hongo, mov: "crece" },
        { e: "1950", x: 740, y: 1300, s: 100, d: T.mediados, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.hongo, x: 740, y: 1060, color: C.red }]}
      tarjeta={{ d: T.veinte+0.8, texto: "🍌 y la Cavendish ya tiene su propio hongo" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
