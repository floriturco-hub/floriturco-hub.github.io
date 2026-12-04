import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/mocofrio/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Rinitis por frío: la nariz calienta y humedece el aire; con aire frío y seco aumenta el riego y la secreción, y el exceso gotea. Además, el vapor del aliento se condensa en la punta fría de la nariz.
export const T = {
  sales: 1.75, // sales
  gotear: 4.22, // gotear
  final: 6.04, // final
  calienta: 9.74, // calienta
  pulmones: 12.22, // pulmones
  seco: 14.11, // seco
  sangre: 17.16, // sangre
  liquido: 18.40, // líquido
  exceso: 20.11, // exceso
  rinitis: 22.25, // rinitis
  yp: 24.58, // ¿Y
  aliento: 26.98, // aliento
  punta: 28.73, // punta
  condensa: 30.87, // condensa
  ventana: 32.47, // ventana
  agua: 34.76, // agua
  eso: 35.53, // eso
  fin: 37.24, // FIN
};

const FONDO = "#142430";
const P: Pieza[] = [
  { e: "🥶", x: 540, y: 1060, s: 320 },
  { e: "💧", x: 600, y: 1250, s: 90 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.sales], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.sales, T.calienta], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "❄️", x: 260, y: 900, s: 130, d: T.sales, mov: "gira" },
        { e: "🧣", x: 540, y: 1060, s: 260, d: T.sales+0.3 },
        { e: "💧", x: 560, y: 1250, s: 90, d: T.gotear, mov: "cae" },
      ]}
      fx={[{ k: "particulas", d: T.sales, x: 540, y: 900, color: C.white }]}
      bucle={{ d: T.final, hasta: T.calienta, texto: "qué parte de ese moco no es moco: al final" }}
    />
  );
};

export const Nariz: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.calienta, T.seco], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.calienta, "tu nariz calienta y humedece el aire"], [T.pulmones, "antes de que llegue a los pulmones"]]}
      piezas={[
        { e: "👃", x: 340, y: 1040, s: 220, d: T.calienta, mov: "late" },
        { e: "🔥", x: 340, y: 1260, s: 100, d: T.calienta+0.5 },
        { e: "🫁", x: 760, y: 1060, s: 220, d: T.pulmones, mov: "izq" },
      ]}
      fx={[{ k: "onda", d: T.calienta, x: 340, y: 1040, color: C.orange }]}
    />
  );
};

export const Exceso: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.seco, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.seco, "con aire frío y seco, trabaja de más"], [T.sangre, "más sangre y más líquido"], [T.exceso, "el exceso sale por delante"], [T.rinitis, "rinitis por frío: es normal"]]}
      piezas={[
        { e: "🌬️", x: 260, y: 1000, s: 150, d: T.seco, mov: "der" },
        { e: "🩸", x: 540, y: 1000, s: 130, d: T.sangre, mov: "late" },
        { e: "💧", x: 780, y: 1000, s: 130, d: T.liquido, mov: "cae" },
        { e: "💧", x: 780, y: 1200, s: 100, d: T.exceso, mov: "cae" },
        { e: "✅", x: 540, y: 1280, s: 120, d: T.rinitis },
      ]}
      fx={[{ k: "destello", d: T.exceso, x: 780, y: 1200, color: C.cyan }]}
    />
  );
};

export const Vapor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y lo que no es moco?"], [T.aliento, "tu aliento caliente y húmedo"], [T.punta, "toca la punta fría de la nariz"], [T.condensa, "el vapor se condensa en gotitas"], [T.ventana, "como en una ventana fría"]]}
      piezas={[
        { e: "😮‍💨", x: 360, y: 1020, s: 220, d: T.aliento },
        { e: "👃", x: 700, y: 1000, s: 160, d: T.punta },
        { e: "💦", x: 760, y: 1200, s: 120, d: T.condensa, mov: "cae" },
        { e: "🪟", x: 540, y: 1260, s: 120, d: T.ventana, mov: "sube" },
      ]}
      fx={[{ k: "particulas", d: T.condensa, x: 720, y: 1100, color: C.cyan }]}
      tarjeta={{ d: T.agua, texto: "💧 parte de lo que gotea es solo agua" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
