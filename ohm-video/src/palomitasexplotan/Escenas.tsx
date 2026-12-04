import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/palomitasexplotan/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Palomitas: pericarpio duro y almidón con ~14 % de agua; el vapor no escapa, la presión sube y hacia ~180 °C el grano revienta; el almidón gelatinizado se expande y solidifica en espuma. Los granos que no revientan tienen el pericarpio dañado o poca humedad.
export const T = {
  grano: 2.25, // grano
  blanca: 4.36, // blanca
  final: 6.18, // final
  cascara: 10.26, // cáscara
  almidon: 11.89, // almidón
  calentarlo: 14.11, // calentarlo
  vapor: 15.74, // vapor
  presion: 18.55, // presión
  ochenta: 21.31, // ochenta
  revienta: 22.76, // revienta
  expande: 24.76, // expande
  espuma: 26.29, // espuma
  yp: 29.02, // ¿Y
  agrietada: 31.13, // agrietada
  escapa: 33.67, // escapa
  eso: 35.67, // eso
  fin: 37.38, // FIN
};

const FONDO = "#2A1E30";
const P: Pieza[] = [
  { e: "🍿", x: 540, y: 1060, s: 320 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.grano], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.grano, T.cascara], [1, 1.05])}
      fondo={FONDO}
      golpe={T.blanca}
      piezas={[
        { e: "🌽", x: 340, y: 1060, s: 180, d: T.grano },
        { e: "➡️", x: 540, y: 1060, s: 100, d: T.blanca-0.6 },
        { e: "🍿", x: 740, y: 1060, s: 200, d: T.blanca, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.blanca, x: 740, y: 1060, color: C.white, r: 220 }]}
      bucle={{ d: T.final, hasta: T.cascara, texto: "por qué algunos granos nunca revientan: al final" }}
    />
  );
};

export const Dentro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cascara, T.calentarlo], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cascara, "una cáscara dura"], [T.almidon, "y dentro, almidón con un poquito de agua"]]}
      piezas={[
        { e: "🌽", x: 540, y: 1000, s: 220, d: T.cascara, mov: "late" },
        { e: "💧", x: 540, y: 1250, s: 110, d: T.almidon+0.6, mov: "cae" },
      ]}
    />
  );
};

export const Presion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.calentarlo, T.ochenta], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.calentarlo, "al calentarlo, el agua se vuelve vapor"], [T.presion-1, "la cáscara no lo deja escapar"], [T.presion, "y la presión sube muchísimo"]]}
      piezas={[
        { e: "🔥", x: 540, y: 1280, s: 140, d: T.calentarlo, mov: "late" },
        { e: "♨️", x: 540, y: 1000, s: 180, d: T.vapor, mov: "sube" },
        { e: "📈", x: 800, y: 900, s: 120, d: T.presion, mov: "crece" },
      ]}
      fx={[{ k: "onda", d: T.presion, x: 540, y: 1000, color: C.red }]}
    />
  );
};

export const Pop: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.ochenta, T.yp], [1, 1.05])}
      fondo={FONDO}
      golpe={T.revienta}
      titulos={[[T.ochenta, "cerca de los 180 grados"], [T.revienta, "la cáscara revienta de golpe"], [T.expande, "el almidón se expande"], [T.espuma, "como una espuma, y se enfría en una nube blanca"]]}
      piezas={[
        { e: "180 °C", x: 540, y: 960, s: 100, d: T.ochenta, h: T.revienta, mov: "crece", txt: true, color: C.red },
        { e: "💥", x: 540, y: 1060, s: 260, d: T.revienta, h: T.expande },
        { e: "🍿", x: 540, y: 1060, s: 260, d: T.expande, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.revienta, x: 540, y: 1060, color: C.yellow, r: 260 }, { k: "particulas", d: T.revienta, x: 540, y: 1060, color: C.white }]}
    />
  );
};

export const Fallo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y los que no revientan?"], [T.agrietada, "cáscara agrietada o poca agua"], [T.escapa, "el vapor escapa sin acumular presión"]]}
      piezas={[
        { e: "🌽", x: 540, y: 1040, s: 200, d: T.yp+0.3 },
        { e: "⚡", x: 700, y: 960, s: 110, d: T.agrietada },
        { e: "💨", x: 800, y: 1100, s: 130, d: T.escapa, mov: "der" },
      ]}
      fx={[{ k: "onda", d: T.escapa, x: 540, y: 1040, color: C.cyan }]}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
