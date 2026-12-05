import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/trexbrazos/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  doce: 3.20, // doce
  boca: 5.89, // boca
  final: 6.91, // final
  metro: 11.27, // metro
  musculosos: 12.58, // musculosos
  doscientos: 14.47, // doscientos
  sujetar: 17.82, // sujetar
  cabeza: 22.69, // cabeza
  toneladas: 24.80, // toneladas
  yp: 25.89, // ¿Y
  grupo: 29.82, // grupo
  arrancados: 32.18, // arrancados
  eso: 35.34, // eso
  fin: 37.38, // FIN
};

const FONDO = "#2A1E14";
const P: Pieza[] = [
  { e: "🦖", x: 540, y: 1060, s: 300 },
  { e: "💪", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.doce], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Bracitos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.doce, T.metro], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "12 m", x: 330, y: 1080, s: 127, d: T.doce, mov: "crece", txt: true, color: C.white },
        { e: "👄", x: 750, y: 1080, s: 170, d: T.boca },
      ]}
      bucle={{ d: T.final, hasta: T.metro, texto: "la idea más reciente: al final" }}
    />
  );
};

export const E1Fuertesper: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.metro, T.sujetar], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.metro, "medían menos de un metro"], [T.musculosos, "pero eran musculosos"], [T.doscientos, "levantaban 200 kilos"]]}
      piezas={[
        { e: "📏", x: 330, y: 1000, s: 150, d: T.metro, mov: "flota" },
        { e: "💪", x: 750, y: 1000, s: 150, d: T.musculosos, mov: "crece" },
        { e: "200 kg", x: 540, y: 1290, s: 112, d: T.doscientos, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.doscientos, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Paraque: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.sujetar, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.sujetar, "¿para sujetar a la presa?"], [T.cabeza, "su arma era la cabeza"], [T.toneladas, "una mordida de toneladas"]]}
      piezas={[
        { e: "✊", x: 330, y: 1000, s: 150, d: T.sujetar, mov: "sube" },
        { e: "🦖", x: 750, y: 1000, s: 150, d: T.cabeza, mov: "izq" },
        { e: "toneladas", x: 540, y: 1290, s: 112, d: T.toneladas, mov: "crece", txt: true, color: C.cyan },
      ]}
      fx={[{ k: "destello", d: T.toneladas, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.toneladas, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Comerengru: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la idea más reciente?"], [T.grupo, "al comer en grupo"], [T.arrancados, "los brazos largos, arrancados"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🦖", x: 750, y: 1000, s: 150, d: T.grupo, mov: "late" },
        { e: "🦷", x: 540, y: 1290, s: 150, d: T.arrancados },
      ]}
      fx={[{ k: "destello", d: T.arrancados, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.arrancados+0.8, texto: "🦖 brazos cortos, más seguros" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
