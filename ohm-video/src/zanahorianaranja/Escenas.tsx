import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/zanahorianaranja/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Zanahoria: domesticada hace más de mil años en la región de Afganistán (variedades moradas y amarillas); la naranja se seleccionó en Europa y los agricultores neerlandeses la mejoraron en los siglos XVI-XVII. Betacaroteno → vitamina A. Lo de Guillermo de Orange no tiene pruebas.
export const T = {
  primeras: 1.93, // primeras
  moradas: 3.64, // moradas
  final: 5.38, // final
  cultivo: 8.44, // cultivó
  afganistan: 11.46, // Afganistán
  selecciono: 13.64, // seleccionó
  europa: 14.62, // Europa
  agricultores: 17.53, // agricultores
  dulces: 21.09, // dulces
  extendieron: 23.05, // extendieron
  betacaroteno: 25.89, // betacaroteno
  vitamina: 27.86, // vitamina
  yp: 29.04, // ¿Y
  guillermo: 32.07, // Guillermo
  pruebas: 33.85, // pruebas
  eso: 34.69, // eso
  fin: 36.00, // FIN
};

const FONDO = "#2A1A10";
const P: Pieza[] = [
  { e: "🥕", x: 540, y: 1060, s: 320 },
  { e: "💜", x: 820, y: 880, s: 120 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.primeras], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.primeras, T.cultivo], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🥕", x: 540, y: 1060, s: 200, d: T.primeras },
        { e: "🟣", x: 300, y: 1260, s: 120, d: T.moradas, mov: "sube" },
        { e: "🟡", x: 780, y: 1260, s: 120, d: T.moradas+0.5, mov: "sube" },
      ]}
      bucle={{ d: T.final, hasta: T.cultivo, texto: "el mito que se cuenta sobre los holandeses: al final" }}
    />
  );
};

export const Origen: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cultivo, T.selecciono], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cultivo, "se cultivó por primera vez hace más de mil años"], [T.afganistan, "en la zona de Afganistán"]]}
      piezas={[
        { e: "🌍", x: 540, y: 1040, s: 220, d: T.cultivo, mov: "gira" },
        { e: "📍", x: 640, y: 960, s: 110, d: T.afganistan, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.afganistan, x: 640, y: 960, color: C.yellow }]}
    />
  );
};

export const Europa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.selecciono, T.betacaroteno], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.selecciono, "la naranja se seleccionó en Europa"], [T.agricultores, "los agricultores de los Países Bajos la mejoraron"], [T.dulces, "más dulce y fácil de cultivar"], [T.extendieron, "y se extendió por todo el mundo"]]}
      piezas={[
        { e: "🇪🇺", x: 300, y: 1000, s: 120, d: T.selecciono },
        { e: "🌷", x: 540, y: 1000, s: 130, d: T.agricultores },
        { e: "👨‍🌾", x: 780, y: 1000, s: 130, d: T.agricultores+0.5 },
        { e: "🥕", x: 540, y: 1250, s: 180, d: T.dulces, mov: "crece" },
        { e: "🌍", x: 820, y: 1260, s: 110, d: T.extendieron, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.dulces, x: 540, y: 1250, color: C.orange }]}
    />
  );
};

export const Color: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.betacaroteno, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.betacaroteno, "su color viene del betacaroteno"], [T.vitamina, "que el cuerpo convierte en vitamina A"]]}
      piezas={[
        { e: "🟠", x: 340, y: 1060, s: 140, d: T.betacaroteno, mov: "late" },
        { e: "➡️", x: 540, y: 1060, s: 100, d: T.vitamina },
        { e: "👁️", x: 740, y: 1060, s: 140, d: T.vitamina+0.3 },
      ]}
      fx={[{ k: "onda", d: T.vitamina, x: 740, y: 1060, color: C.cyan }]}
    />
  );
};

export const Mito: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      golpe={T.pruebas}
      titulos={[[T.yp, "¿y el mito?"], [T.guillermo, "que las hicieron naranjas por Guillermo de Orange"], [T.pruebas, "no hay pruebas"]]}
      piezas={[
        { e: "👑", x: 540, y: 1020, s: 200, d: T.guillermo, mov: "late" },
        { e: "❌", x: 540, y: 1020, s: 260, d: T.pruebas },
      ]}
      fx={[{ k: "onda", d: T.pruebas, x: 540, y: 1020, color: C.red }]}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
