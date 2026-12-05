import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/sirenamanati/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  diario: 3.56, // diario
  caribe: 5.60, // Caribe
  final: 6.54, // final
  manaties: 9.82, // manatíes
  quinientos: 12.29, // quinientos
  plantas: 13.67, // plantas
  crias: 17.38, // crías
  humanas: 19.64, // humanas
  sirenios: 22.36, // sirenios
  elefantes: 24.58, // elefantes
  yp: 27.64, // ¿Y
  hermosas: 30.40, // hermosas
  hombre: 33.60, // hombre
  eso: 34.91, // eso
  fin: 37.60, // FIN
};

const FONDO = "#142430";
const P: Pieza[] = [
  { e: "🧜‍♀️", x: 540, y: 1060, s: 300 },
  { e: "🦭", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.diario], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Tressirena: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.diario, T.manaties], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "📖", x: 330, y: 1080, s: 170, d: T.diario, mov: "late" },
        { e: "🏝️", x: 750, y: 1080, s: 170, d: T.caribe },
      ]}
      bucle={{ d: T.final, hasta: T.manaties, texto: "qué opinó Colón de su belleza: al final" }}
    />
  );
};

export const E1Manaties: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.manaties, T.crias], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.manaties, "eran manatíes"], [T.quinientos, "hasta quinientos kilos"], [T.plantas, "comen plantas"]]}
      piezas={[
        { e: "🦭", x: 330, y: 1000, s: 150, d: T.manaties, mov: "flota" },
        { e: "500 kg", x: 750, y: 1000, s: 112, d: T.quinientos, mov: "crece", txt: true, color: C.yellow },
        { e: "🌿", x: 540, y: 1290, s: 150, d: T.plantas, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.plantas, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Delejos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.crias, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.crias, "sostener a sus crías"], [T.humanas, "figuras humanas"], [T.sirenios, "se llaman sirenios"], [T.elefantes, "parientes de los elefantes"]]}
      piezas={[
        { e: "👶", x: 330, y: 1000, s: 135, d: T.crias, mov: "sube" },
        { e: "🧜", x: 750, y: 1000, s: 135, d: T.humanas, mov: "izq" },
        { e: "🧜‍♀️", x: 330, y: 1290, s: 135, d: T.sirenios, mov: "der" },
        { e: "🐘", x: 750, y: 1290, s: 135, d: T.elefantes, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.elefantes, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.elefantes, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Notanhermo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la belleza?"], [T.hermosas, "no eran tan hermosas"], [T.hombre, "forma de hombre en la cara"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "💄", x: 750, y: 1000, s: 150, d: T.hermosas },
        { e: "🧔", x: 540, y: 1290, s: 150, d: T.hombre, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.hombre, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.hombre+0.8, texto: "🧜‍♀️ sirenas con bigote" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
