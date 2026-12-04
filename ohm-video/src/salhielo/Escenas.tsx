import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/salhielo/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Descenso crioscópico: los iones de la sal dificultan que el agua forme la red del hielo y bajan su punto de congelación (salmuera hasta ~-21 °C). El hielo con sal se usa para hacer helado casero porque la mezcla enfría bajo cero.
export const T = {
  paises: 2.25, // países
  nieve: 2.76, // nieve
  calles: 4.14, // calles
  derretir: 4.73, // derretir
  final: 6.11, // final
  truco: 8.07, // truco
  helado: 8.87, // helado
  pura: 10.04, // pura
  congela: 10.58, // congela
  cero: 11.20, // cero
  anade: 12.80, // añade
  particulas: 13.82, // partículas
  meten: 14.91, // meten
  moleculas: 15.64, // moléculas
  ordenarse: 17.45, // ordenarse
  necesita: 20.55, // necesita
  congelarse: 21.89, // congelarse
  liquida: 23.34, // líquida
  varios: 23.93, // varios
  disuelve: 25.96, // disuelve
  salmuera: 28.14, // salmuera
  vuelve: 29.27, // vuelve
  yp: 30.47, // ¿Y
  hielo: 31.42, // Hielo
  enfria: 32.36, // enfría
  debajo: 32.95, // debajo
  crema: 34.47, // crema
  eso: 35.20, // eso
  fin: 36.73, // FIN
};

const FONDO = "#16222E";
const P: Pieza[] = [
  { e: "🧂", x: 380, y: 1060, s: 260 },
  { e: "🧊", x: 720, y: 1060, s: 240 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.paises], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.paises, T.pura], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "❄️", x: 340, y: 900, s: 120, d: T.nieve, mov: "gira" },
        { e: "🛣️", x: 540, y: 1100, s: 200, d: T.calles },
        { e: "🧂", x: 760, y: 900, s: 130, d: T.calles+0.3, mov: "cae" },
        { e: "💧", x: 540, y: 1320, s: 110, d: T.derretir, mov: "late" },
      ]}
      bucle={{ d: T.final, hasta: T.pura, texto: "cómo se usa este truco para hacer helado: al final" }}
    />
  );
};

export const Cero: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.pura, T.particulas], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.pura, "el agua pura"], [T.congela, "se congela a cero grados"], [T.anade, "pero si le añades sal..."]]}
      piezas={[
        { e: "💧", x: 360, y: 1080, s: 150, d: T.pura },
        { e: "0 °C", x: 720, y: 1080, s: 120, d: T.cero, mov: "crece", txt: true, color: C.yellow },
        { e: "🧂", x: 540, y: 1300, s: 130, d: T.anade, mov: "cae" },
      ]}
    />
  );
};

export const Desorden: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.particulas, T.necesita], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.particulas, "sus partículas se meten"], [T.moleculas, "entre las moléculas de agua"], [T.ordenarse, "y les cuesta ordenarse en hielo"]]}
      piezas={[
        { e: "🔵", x: 360, y: 1060, s: 90, d: T.moleculas, mov: "flota" },
        { e: "🔵", x: 540, y: 1000, s: 90, d: T.moleculas+0.2, mov: "flota" },
        { e: "🔵", x: 720, y: 1060, s: 90, d: T.moleculas+0.4, mov: "flota" },
        { e: "⚪", x: 540, y: 1160, s: 80, d: T.particulas, mov: "late" },
        { e: "🧩", x: 540, y: 1340, s: 130, d: T.ordenarse, mov: "gira" },
      ]}
      fx={[{ k: "particulas", d: T.meten, x: 540, y: 1100, color: C.white }]}
    />
  );
};

export const BajoCero: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.necesita, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.necesita, "necesita más frío para congelarse"], [T.liquida, "sigue líquida"], [T.varios, "varios grados bajo cero"], [T.disuelve, "disuelve el hielo poco a poco"], [T.salmuera, "forma salmuera"], [T.vuelve, "y no se vuelve a congelar"]]}
      piezas={[
        { e: "🌡️", x: 340, y: 1060, s: 170, d: T.necesita, mov: "cae" },
        { e: "-10 °C", x: 740, y: 1000, s: 100, d: T.varios, mov: "crece", txt: true, color: C.cyan },
        { e: "🧊", x: 740, y: 1220, s: 140, d: T.disuelve },
        { e: "💧", x: 740, y: 1220, s: 140, d: T.salmuera, mov: "late" },
      ]}
      fx={[{ k: "onda", d: T.salmuera, x: 740, y: 1220, color: C.cyan }]}
    />
  );
};

export const Helado: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el helado?"], [T.hielo, "hielo con sal"], [T.enfria, "enfría por debajo de cero"], [T.crema, "y congela la crema"]]}
      piezas={[
        { e: "🧊", x: 340, y: 1000, s: 140, d: T.hielo },
        { e: "🧂", x: 340, y: 1200, s: 110, d: T.hielo+0.3 },
        { e: "🍦", x: 740, y: 1100, s: 200, d: T.crema, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.crema, x: 740, y: 1100, color: C.white }]}
      tarjeta={{ d: T.crema+0.6, texto: "🍦 así se hacía el helado antes" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
