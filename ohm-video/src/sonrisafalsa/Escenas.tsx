import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/sonrisafalsa/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  foto: 3.78, // foto
  fingir: 6.40, // fingir
  final: 7.49, // final
  duchenne: 11.71, // Duchenne
  electricidad: 12.95, // electricidad
  dos: 16.95, // dos
  comisuras: 18.62, // comisuras
  ojo: 20.58, // ojo
  obedece: 24.36, // obedece
  real: 26.91, // real
  yp: 27.64, // ¿Y
  entrecierra: 30.91, // entrecierra
  gallo: 33.45, // gallo
  eso: 34.26, // eso
  fin: 36.36, // FIN
};

const FONDO = "#2A221A";
const P: Pieza[] = [
  { e: "😊", x: 540, y: 1060, s: 300 },
  { e: "🎭", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.foto], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Aproposito: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.foto, T.duchenne], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "📸", x: 330, y: 1080, s: 170, d: T.foto, mov: "late" },
        { e: "🎭", x: 750, y: 1080, s: 170, d: T.fingir },
      ]}
      bucle={{ d: T.final, hasta: T.duchenne, texto: "dónde mirar: al final" }}
    />
  );
};

export const E1Duchenne: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.duchenne, T.comisuras], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.duchenne, "el médico Duchenne"], [T.electricidad, "estimuló la cara con electricidad"], [T.dos, "una sonrisa real usa dos músculos"]]}
      piezas={[
        { e: "👨‍⚕️", x: 330, y: 1000, s: 150, d: T.duchenne, mov: "flota" },
        { e: "⚡", x: 750, y: 1000, s: 150, d: T.electricidad, mov: "crece" },
        { e: "2", x: 540, y: 1290, s: 112, d: T.dos, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.dos, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Unonoobede: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.comisuras, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.comisuras, "uno sube las comisuras"], [T.ojo, "el otro rodea el ojo"], [T.obedece, "ese casi no obedece"], [T.real, "solo se activa si es real"]]}
      piezas={[
        { e: "👄", x: 330, y: 1000, s: 135, d: T.comisuras, mov: "sube" },
        { e: "👁️", x: 750, y: 1000, s: 135, d: T.ojo, mov: "izq" },
        { e: "🚫", x: 330, y: 1290, s: 135, d: T.obedece, mov: "der" },
        { e: "😊", x: 750, y: 1290, s: 135, d: T.real, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.real, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.real, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Miralosojo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y dónde mirar?"], [T.entrecierra, "la sonrisa real entrecierra los ojos"], [T.gallo, "y salen las patas de gallo"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "😊", x: 750, y: 1000, s: 150, d: T.entrecierra },
        { e: "🐓", x: 540, y: 1290, s: 150, d: T.gallo, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.gallo, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.gallo+0.8, texto: "👁️ la boca miente, los ojos no" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
