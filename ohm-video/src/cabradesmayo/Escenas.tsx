import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cabradesmayo/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  asustas: 2.18, // asustas
  estatuas: 4.95, // estatuas
  final: 5.89, // final
  conscientes: 9.27, // conscientes
  miotonia: 12.87, // miotonía
  musculos: 15.56, // músculos
  relajarse: 18.47, // relajarse
  jovenes: 19.86, // jóvenes
  rigidas: 24.00, // rígidas
  tennessee: 25.24, // Tennessee
  yp: 29.09, // ¿Y
  diez: 31.64, // diez
  comiendo: 33.09, // comiendo
  eso: 34.80, // eso
  fin: 36.66, // FIN
};

const FONDO = "#22201A";
const P: Pieza[] = [
  { e: "🐐", x: 540, y: 1060, s: 300 },
  { e: "😱", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.asustas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Patastiesa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.asustas, T.conscientes], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "😱", x: 330, y: 1080, s: 170, d: T.asustas, mov: "late" },
        { e: "🗿", x: 750, y: 1080, s: 170, d: T.estatuas },
      ]}
      bucle={{ d: T.final, hasta: T.conscientes, texto: "si les duele: al final" }}
    />
  );
};

export const E1Consciente: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.conscientes, T.jovenes], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.conscientes, "siguen conscientes"], [T.miotonia, "miotonía congénita"], [T.musculos, "los músculos se contraen"], [T.relajarse, "tardan en relajarse"]]}
      piezas={[
        { e: "👀", x: 330, y: 1000, s: 135, d: T.conscientes, mov: "flota" },
        { e: "🧬", x: 750, y: 1000, s: 135, d: T.miotonia, mov: "crece" },
        { e: "💪", x: 330, y: 1290, s: 135, d: T.musculos, mov: "cae" },
        { e: "⏳", x: 750, y: 1290, s: 135, d: T.relajarse, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.relajarse, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Aprenden: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.jovenes, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.jovenes, "las jóvenes se caen"], [T.rigidas, "quedarse rígidas"], [T.tennessee, "vienen de Tennessee"]]}
      piezas={[
        { e: "🐐", x: 330, y: 1000, s: 150, d: T.jovenes, mov: "izq" },
        { e: "🧍", x: 750, y: 1000, s: 150, d: T.rigidas, mov: "der" },
        { e: "🇺🇸", x: 540, y: 1290, s: 150, d: T.tennessee, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.tennessee, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.tennessee, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Sindolor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y les duele?"], [T.diez, "unos diez segundos"], [T.comiendo, "siguen comiendo"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "10 s", x: 750, y: 1000, s: 112, d: T.diez, mov: "crece", txt: true, color: C.white },
        { e: "🌿", x: 540, y: 1290, s: 150, d: T.comiendo, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.comiendo, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.comiendo+0.8, texto: "🐐 sustos que congelan" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
