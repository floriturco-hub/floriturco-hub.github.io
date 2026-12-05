import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/zorronorte/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  ratones: 3.56, // ratones
  cabeza: 6.18, // cabeza
  final: 7.20, // final
  oido: 12.51, // oído
  once: 13.67, // once
  seiscientos: 16.00, // seiscientos
  noreste: 18.76, // noreste
  viento: 20.66, // viento
  magnetico: 23.13, // magnético
  mira: 25.02, // mira
  yp: 26.84, // ¿Y
  setenta: 30.04, // setenta
  nunca: 33.27, // nunca
  eso: 34.18, // eso
  fin: 36.29, // FIN
};

const FONDO = "#1E2430";
const P: Pieza[] = [
  { e: "🦊", x: 540, y: 1060, s: 300 },
  { e: "🧭", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.ratones], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Decabeza: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.ratones, T.oido], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🐭", x: 330, y: 1080, s: 170, d: T.ratones, mov: "late" },
        { e: "🦊", x: 750, y: 1080, s: 170, d: T.cabeza },
      ]}
      bucle={{ d: T.final, hasta: T.oido, texto: "qué tan bien funciona: al final" }}
    />
  );
};

export const E1600saltos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.oido, T.noreste], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.oido, "los localiza por el oído"], [T.once, "en 2011"], [T.seiscientos, "analizaron 600 saltos"]]}
      piezas={[
        { e: "👂", x: 330, y: 1000, s: 150, d: T.oido, mov: "flota" },
        { e: "🗓️", x: 750, y: 1000, s: 150, d: T.once, mov: "crece" },
        { e: "600", x: 540, y: 1290, s: 112, d: T.seiscientos, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.seiscientos, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Siemprealn: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.noreste, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.noreste, "casi todos al noreste"], [T.viento, "sin importar el viento"], [T.magnetico, "sentiría el campo magnético"], [T.mira, "y lo usaría como mira"]]}
      piezas={[
        { e: "🧭", x: 330, y: 1000, s: 135, d: T.noreste, mov: "sube" },
        { e: "🌬️", x: 750, y: 1000, s: 135, d: T.viento, mov: "izq" },
        { e: "🧲", x: 330, y: 1290, s: 135, d: T.magnetico, mov: "der" },
        { e: "🎯", x: 750, y: 1290, s: 135, d: T.mira, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.mira, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.mira, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E370deaciert: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y qué tan bien funciona?"], [T.setenta, "acierta el 70 %"], [T.nunca, "en otras direcciones, casi nunca"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "70 %", x: 750, y: 1000, s: 112, d: T.setenta, mov: "crece", txt: true, color: C.white },
        { e: "❌", x: 540, y: 1290, s: 150, d: T.nunca, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.nunca, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.nunca+0.8, texto: "🦊 una brújula para cazar" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
