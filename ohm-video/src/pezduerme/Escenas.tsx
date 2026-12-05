import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pezduerme/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  cerrar: 3.56, // cerrar
  duermen: 5.02, // duermen
  final: 6.11, // final
  actividad: 11.20, // actividad
  fondo: 14.69, // fondo
  reaccionar: 16.07, // reaccionar
  noche: 17.75, // noche
  corales: 19.78, // corales
  cebra: 22.25, // cebra
  yp: 25.16, // ¿Y
  loro: 26.62, // loro
  capullo: 28.25, // capullo
  parasito: 32.07, // parásito
  eso: 34.04, // eso
  fin: 36.00, // FIN
};

const FONDO = "#162430";
const P: Pieza[] = [
  { e: "🐟", x: 540, y: 1060, s: 300 },
  { e: "💤", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.cerrar], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Sinparpado: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cerrar, T.actividad], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "👁️", x: 330, y: 1080, s: 170, d: T.cerrar, mov: "late" },
        { e: "💤", x: 750, y: 1080, s: 170, d: T.duermen },
      ]}
      bucle={{ d: T.final, hasta: T.actividad, texto: "la burbuja de baba: al final" }}
    />
  );
};

export const E1Casiquieto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.actividad, T.noche], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.actividad, "baja su actividad"], [T.fondo, "quieto o en el fondo"], [T.reaccionar, "y tarda en reaccionar"]]}
      piezas={[
        { e: "📉", x: 330, y: 1000, s: 150, d: T.actividad, mov: "flota" },
        { e: "🪨", x: 750, y: 1000, s: 150, d: T.fondo, mov: "crece" },
        { e: "🐢", x: 540, y: 1290, s: 150, d: T.reaccionar, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.reaccionar, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Comonosotr: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.noche, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.noche, "muchos duermen de noche"], [T.corales, "entre rocas o corales"], [T.cebra, "el pez cebra tiene fases de sueño"]]}
      piezas={[
        { e: "🌙", x: 330, y: 1000, s: 150, d: T.noche, mov: "sube" },
        { e: "🪸", x: 750, y: 1000, s: 150, d: T.corales, mov: "izq" },
        { e: "🐟", x: 540, y: 1290, s: 150, d: T.cebra, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.cebra, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.cebra, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elpezloro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la burbuja?"], [T.loro, "el pez loro"], [T.capullo, "hace un capullo de moco"], [T.parasito, "contra los parásitos"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🦜", x: 750, y: 1000, s: 135, d: T.loro, mov: "late" },
        { e: "🫧", x: 330, y: 1290, s: 135, d: T.capullo },
        { e: "🦠", x: 750, y: 1290, s: 135, d: T.parasito, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.parasito, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.parasito+0.8, texto: "🐟 duermen con los ojos abiertos" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
