import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/chiclesabor/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// El chicle es una base de goma insoluble con azúcares o edulcorantes y aromas. Los azúcares se disuelven en la saliva en pocos minutos; los aromas (p. ej., mentol) siguen liberándose, pero sin dulzor se perciben mucho menos (Davidson et al., Nature, 1999). Añadir azúcar devuelve la percepción del aroma.
export const T = {
  pocos: 2.33, // pocos
  goma: 4.04, // goma
  final: 4.87, // final
  revivirlo: 5.67, // revivirlo
  tiene: 7.24, // tiene
  base: 7.67, // base
  disuelve: 8.80, // disuelve
  mezclada: 9.49, // mezclada
  azucar: 10.04, // azúcar
  endulzantes: 10.54, // endulzantes
  aceites: 11.35, // aceites
  masticar: 12.69, // masticar
  saliva: 13.46, // saliva
  dulce: 14.33, // dulce
  tragas: 15.16, // tragas
  aromas: 16.95, // aromas
  siguen: 17.38, // siguen
  dulzor: 18.96, // dulzor
  cerebro: 19.56, // cerebro
  suma: 22.47, // suma
  lengua: 22.91, // lengua
  nariz: 23.49, // nariz
  yp: 24.22, // ¿Y
  anades: 25.82, // añades
  vuelve: 27.64, // vuelve
  eso: 28.95, // eso
  fin: 30.91, // FIN
};

const FONDO = "#2A1A26";
const P: Pieza[] = [
  { e: "🍬", x: 540, y: 1060, s: 300 },
  { e: "😐", x: 800, y: 880, s: 120 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.pocos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.pocos, T.tiene], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "⏱️", x: 340, y: 1060, s: 150, d: T.pocos },
        { e: "🍬", x: 740, y: 1060, s: 170, d: T.pocos+0.4 },
        { e: "😐", x: 740, y: 1280, s: 120, d: T.goma, mov: "late" },
      ]}
      bucle={{ d: T.final, hasta: T.tiene, texto: "cómo revivir su sabor: al final" }}
    />
  );
};

export const Base: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.tiene, T.masticar], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.tiene, "tiene una base de goma"], [T.disuelve, "que no se disuelve"], [T.mezclada, "mezclada con azúcar o endulzantes"], [T.aceites, "y aceites de sabor"]]}
      piezas={[
        { e: "🟣", x: 540, y: 960, s: 150, d: T.base },
        { e: "🍭", x: 340, y: 1240, s: 120, d: T.azucar },
        { e: "🌿", x: 740, y: 1240, s: 120, d: T.aceites, mov: "late" },
      ]}
    />
  );
};

export const Saliva: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.masticar, T.aromas], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.masticar, "al masticar, la saliva"], [T.dulce, "disuelve el dulce"], [T.tragas, "y te lo tragas en pocos minutos"]]}
      piezas={[
        { e: "😋", x: 340, y: 1060, s: 160, d: T.masticar },
        { e: "💧", x: 740, y: 1000, s: 120, d: T.saliva, mov: "cae" },
        { e: "🍭", x: 740, y: 1220, s: 120, d: T.dulce },
        { e: "⬇️", x: 740, y: 1380, s: 90, d: T.tragas, mov: "cae" },
      ]}
    />
  );
};

export const Cerebro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.aromas, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.aromas, "los aromas siguen ahí más tiempo"], [T.dulzor, "pero sin dulzor"], [T.cerebro, "tu cerebro casi no los nota"], [T.suma, "el sabor es la suma de lengua y nariz"]]}
      piezas={[
        { e: "🌿", x: 340, y: 1000, s: 130, d: T.aromas, mov: "flota" },
        { e: "🧠", x: 740, y: 1000, s: 150, d: T.cerebro, mov: "late" },
        { e: "👅", x: 380, y: 1280, s: 130, d: T.lengua },
        { e: "➕", x: 540, y: 1280, s: 90, d: T.lengua+0.2 },
        { e: "👃", x: 700, y: 1280, s: 130, d: T.nariz },
      ]}
      fx={[{ k: "destello", d: T.nariz, x: 540, y: 1280, color: C.orange }]}
    />
  );
};

export const Revivir: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y revivirlo?"], [T.anades, "si le añades un poco de azúcar"], [T.vuelve, "el aroma vuelve a sentirse"]]}
      piezas={[
        { e: "🍬", x: 340, y: 1060, s: 170, d: T.anades },
        { e: "🍚", x: 740, y: 1000, s: 120, d: T.anades+0.4, mov: "cae" },
        { e: "😋", x: 740, y: 1260, s: 150, d: T.vuelve, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.vuelve, x: 740, y: 1260, color: C.yellow }]}
      tarjeta={{ d: T.vuelve+0.8, texto: "🍬 el sabor nunca se fue del todo" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
