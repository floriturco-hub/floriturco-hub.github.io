import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/jupiterescudo/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  gigante: 2.91, // gigante
  salva: 5.64, // salva
  final: 6.51, // final
  doble: 9.89, // doble
  gravedad: 12.87, // gravedad
  traga: 16.44, // traga
  expulsa: 17.71, // expulsa
  simulaciones: 19.64, // simulaciones
  interior: 22.47, // interior
  tirachinas: 26.33, // tirachinas
  yp: 27.42, // ¿Y
  shoemaker: 28.87, // Shoemaker
  veinte: 30.98, // veinte
  manchas: 33.64, // manchas
  eso: 35.78, // eso
  fin: 38.26, // FIN
};

const FONDO = "#2A2018";
const P: Pieza[] = [
  { e: "🪐", x: 540, y: 1060, s: 300 },
  { e: "☄️", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.gigante], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Unescudo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.gigante, T.doble], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🪐", x: 330, y: 1080, s: 170, d: T.gigante, mov: "late" },
        { e: "🛡️", x: 750, y: 1080, s: 170, d: T.salva },
      ]}
      bucle={{ d: T.final, hasta: T.doble, texto: "el choque de 1994: al final" }}
    />
  );
};

export const E1Desviacome: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.doble, T.simulaciones], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.doble, "más del doble de masa"], [T.gravedad, "su gravedad desvía cometas"], [T.traga, "algunos los traga"], [T.expulsa, "y otros los expulsa"]]}
      piezas={[
        { e: "×2", x: 330, y: 1000, s: 101, d: T.doble, mov: "crece", txt: true, color: C.yellow },
        { e: "🧲", x: 750, y: 1000, s: 135, d: T.gravedad, mov: "crece" },
        { e: "😮", x: 330, y: 1290, s: 135, d: T.traga, mov: "cae" },
        { e: "🚀", x: 750, y: 1290, s: 135, d: T.expulsa, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.expulsa, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Tambienlan: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.simulaciones, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.simulaciones, "las simulaciones muestran"], [T.interior, "empuja asteroides hacia dentro"], [T.tirachinas, "escudo y tirachinas"]]}
      piezas={[
        { e: "💻", x: 330, y: 1000, s: 150, d: T.simulaciones, mov: "izq" },
        { e: "⬇️", x: 750, y: 1000, s: 150, d: T.interior, mov: "der" },
        { e: "🎯", x: 540, y: 1290, s: 150, d: T.tirachinas, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.tirachinas, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.tirachinas, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Shoemakerl: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el choque?"], [T.shoemaker, "el cometa Shoemaker-Levy 9"], [T.veinte, "se partió en 20 trozos"], [T.manchas, "manchas más grandes que la Tierra"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "☄️", x: 750, y: 1000, s: 135, d: T.shoemaker },
        { e: "20+", x: 330, y: 1290, s: 101, d: T.veinte, mov: "crece", txt: true, color: C.white },
        { e: "⚫", x: 750, y: 1290, s: 135, d: T.manchas, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.manchas, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.manchas+0.8, texto: "🪐 protege… a medias" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
