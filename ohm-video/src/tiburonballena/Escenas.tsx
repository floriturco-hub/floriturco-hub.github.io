import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/tiburonballena/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  doce: 3.93, // doce
  autobus: 5.24, // autobús
  final: 6.33, // final
  plancton: 10.18, // plancton
  camarones: 10.98, // camarones
  algas: 13.16, // algas
  boca: 14.33, // boca
  rejillas: 18.25, // rejillas
  dientes: 20.00, // dientes
  manchas: 25.09, // manchas
  yp: 29.16, // ¿Y
  lento: 31.49, // lento
  bucea: 33.13, // bucea
  eso: 34.47, // eso
  fin: 36.80, // FIN
};

const FONDO = "#122230";
const P: Pieza[] = [
  { e: "🦈", x: 540, y: 1060, s: 300 },
  { e: "🦐", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.doce], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Unautobus: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.doce, T.plancton], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "12 m", x: 330, y: 1080, s: 127, d: T.doce, mov: "crece", txt: true, color: C.white },
        { e: "🚌", x: 750, y: 1080, s: 170, d: T.autobus },
      ]}
      bucle={{ d: T.final, hasta: T.plancton, texto: "si es peligroso nadar a su lado: al final" }}
    />
  );
};

export const E1Plancton: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.plancton, T.boca], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.plancton, "se alimenta de plancton"], [T.camarones, "camarones diminutos"], [T.algas, "huevos y algas"]]}
      piezas={[
        { e: "🦐", x: 330, y: 1000, s: 150, d: T.plancton, mov: "flota" },
        { e: "🦐", x: 750, y: 1000, s: 150, d: T.camarones, mov: "crece" },
        { e: "🌿", x: 540, y: 1290, s: 150, d: T.algas, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.algas, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Unfiltro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.boca, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.boca, "su boca de un metro"], [T.rejillas, "unas rejillas"], [T.dientes, "sus dientes"], [T.manchas, "un patrón de manchas"]]}
      piezas={[
        { e: "👄", x: 330, y: 1000, s: 135, d: T.boca, mov: "sube" },
        { e: "🕸️", x: 750, y: 1000, s: 135, d: T.rejillas, mov: "izq" },
        { e: "🦷", x: 330, y: 1290, s: 135, d: T.dientes, mov: "der" },
        { e: "⚪", x: 750, y: 1290, s: 135, d: T.manchas, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.manchas, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.manchas, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Ungigantet: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y nadar a su lado?"], [T.lento, "tranquilo y lento"], [T.bucea, "se bucea con ellos"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🐢", x: 750, y: 1000, s: 150, d: T.lento },
        { e: "🤿", x: 540, y: 1290, s: 150, d: T.bucea, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.bucea, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.bucea+0.8, texto: "🦈 un gigante que filtra" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
