import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/papaperu/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  fritas: 4.14, // fritas
  pure: 4.87, // puré
  final: 5.82, // final
  andes: 10.76, // Andes
  titicaca: 12.00, // Titicaca
  ocho: 14.26, // ocho
  chuno: 18.25, // chuño
  europa: 21.42, // Europa
  venenosa: 25.31, // venenosa
  hojas: 26.44, // hojas
  yp: 27.86, // ¿Y
  federico: 30.40, // Federico
  vigilados: 32.29, // vigilados
  robaba: 36.36, // robaba
  eso: 37.16, // eso
  fin: 39.05, // FIN
};

const FONDO = "#2A2214";
const P: Pieza[] = [
  { e: "🥔", x: 540, y: 1060, s: 300 },
  { e: "🏔️", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.fritas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Mediomundo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.fritas, T.andes], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🍟", x: 330, y: 1080, s: 170, d: T.fritas, mov: "late" },
        { e: "🥔", x: 750, y: 1080, s: 170, d: T.pure },
      ]}
      bucle={{ d: T.final, hasta: T.andes, texto: "el truco de un rey: al final" }}
    />
  );
};

export const E1Losandes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.andes, T.europa], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.andes, "en los Andes"], [T.titicaca, "el lago Titicaca"], [T.chuno, "hacer chuño"]]}
      piezas={[
        { e: "🏔️", x: 330, y: 1000, s: 135, d: T.andes, mov: "flota" },
        { e: "🌊", x: 750, y: 1000, s: 135, d: T.titicaca, mov: "crece" },
        { e: "8.000 años", x: 330, y: 1290, s: 101, d: T.ocho, mov: "crece", txt: true, color: C.yellow },
        { e: "🥔", x: 750, y: 1290, s: 135, d: T.chuno, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.chuno, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Desconfian: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.europa, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.europa, "a Europa"], [T.venenosa, "decían que era venenosa"], [T.hojas, "sus hojas sí lo son"]]}
      piezas={[
        { e: "🇪🇺", x: 330, y: 1000, s: 150, d: T.europa, mov: "izq" },
        { e: "☠️", x: 750, y: 1000, s: 150, d: T.venenosa, mov: "der" },
        { e: "🌿", x: 540, y: 1290, s: 150, d: T.hojas, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.hojas, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.hojas, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Vigilada: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el truco?"], [T.federico, "el rey Federico"], [T.vigilados, "jardines vigilados"], [T.robaba, "la gente la robaba"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "👑", x: 750, y: 1000, s: 135, d: T.federico },
        { e: "💂", x: 330, y: 1290, s: 135, d: T.vigilados, mov: "flota" },
        { e: "🦹", x: 750, y: 1290, s: 135, d: T.robaba, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.robaba, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.robaba+0.8, texto: "🥔 un tesoro de los Andes" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
