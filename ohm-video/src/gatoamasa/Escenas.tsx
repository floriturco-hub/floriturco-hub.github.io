import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/gatoamasa/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Amasar en gatos: conducta de lactancia (estimula la salida de leche) que persiste en adultos relajados; las almohadillas tienen glándulas que dejan olor (marcaje). La salivación al amasar se asocia a esa memoria de la lactancia.
export const T = {
  sube: 1.82, // sube
  empuja: 2.74, // empuja
  hiciera: 4.44, // hiciera
  final: 5.75, // final
  babea: 7.09, // babea
  gatitos: 8.80, // gatitos
  panza: 9.89, // panza
  madre: 10.40, // madre
  leche: 12.22, // leche
  adultos: 13.60, // adultos
  conservan: 13.96, // conservan
  seguros: 15.82, // seguros
  repiten: 17.38, // repiten
  manta: 18.95, // manta
  ademas: 19.93, // Además
  almohadillas: 20.80, // almohadillas
  glandulas: 21.64, // glándulas
  dejan: 23.49, // dejan
  marcan: 24.51, // marcan
  yp: 25.82, // ¿Y
  recuerdo: 27.56, // recuerdo
  cerebro: 28.44, // cerebro
  asocia: 28.87, // asocia
  venia: 30.55, // venía
  boca: 32.29, // boca
  eso: 33.13, // eso
  fin: 34.47, // FIN
};

const FONDO = "#2A2018";
const P: Pieza[] = [
  { e: "🐱", x: 540, y: 1060, s: 300 },
  { e: "🍞", x: 800, y: 880, s: 120 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.sube], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.sube, T.gatitos], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🐱", x: 360, y: 1060, s: 200, d: T.sube },
        { e: "🐾", x: 720, y: 1000, s: 120, d: T.empuja, mov: "late" },
        { e: "🍞", x: 720, y: 1240, s: 130, d: T.hiciera },
      ]}
      bucle={{ d: T.final, hasta: T.gatitos, texto: "por qué a veces babea mientras lo hace: al final" }}
    />
  );
};

export const Gatito: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.gatitos, T.ademas], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.gatitos, "los gatitos amasan la panza de su madre"], [T.leche, "al mamar: así sale más leche"], [T.adultos, "muchos gatos adultos lo conservan"], [T.seguros, "cuando se sienten seguros y relajados"], [T.manta, "sobre ti o sobre una manta suave"]]}
      piezas={[
        { e: "🐈", x: 360, y: 1060, s: 170, d: T.madre },
        { e: "🐱", x: 640, y: 1120, s: 110, d: T.gatitos, mov: "late" },
        { e: "🥛", x: 820, y: 1000, s: 100, d: T.leche },
        { e: "😌", x: 540, y: 1340, s: 120, d: T.seguros },
      ]}
    />
  );
};

export const Olor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.ademas, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.ademas, "además, en las almohadillas"], [T.glandulas, "tienen glándulas de olor"], [T.dejan, "al amasar te dejan su aroma"], [T.marcan, "y te marcan como suyo"]]}
      piezas={[
        { e: "🐾", x: 540, y: 980, s: 200, d: T.almohadillas },
        { e: "💨", x: 340, y: 1260, s: 110, d: T.dejan, mov: "flota" },
        { e: "🏷️", x: 740, y: 1260, s: 130, d: T.marcan, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.marcan, x: 740, y: 1260, color: C.cyan }]}
    />
  );
};

export const Baba: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la baba?"], [T.recuerdo, "es parte del mismo recuerdo"], [T.asocia, "su cerebro asocia amasar con la leche"], [T.boca, "y se le hace agua la boca"]]}
      piezas={[
        { e: "🧠", x: 340, y: 1060, s: 160, d: T.cerebro, mov: "late" },
        { e: "🥛", x: 740, y: 1000, s: 120, d: T.venia },
        { e: "🤤", x: 740, y: 1240, s: 160, d: T.boca, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.boca, x: 740, y: 1240, color: C.yellow }]}
      tarjeta={{ d: T.boca+0.6, texto: "🐱 si te amasa, está a gusto" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
