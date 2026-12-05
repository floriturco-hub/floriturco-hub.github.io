import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/puertagiratoria/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  elegante: 2.76, // elegante
  trabajo: 3.96, // trabajo
  final: 5.67, // final
  rascacielos: 8.87, // rascacielos
  chimenea: 11.42, // chimenea
  frio: 12.95, // frío
  rafaga: 16.36, // ráfaga
  abierta: 18.79, // abierta
  hoja: 20.58, // hoja
  esclusa: 22.84, // esclusa
  ruido: 25.20, // ruido
  yp: 25.94, // ¿Y
  mit: 27.64, // MIT
  catorce: 30.73, // catorce
  eso: 33.71, // eso
  fin: 35.34, // FIN
};

const FONDO = "#2A2416";
const P: Pieza[] = [
  { e: "🚪", x: 540, y: 1060, s: 300 },
  { e: "🔄", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.elegante], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Soloelegan: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.elegante, T.rascacielos], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🎩", x: 330, y: 1080, s: 170, d: T.elegante, mov: "late" },
        { e: "🛠️", x: 750, y: 1080, s: 170, d: T.trabajo },
      ]}
      bucle={{ d: T.final, hasta: T.rascacielos, texto: "cuánta energía ahorra: al final" }}
    />
  );
};

export const E1Efectochim: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.rascacielos, T.abierta], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.rascacielos, "en un rascacielos"], [T.chimenea, "el aire sube como chimenea"], [T.frio, "y succiona aire frío"], [T.rafaga, "una puerta normal: ráfaga"]]}
      piezas={[
        { e: "🏢", x: 330, y: 1000, s: 135, d: T.rascacielos, mov: "flota" },
        { e: "🔥", x: 750, y: 1000, s: 135, d: T.chimenea, mov: "crece" },
        { e: "🥶", x: 330, y: 1290, s: 135, d: T.frio, mov: "cae" },
        { e: "🌬️", x: 750, y: 1290, s: 135, d: T.rafaga, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.rafaga, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Esclusadea: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.abierta, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.abierta, "nunca está abierta del todo"], [T.hoja, "siempre una hoja separa"], [T.esclusa, "como una esclusa de aire"], [T.ruido, "y deja fuera el ruido"]]}
      piezas={[
        { e: "🚫", x: 330, y: 1000, s: 135, d: T.abierta, mov: "izq" },
        { e: "🚪", x: 750, y: 1000, s: 135, d: T.hoja, mov: "der" },
        { e: "🔄", x: 330, y: 1290, s: 135, d: T.esclusa, mov: "gira" },
        { e: "🔇", x: 750, y: 1290, s: 135, d: T.ruido, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.ruido, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.ruido, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elestudiod: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y cuánta energía?"], [T.mit, "en el MIT"], [T.catorce, "unas 14 toneladas de CO₂"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🎓", x: 750, y: 1000, s: 150, d: T.mit, mov: "flota" },
        { e: "14 t", x: 540, y: 1290, s: 112, d: T.catorce, mov: "crece", txt: true, color: C.white },
      ]}
      fx={[{ k: "destello", d: T.catorce, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.catorce+0.8, texto: "🚪 una esclusa para el aire" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
