import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/calambreplatano/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  medianoche: 2.69, // medianoche
  piedra: 4.73, // piedra
  final: 5.82, // final
  contrae: 10.40, // contrae
  potasio: 14.11, // potasio
  estudios: 16.22, // estudios
  nervios: 19.78, // nervios
  cansado: 23.16, // cansado
  punta: 26.47, // punta
  yp: 27.20, // ¿Y
  evidencia: 28.84, // evidencia
  estirar: 31.34, // estirar
  eso: 34.04, // eso
  fin: 36.51, // FIN
};

const FONDO = "#2A2A1A";
const P: Pieza[] = [
  { e: "🦵", x: 540, y: 1060, s: 300 },
  { e: "🍌", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.medianoche], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Amedianoch: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.medianoche, T.contrae], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🌙", x: 330, y: 1080, s: 170, d: T.medianoche, mov: "late" },
        { e: "🪨", x: 750, y: 1080, s: 170, d: T.piedra },
      ]}
      bucle={{ d: T.final, hasta: T.contrae, texto: "qué dice la ciencia: al final" }}
    />
  );
};

export const E1Faltapotas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.contrae, T.nervios], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.contrae, "el músculo se contrae solo"], [T.potasio, "se culpó al potasio"], [T.estudios, "los estudios no lo confirman"]]}
      piezas={[
        { e: "💪", x: 330, y: 1000, s: 150, d: T.contrae, mov: "flota" },
        { e: "K", x: 750, y: 1000, s: 112, d: T.potasio, mov: "crece", txt: true, color: C.yellow },
        { e: "📊", x: 540, y: 1290, s: 150, d: T.estudios, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.estudios, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Nerviosloc: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.nervios, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.nervios, "los nervios se descontrolan"], [T.cansado, "si el músculo está cansado"], [T.punta, "o duermes con el pie en punta"]]}
      piezas={[
        { e: "⚡", x: 330, y: 1000, s: 150, d: T.nervios, mov: "sube" },
        { e: "😮‍💨", x: 750, y: 1000, s: 150, d: T.cansado, mov: "izq" },
        { e: "🦶", x: 540, y: 1290, s: 150, d: T.punta, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.punta, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.punta, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Estirar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el plátano?"], [T.evidencia, "no hay buena evidencia"], [T.estirar, "estirar sí ayuda"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🍌", x: 750, y: 1000, s: 150, d: T.evidencia, mov: "late" },
        { e: "🧘", x: 540, y: 1290, s: 150, d: T.estirar },
      ]}
      fx={[{ k: "destello", d: T.estirar, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.estirar+0.8, texto: "🦶 punta del pie hacia ti" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
