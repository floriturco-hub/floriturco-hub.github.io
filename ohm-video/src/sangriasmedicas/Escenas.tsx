import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/sangriasmedicas/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  dos: 2.98, // dos
  sangria: 3.93, // sangría
  final: 7.27, // final
  humores: 12.65, // humores
  bilis: 14.84, // bilis
  equilibrio: 20.73, // equilibrio
  vena: 22.36, // vena
  sanguijuelas: 23.13, // sanguijuelas
  diecinueve: 26.18, // diecinueve
  hierro: 30.80, // hierro
  yp: 31.56, // ¿Y
  washington: 33.16, // Washington
  litros: 34.91, // litros
  eso: 37.38, // eso
  fin: 39.20, // FIN
};

const FONDO = "#2A1418";
const P: Pieza[] = [
  { e: "🩸", x: 540, y: 1060, s: 300 },
  { e: "🪱", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.dos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Lasangria: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.dos, T.humores], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "2.000 años", x: 330, y: 1080, s: 127, d: T.dos, mov: "crece", txt: true, color: C.white },
        { e: "🩸", x: 750, y: 1080, s: 170, d: T.sangria },
      ]}
      bucle={{ d: T.final, hasta: T.humores, texto: "qué pasó con un presidente: al final" }}
    />
  );
};

export const E1Cuatrohumo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.humores, T.vena], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.humores, "cuatro humores"], [T.bilis, "bilis amarilla y negra"], [T.equilibrio, "devolvía el equilibrio"]]}
      piezas={[
        { e: "🧪", x: 330, y: 1000, s: 150, d: T.humores, mov: "flota" },
        { e: "🟡", x: 750, y: 1000, s: 150, d: T.bilis, mov: "crece" },
        { e: "⚖️", x: 540, y: 1290, s: 150, d: T.equilibrio, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.equilibrio, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Sanguijuel: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.vena, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.vena, "cortaban una vena"], [T.sanguijuelas, "usaban sanguijuelas"], [T.diecinueve, "el siglo diecinueve"], [T.hierro, "exceso de hierro"]]}
      piezas={[
        { e: "🔪", x: 330, y: 1000, s: 135, d: T.vena, mov: "sube" },
        { e: "🪱", x: 750, y: 1000, s: 135, d: T.sanguijuelas, mov: "izq" },
        { e: "siglo XIX", x: 330, y: 1290, s: 101, d: T.diecinueve, mov: "crece", txt: true, color: C.cyan },
        { e: "🧲", x: 750, y: 1290, s: 135, d: T.hierro, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.hierro, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.hierro, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Washington: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el presidente?"], [T.washington, "George Washington"], [T.litros, "dos litros y medio"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🇺🇸", x: 750, y: 1000, s: 150, d: T.washington },
        { e: "2,5 L", x: 540, y: 1290, s: 112, d: T.litros, mov: "crece", txt: true, color: C.white },
      ]}
      fx={[{ k: "destello", d: T.litros, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.litros+0.8, texto: "🩸 una cura que dañaba" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
