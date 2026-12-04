import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/vacaestomagos/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Rumiantes: un estómago con cuatro compartimentos (rumen, retículo, omaso y abomaso); los microbios del rumen fermentan la celulosa; regurgitan y remastican (rumia); el abomaso es el estómago "verdadero". Una vaca produce de 100 a 150 litros de saliva al día.
export const T = {
  realidad: 2.25, // realidad
  partes: 4.95, // partes
  final: 6.04, // final
  pasto: 8.98, // pasto
  sola: 12.29, // sola
  rumen: 14.18, // rumen
  microbios: 16.07, // microbios
  regurgita: 18.76, // regurgita
  masticar: 20.62, // masticar
  rumiar: 23.93, // rumiar
  segunda: 25.82, // segunda
  absorben: 28.14, // absorben
  cuarta: 29.67, // cuarta
  yp: 32.07, // ¿Y
  cien: 34.40, // cien
  fermentar: 36.66, // fermentar
  eso: 37.96, // eso
  fin: 40.15, // FIN
};

const FONDO = "#1E2A14";
const P: Pieza[] = [
  { e: "🐄", x: 540, y: 1060, s: 320 },
  { e: "4", x: 840, y: 860, s: 140, txt: true, color: C.yellow },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.realidad], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.realidad, T.pasto], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🐄", x: 360, y: 1060, s: 220, d: T.realidad },
        { e: "1", x: 740, y: 1000, s: 160, d: T.realidad+0.8, h: T.partes, mov: "crece", txt: true, color: C.cyan },
        { e: "1 = 4", x: 740, y: 1000, s: 120, d: T.partes, mov: "crece", txt: true, color: C.yellow },
      ]}
      bucle={{ d: T.final, hasta: T.pasto, texto: "cuánta saliva produce al día: al final" }}
    />
  );
};

export const Rumen: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.pasto, T.regurgita], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.pasto, "el pasto es muy difícil de digerir"], [T.sola, "la vaca no puede sola"], [T.rumen, "en el rumen viven miles de millones de microbios"], [T.microbios+0.8, "que fermentan la hierba"]]}
      piezas={[
        { e: "🌿", x: 540, y: 1000, s: 200, d: T.pasto, h: T.rumen, mov: "flota" },
        { e: "🦠", x: 360, y: 1060, s: 100, d: T.rumen, mov: "flota" },
        { e: "🦠", x: 540, y: 1000, s: 100, d: T.rumen+0.2, mov: "flota" },
        { e: "🦠", x: 720, y: 1060, s: 100, d: T.rumen+0.4, mov: "flota" },
        { e: "🫧", x: 540, y: 1260, s: 120, d: T.microbios+0.8, mov: "sube" },
      ]}
      fx={[{ k: "particulas", d: T.microbios, x: 540, y: 1040, color: C.cyan }]}
    />
  );
};

export const Rumiar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.regurgita, T.segunda], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.regurgita, "regurgita la bola de pasto"], [T.masticar, "la vuelve a masticar durante horas"], [T.rumiar, "eso es rumiar"]]}
      piezas={[
        { e: "⬆️", x: 300, y: 1060, s: 130, d: T.regurgita, mov: "sube" },
        { e: "🐄", x: 600, y: 1060, s: 220, d: T.masticar, mov: "late" },
        { e: "🔁", x: 860, y: 900, s: 110, d: T.rumiar, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.rumiar, x: 860, y: 900, color: C.orange }]}
    />
  );
};

export const Partes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.segunda, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.segunda, "la segunda y la tercera filtran"], [T.absorben, "y absorben agua"], [T.cuarta, "la cuarta se parece a nuestro estómago"]]}
      piezas={[
        { e: "2", x: 300, y: 1060, s: 140, d: T.segunda, mov: "crece", txt: true, color: C.cyan },
        { e: "3", x: 540, y: 1060, s: 140, d: T.segunda+0.5, mov: "crece", txt: true, color: C.cyan },
        { e: "💧", x: 540, y: 1260, s: 100, d: T.absorben, mov: "cae" },
        { e: "4", x: 780, y: 1060, s: 140, d: T.cuarta, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.cuarta, x: 780, y: 1060, color: C.yellow }]}
    />
  );
};

export const Saliva: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la saliva?"], [T.cien, "más de 100 litros al día"], [T.fermentar, "para ayudar a fermentar el pasto"]]}
      piezas={[
        { e: "🤤", x: 540, y: 1000, s: 200, d: T.yp+0.3, mov: "late" },
        { e: "100 L", x: 540, y: 1260, s: 120, d: T.cien, mov: "crece", txt: true, color: C.cyan },
      ]}
      fx={[{ k: "particulas", d: T.cien, x: 540, y: 1260, color: C.cyan }, { k: "destello", d: T.cien, x: 540, y: 1260, color: C.white }]}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
