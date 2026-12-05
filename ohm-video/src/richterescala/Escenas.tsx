import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/richterescala/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  ocho: 2.69, // ocho
  cuatro: 4.87, // cuatro
  final: 5.82, // final
  richter: 10.58, // Richter
  logaritmicas: 11.49, // logarítmicas
  diez: 15.35, // diez
  mil: 18.91, // mil
  momento: 23.42, // momento
  valdivia: 28.55, // Valdivia
  sesenta: 30.62, // sesenta
  cinco: 32.58, // cinco
  yp: 33.31, // ¿Y
  treinta: 35.49, // treinta
  eso: 37.67, // eso
  fin: 39.71, // FIN
};

const FONDO = "#22201A";
const P: Pieza[] = [
  { e: "🌍", x: 540, y: 1060, s: 300 },
  { e: "📈", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.ocho], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Ochoycuatr: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.ocho, T.richter], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "8️⃣", x: 330, y: 1080, s: 170, d: T.ocho, mov: "late" },
        { e: "4️⃣", x: 750, y: 1080, s: 170, d: T.cuatro },
      ]}
      bucle={{ d: T.final, hasta: T.richter, texto: "cuánta energía tiene un grado: al final" }}
    />
  );
};

export const E1Logaritmic: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.richter, T.momento], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.richter, "la de Richter"], [T.logaritmicas, "son logarítmicas"], [T.diez, "diez veces mayor"], [T.mil, "diez mil veces"]]}
      piezas={[
        { e: "📈", x: 330, y: 1000, s: 135, d: T.richter, mov: "flota" },
        { e: "📊", x: 750, y: 1000, s: 135, d: T.logaritmicas, mov: "crece" },
        { e: "10x", x: 330, y: 1290, s: 101, d: T.diez, mov: "crece", txt: true, color: C.yellow },
        { e: "10.000x", x: 750, y: 1290, s: 101, d: T.mil, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.mil, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Elrecord: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.momento, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.momento, "magnitud de momento"], [T.valdivia, "el de Valdivia"], [T.sesenta, "en mil novecientos sesenta"], [T.cinco, "nueve coma cinco"]]}
      piezas={[
        { e: "⚖️", x: 330, y: 1000, s: 135, d: T.momento, mov: "izq" },
        { e: "🇨🇱", x: 750, y: 1000, s: 135, d: T.valdivia, mov: "der" },
        { e: "1960", x: 330, y: 1290, s: 101, d: T.sesenta, mov: "crece", txt: true, color: C.cyan },
        { e: "9,5", x: 750, y: 1290, s: 101, d: T.cinco, mov: "crece", txt: true, color: C.cyan },
      ]}
      fx={[{ k: "destello", d: T.cinco, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.cinco, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Energia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la energía?"], [T.treinta, "treinta y dos veces"]]}
      piezas={[
        { e: "❓", x: 330, y: 1080, s: 170, d: T.yp, mov: "late" },
        { e: "32x", x: 750, y: 1080, s: 127, d: T.treinta, mov: "crece", txt: true, color: C.white },
      ]}
      fx={[{ k: "destello", d: T.treinta, x: 750, y: 1080, color: C.yellow }]}
      tarjeta={{ d: T.treinta+0.8, texto: "🌍 cada grado multiplica" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
