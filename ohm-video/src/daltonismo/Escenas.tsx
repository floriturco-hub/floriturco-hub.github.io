import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/daltonismo/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  doce: 2.69, // doce
  mujer: 6.25, // mujer
  final: 7.34, // final
  genes: 10.84, // genes
  conos: 11.27, // conos
  cromosoma: 13.24, // cromosoma
  repuesto: 18.07, // repuesto
  mujeres: 18.98, // mujeres
  noventa: 23.78, // noventa
  dalton: 25.53, // Dalton
  yp: 29.53, // ¿Y
  ojos: 31.34, // ojos
  adn: 32.51, // ADN
  verde: 34.84, // verde
  eso: 35.56, // eso
  fin: 37.53, // FIN
};

const FONDO = "#1E2A1E";
const P: Pieza[] = [
  { e: "🔴", x: 540, y: 1060, s: 300 },
  { e: "🟢", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.doce], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Rojoyverde: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.doce, T.genes], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "1/12", x: 330, y: 1080, s: 127, d: T.doce, mov: "crece", txt: true, color: C.white },
        { e: "👩", x: 750, y: 1080, s: 170, d: T.mujer },
      ]}
      bucle={{ d: T.final, hasta: T.genes, texto: "qué pidió el científico: al final" }}
    />
  );
};

export const E1Cromosomax: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.genes, T.mujeres], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.genes, "los genes"], [T.conos, "conos del rojo y del verde"], [T.cromosoma, "el cromosoma X"], [T.repuesto, "no hay repuesto"]]}
      piezas={[
        { e: "🧬", x: 330, y: 1000, s: 135, d: T.genes, mov: "flota" },
        { e: "👁️", x: 750, y: 1000, s: 135, d: T.conos, mov: "crece" },
        { e: "X", x: 330, y: 1290, s: 101, d: T.cromosoma, mov: "crece", txt: true, color: C.yellow },
        { e: "🔧", x: 750, y: 1290, s: 135, d: T.repuesto, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.repuesto, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Johndalton: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.mujeres, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.mujeres, "las mujeres tienen dos"], [T.noventa, "en 1794"], [T.dalton, "John Dalton"]]}
      piezas={[
        { e: "👩", x: 330, y: 1000, s: 150, d: T.mujeres, mov: "izq" },
        { e: "📅", x: 750, y: 1000, s: 150, d: T.noventa, mov: "der" },
        { e: "👨‍🔬", x: 540, y: 1290, s: 150, d: T.dalton, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.dalton, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.dalton, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Susojos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y lo que pidió?"], [T.ojos, "examinar sus ojos"], [T.adn, "su ADN"], [T.verde, "sin conos del verde"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "👁️", x: 750, y: 1000, s: 135, d: T.ojos },
        { e: "🧬", x: 330, y: 1290, s: 135, d: T.adn, mov: "flota" },
        { e: "🟢", x: 750, y: 1290, s: 135, d: T.verde, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.verde, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.verde+0.8, texto: "🔴 el ojo de Dalton" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
