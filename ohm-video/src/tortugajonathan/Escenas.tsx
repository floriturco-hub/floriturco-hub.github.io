import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/tortugajonathan/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  atlantico: 3.96, // Atlántico
  bombilla: 6.40, // bombilla
  final: 7.56, // final
  jonathan: 10.76, // Jonathan
  seychelles: 12.73, // Seychelles
  elena: 14.51, // Elena
  noventa: 21.45, // noventa
  metabolismo: 24.14, // metabolismo
  adn: 26.95, // ADN
  ciego: 29.02, // ciego
  mano: 30.98, // mano
  yp: 31.64, // ¿Y
  tarta: 33.74, // tarta
  verduras: 34.18, // verduras
  eso: 35.67, // eso
  fin: 38.62, // FIN
};

const FONDO = "#1E2A1A";
const P: Pieza[] = [
  { e: "🐢", x: 540, y: 1060, s: 300 },
  { e: "🎂", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.atlantico], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Unaislaper: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.atlantico, T.jonathan], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🌊", x: 330, y: 1080, s: 170, d: T.atlantico, mov: "late" },
        { e: "💡", x: 750, y: 1080, s: 170, d: T.bombilla },
      ]}
      bucle={{ d: T.final, hasta: T.jonathan, texto: "cómo celebran su cumpleaños: al final" }}
    />
  );
};

export const E1Jonathan: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.jonathan, T.metabolismo], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.jonathan, "se llama Jonathan"], [T.seychelles, "de las Seychelles"], [T.elena, "la isla de Santa Elena"], [T.noventa, "más de ciento noventa"]]}
      piezas={[
        { e: "🐢", x: 330, y: 1000, s: 135, d: T.jonathan, mov: "flota" },
        { e: "🏝️", x: 750, y: 1000, s: 135, d: T.seychelles, mov: "crece" },
        { e: "🏝️", x: 330, y: 1290, s: 135, d: T.elena, mov: "cae" },
        { e: "190 años", x: 750, y: 1290, s: 101, d: T.noventa, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.noventa, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Vidalenta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.metabolismo, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.metabolismo, "un metabolismo lento"], [T.adn, "reparan su ADN"], [T.ciego, "casi ciego"], [T.mano, "lo alimentan a mano"]]}
      piezas={[
        { e: "🐌", x: 330, y: 1000, s: 135, d: T.metabolismo, mov: "izq" },
        { e: "🧬", x: 750, y: 1000, s: 135, d: T.adn, mov: "der" },
        { e: "🙈", x: 330, y: 1290, s: 135, d: T.ciego, mov: "gira" },
        { e: "✋", x: 750, y: 1290, s: 135, d: T.mano, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.mano, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.mano, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Sutarta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y su cumpleaños?"], [T.tarta, "una tarta"], [T.verduras, "de verduras y frutas"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🎂", x: 750, y: 1000, s: 150, d: T.tarta, mov: "flota" },
        { e: "🥬", x: 540, y: 1290, s: 150, d: T.verduras, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.verduras, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.verduras+0.8, texto: "🐢 casi dos siglos" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
