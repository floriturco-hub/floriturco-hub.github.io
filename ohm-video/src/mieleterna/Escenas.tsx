import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/mieleterna/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Miel: <18-20 % de agua y mucho azúcar (ósmosis deshidrata microbios), pH ~3,9, glucosa oxidasa que produce peróxido de hidrógeno con humedad. Cristalizada no está dañada. Miel de ~5.500 años en una tumba de Georgia (2003).
export const T = {
  frasco: 2.33, // frasco
  decadas: 4.51, // décadas
  final: 6.33, // final
  agua: 10.84, // agua
  azucar: 13.74, // azúcar
  bacteria: 14.84, // bacteria
  seca: 17.67, // seca
  acida: 19.13, // ácida
  enzima: 22.25, // enzima
  oxigenada: 25.09, // oxigenada
  cristales: 28.29, // cristales
  calienta: 30.25, // calienta
  yp: 31.49, // ¿Y
  georgia: 32.80, // Georgia
  quinientos: 35.20, // quinientos
  eso: 36.58, // eso
  fin: 38.84, // FIN
};

const FONDO = "#2E2210";
const P: Pieza[] = [
  { e: "🍯", x: 540, y: 1060, s: 320 },
  { e: "🐝", x: 820, y: 880, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.frasco], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.frasco, T.agua], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🍯", x: 540, y: 1060, s: 260, d: T.frasco, mov: "late" },
        { e: "📅", x: 820, y: 900, s: 120, d: T.decadas, mov: "cae" },
        { e: "✅", x: 280, y: 900, s: 110, d: T.decadas+0.5 },
      ]}
      fx={[{ k: "destello", d: T.decadas, x: 540, y: 1060, color: C.yellow }]}
      bucle={{ d: T.final, hasta: T.agua, texto: "la miel más antigua jamás encontrada: al final" }}
    />
  );
};

export const Seca: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.agua, T.acida], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.agua, "muy poca agua: menos del 20 %"], [T.azucar, "y muchísimo azúcar"], [T.bacteria, "si cae una bacteria..."], [T.seca, "...la miel le chupa el agua y la seca"]]}
      piezas={[
        { e: "💧", x: 340, y: 1000, s: 120, d: T.agua },
        { e: "<20 %", x: 340, y: 1180, s: 70, d: T.agua+0.4, txt: true, color: C.cyan },
        { e: "🍬", x: 740, y: 1000, s: 130, d: T.azucar, mov: "late" },
        { e: "🦠", x: 540, y: 1240, s: 140, d: T.bacteria, h: T.seca, mov: "flota" },
        { e: "🥀", x: 540, y: 1240, s: 140, d: T.seca },
      ]}
      fx={[{ k: "particulas", d: T.seca, x: 540, y: 1240, color: C.orange }]}
    />
  );
};

export const Defensas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.acida, T.cristales], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.acida, "es ácida, como el jugo de naranja"], [T.enzima, "las abejas le añaden una enzima"], [T.oxigenada, "que produce agua oxigenada: un desinfectante"]]}
      piezas={[
        { e: "🍊", x: 340, y: 1000, s: 150, d: T.acida, mov: "late" },
        { e: "🐝", x: 740, y: 1000, s: 150, d: T.enzima, mov: "flota" },
        { e: "🧴", x: 540, y: 1250, s: 140, d: T.oxigenada, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.oxigenada, x: 540, y: 1250, color: C.cyan }]}
    />
  );
};

export const Cristales: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cristales, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cristales, "si se pone dura o con cristales..."], [T.calienta, "no está dañada: calienta el frasco"]]}
      piezas={[
        { e: "💎", x: 540, y: 1000, s: 180, d: T.cristales, h: T.calienta, mov: "gira" },
        { e: "♨️", x: 540, y: 1040, s: 200, d: T.calienta, mov: "sube" },
        { e: "🍯", x: 540, y: 1260, s: 140, d: T.calienta+0.5 },
      ]}
      fx={[{ k: "onda", d: T.calienta, x: 540, y: 1040, color: C.orange }]}
    />
  );
};

export const Antigua: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la más antigua?"], [T.georgia, "en Georgia hallaron miel"], [T.quinientos, "de hace unos 5.500 años"]]}
      piezas={[
        { e: "🏺", x: 540, y: 1020, s: 220, d: T.georgia, mov: "late" },
        { e: "5.500 años", x: 540, y: 1270, s: 90, d: T.quinientos, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.quinientos, x: 540, y: 1020, color: C.yellow, r: 200 }]}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
