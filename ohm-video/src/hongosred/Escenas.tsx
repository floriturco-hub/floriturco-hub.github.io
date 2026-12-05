import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/hongosred/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  hilos: 3.85, // hilos
  raices: 5.24, // raíces
  final: 7.20, // final
  micorrizas: 12.00, // micorrizas
  envuelven: 13.02, // envuelven
  fosforo: 15.71, // fósforo
  azucares: 17.96, // azúcares
  experimentos: 19.20, // experimentos
  carbono: 20.44, // carbono
  senales: 21.02, // señales
  internet: 24.66, // internet
  yp: 26.11, // ¿Y
  madre: 27.86, // madre
  evidencia: 30.58, // evidencia
  eso: 32.98, // eso
  fin: 35.42, // FIN
};

const FONDO = "#1E261A";
const P: Pieza[] = [
  { e: "🍄", x: 540, y: 1060, s: 300 },
  { e: "🌳", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.hilos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Unared: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.hilos, T.micorrizas], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🕸️", x: 330, y: 1080, s: 170, d: T.hilos, mov: "late" },
        { e: "🌳", x: 750, y: 1080, s: 170, d: T.raices },
      ]}
      bucle={{ d: T.final, hasta: T.micorrizas, texto: "qué se exageró: al final" }}
    />
  );
};

export const E1Micorrizas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.micorrizas, T.experimentos], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.micorrizas, "hongos llamados micorrizas"], [T.envuelven, "envuelven las raíces"], [T.fosforo, "buscan agua y fósforo"], [T.azucares, "a cambio de azúcares"]]}
      piezas={[
        { e: "🍄", x: 330, y: 1000, s: 135, d: T.micorrizas, mov: "flota" },
        { e: "🌱", x: 750, y: 1000, s: 135, d: T.envuelven, mov: "crece" },
        { e: "P", x: 330, y: 1290, s: 101, d: T.fosforo, mov: "crece", txt: true, color: C.yellow },
        { e: "🍬", x: 750, y: 1290, s: 135, d: T.azucares, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.azucares, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Lainternet: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.experimentos, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.experimentos, "algunos experimentos"], [T.carbono, "vieron pasar carbono"], [T.senales, "y señales químicas"], [T.internet, "la internet del bosque"]]}
      piezas={[
        { e: "🔬", x: 330, y: 1000, s: 135, d: T.experimentos, mov: "izq" },
        { e: "C", x: 750, y: 1000, s: 101, d: T.carbono, mov: "crece", txt: true, color: C.cyan },
        { e: "📡", x: 330, y: 1290, s: 135, d: T.senales, mov: "gira" },
        { e: "🌐", x: 750, y: 1290, s: 135, d: T.internet, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.internet, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.internet, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Pocaeviden: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y lo exagerado?"], [T.madre, "los árboles madre"], [T.evidencia, "tienen poca evidencia"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🌲", x: 750, y: 1000, s: 150, d: T.madre, mov: "flota" },
        { e: "📊", x: 540, y: 1290, s: 150, d: T.evidencia, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.evidencia, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.evidencia+0.8, texto: "🍄 una red real, una historia exagerada" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
