import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/mariquitapuntos/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  gente: 2.18, // gente
  ano: 4.76, // año
  final: 5.89, // final
  mito: 8.65, // mito
  pupa: 13.53, // pupa
  especie: 15.13, // especie
  veintidos: 17.75, // veintidós
  cinco: 21.24, // cinco
  jardineros: 24.80, // jardineros
  pulgones: 27.45, // pulgones
  yp: 28.36, // ¿Y
  advertencia: 31.13, // advertencia
  amargo: 32.29, // amargo
  amarillo: 34.69, // amarillo
  eso: 36.33, // eso
  fin: 38.18, // FIN
};

const FONDO = "#2A1414";
const P: Pieza[] = [
  { e: "🐞", x: 540, y: 1060, s: 300 },
  { e: "⚫", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.gente], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Unmito: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.gente, T.mito], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "👥", x: 330, y: 1080, s: 170, d: T.gente, mov: "late" },
        { e: "🎂", x: 750, y: 1080, s: 170, d: T.ano },
      ]}
      bucle={{ d: T.final, hasta: T.mito, texto: "para qué sirven: al final" }}
    />
  );
};

export const E1Unaespecie: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.mito, T.cinco], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.mito, "es un mito"], [T.pupa, "desde la pupa"], [T.especie, "depende de la especie"], [T.veintidos, "hasta veintidós puntos"]]}
      piezas={[
        { e: "❌", x: 330, y: 1000, s: 135, d: T.mito, mov: "flota" },
        { e: "🐛", x: 750, y: 1000, s: 135, d: T.pupa, mov: "crece" },
        { e: "🐞", x: 330, y: 1290, s: 135, d: T.especie, mov: "cae" },
        { e: "22", x: 750, y: 1290, s: 101, d: T.veintidos, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.veintidos, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Aliadas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cinco, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cinco, "especies"], [T.jardineros, "aliadas de los jardineros"], [T.pulgones, "miles de pulgones"]]}
      piezas={[
        { e: "5.000", x: 330, y: 1000, s: 112, d: T.cinco, mov: "crece", txt: true, color: C.cyan },
        { e: "🌻", x: 750, y: 1000, s: 150, d: T.jardineros, mov: "der" },
        { e: "🐜", x: 540, y: 1290, s: 150, d: T.pulgones, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.pulgones, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.pulgones, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Advertenci: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y para qué sirven?"], [T.advertencia, "es una advertencia"], [T.amargo, "sabe amargo"], [T.amarillo, "un líquido amarillo"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "⚠️", x: 750, y: 1000, s: 135, d: T.advertencia },
        { e: "🤢", x: 330, y: 1290, s: 135, d: T.amargo, mov: "flota" },
        { e: "💛", x: 750, y: 1290, s: 135, d: T.amarillo, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.amarillo, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.amarillo+0.8, texto: "🐞 un traje de advertencia" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
