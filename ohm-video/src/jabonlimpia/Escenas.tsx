import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/jabonlimpia/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Jabón: moléculas anfipáticas (cabeza hidrófila, cola lipófila); las colas se clavan en la grasa y forman micelas que el agua arrastra. Rompe la envoltura lipídica de virus como los de la gripe o el SARS-CoV-2.
export const T = {
  agua: 1.85, // agua
  enseguida: 5.46, // enseguida
  final: 6.47, // final
  molecula: 9.67, // molécula
  cabeza: 12.18, // cabeza
  cola: 13.89, // cola
  pega: 15.35, // pega
  frotarte: 16.62, // frotarte
  clavan: 18.04, // clavan
  cabezas: 20.07, // cabezas
  bolitas: 22.69, // bolitas
  micelas: 23.78, // micelas
  arrastra: 27.20, // arrastra
  yp: 30.25, // ¿Y
  gripe: 32.44, // gripe
  envoltura: 34.33, // envoltura
  rompe: 36.22, // rompe
  eso: 38.44, // eso
  fin: 39.71, // FIN
};

const FONDO = "#14283A";
const P: Pieza[] = [
  { e: "🧼", x: 540, y: 1060, s: 300 },
  { e: "🫧", x: 820, y: 880, s: 140 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.agua], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.agua, T.molecula], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "💧", x: 300, y: 1000, s: 140, d: T.agua },
        { e: "🤲", x: 540, y: 1060, s: 200, d: T.agua+0.5 },
        { e: "🟡", x: 540, y: 1060, s: 80, d: T.agua+0.8, h: T.enseguida },
        { e: "🧼", x: 780, y: 1000, s: 150, d: T.enseguida, mov: "izq" },
      ]}
      fx={[{ k: "particulas", d: T.enseguida, x: 540, y: 1060, color: C.cyan }]}
      bucle={{ d: T.final, hasta: T.molecula, texto: "cómo el jabón destruye algunos virus: al final" }}
    />
  );
};

export const Molecula: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.molecula, T.frotarte], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.molecula, "una molécula con dos extremos"], [T.cabeza, "una cabeza que ama el agua"], [T.cola, "una cola que odia el agua"], [T.pega, "pero se pega a la grasa"]]}
      piezas={[
        { e: "💙", x: 340, y: 1060, s: 150, d: T.cabeza, mov: "late" },
        { e: "〰️", x: 560, y: 1060, s: 150, d: T.cola },
        { e: "🟡", x: 780, y: 1060, s: 120, d: T.pega, mov: "izq" },
      ]}
      fx={[{ k: "destello", d: T.cabeza, x: 340, y: 1060, color: C.cyan }, { k: "destello", d: T.pega, x: 780, y: 1060, color: C.yellow }]}
    />
  );
};

export const Frotar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.frotarte, T.bolitas], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.frotarte, "al frotarte"], [T.clavan, "las colas se clavan en la grasa"], [T.cabezas, "y las cabezas miran al agua"]]}
      piezas={[
        { e: "🙌", x: 540, y: 960, s: 160, d: T.frotarte, mov: "late" },
        { e: "🟡", x: 540, y: 1220, s: 160, d: T.clavan },
        { e: "📍", x: 400, y: 1180, s: 80, d: T.clavan+0.2, mov: "izq" },
        { e: "📍", x: 680, y: 1180, s: 80, d: T.clavan+0.4, mov: "der" },
        { e: "📍", x: 540, y: 1100, s: 80, d: T.clavan+0.6, mov: "cae" },
      ]}
      fx={[{ k: "onda", d: T.cabezas, x: 540, y: 1220, color: C.orange }]}
    />
  );
};

export const Micelas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.bolitas, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.bolitas, "forman bolitas: micelas"], [T.micelas+0.8, "que encierran la grasa"], [T.arrastra, "y el agua se las lleva"]]}
      piezas={[
        { e: "🫧", x: 540, y: 1040, s: 240, d: T.bolitas, mov: "crece" },
        { e: "🟡", x: 540, y: 1040, s: 80, d: T.micelas+0.8 },
        { e: "🚿", x: 820, y: 900, s: 120, d: T.arrastra, mov: "cae" },
      ]}
      fx={[{ k: "particulas", d: T.arrastra, x: 540, y: 1040, color: C.cyan }]}
    />
  );
};

export const Virus: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      golpe={T.rompe}
      titulos={[[T.yp, "¿y los virus?"], [T.gripe, "los de la gripe o el coronavirus"], [T.envoltura, "tienen una envoltura de grasa"], [T.rompe, "el jabón la rompe y el virus se desarma"]]}
      piezas={[
        { e: "🦠", x: 540, y: 1040, s: 240, d: T.gripe, h: T.rompe, mov: "gira" },
        { e: "💥", x: 540, y: 1040, s: 260, d: T.rompe },
        { e: "🧼", x: 820, y: 900, s: 120, d: T.envoltura, mov: "izq" },
      ]}
      fx={[{ k: "destello", d: T.rompe, x: 540, y: 1040, color: C.red, r: 240 }, { k: "particulas", d: T.rompe, x: 540, y: 1040, color: C.red }]}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
