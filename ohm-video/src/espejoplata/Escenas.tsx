import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/espejoplata/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  vidrio: 2.18, // vidrio
  imagen: 4.11, // imagen
  final: 5.60, // final
  detras: 8.47, // detrás
  plata: 12.11, // plata
  millonesimas: 13.82, // millonésimas
  electrones: 16.07, // electrones
  rebotan: 17.02, // rebotan
  oxide: 22.22, // oxide
  aleman: 25.05, // alemán
  yp: 28.69, // ¿Y
  estano: 30.76, // estaño
  vapores: 32.07, // vapores
  eso: 34.40, // eso
  fin: 36.80, // FIN
};

const FONDO = "#1E2228";
const P: Pieza[] = [
  { e: "🪞", x: 540, y: 1060, s: 300 },
  { e: "🥈", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.vidrio], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Unvidrio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.vidrio, T.detras], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🪟", x: 330, y: 1080, s: 170, d: T.vidrio, mov: "late" },
        { e: "🪞", x: 750, y: 1080, s: 170, d: T.imagen },
      ]}
      bucle={{ d: T.final, hasta: T.detras, texto: "qué usaban antes: al final" }}
    />
  );
};

export const E1Unacapadem: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.detras, T.electrones], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.detras, "el secreto está detrás"], [T.plata, "plata o aluminio"], [T.millonesimas, "millonésimas de metro"]]}
      piezas={[
        { e: "🔙", x: 330, y: 1000, s: 150, d: T.detras, mov: "flota" },
        { e: "🥈", x: 750, y: 1000, s: 150, d: T.plata, mov: "crece" },
        { e: "🔬", x: 540, y: 1290, s: 150, d: T.millonesimas, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.millonesimas, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Electrones: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.electrones, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.electrones, "electrones libres"], [T.rebotan, "rebotan la luz"], [T.oxide, "evitan que se oxide"], [T.aleman, "un químico alemán"]]}
      piezas={[
        { e: "⚡", x: 330, y: 1000, s: 135, d: T.electrones, mov: "sube" },
        { e: "🔁", x: 750, y: 1000, s: 135, d: T.rebotan, mov: "izq" },
        { e: "🛡️", x: 330, y: 1290, s: 135, d: T.oxide, mov: "der" },
        { e: "🇩🇪", x: 750, y: 1290, s: 135, d: T.aleman, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.aleman, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.aleman, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Mercurio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y antes?"], [T.estano, "estaño y mercurio"], [T.vapores, "sus vapores intoxicaban"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🔩", x: 750, y: 1000, s: 150, d: T.estano },
        { e: "☠️", x: 540, y: 1290, s: 150, d: T.vapores, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.vapores, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.vapores+0.8, texto: "🪞 vidrio con metal" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
