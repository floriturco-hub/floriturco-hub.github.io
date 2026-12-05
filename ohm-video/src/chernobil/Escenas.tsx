import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/chernobil/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  reactor: 4.66, // reactor
  ucrania: 5.60, // Ucrania
  final: 9.24, // final
  exclusion: 13.16, // exclusión
  seiscientos: 14.62, // seiscientos
  naturaleza: 17.53, // naturaleza
  lobos: 20.22, // lobos
  radiacion: 24.55, // radiación
  problema: 26.84, // problema
  pripiat: 28.51, // Prípiat
  bosque: 29.67, // bosque
  yp: 30.40, // ¿Y
  hongos: 31.93, // hongos
  melanina: 35.34, // melanina
  eso: 36.40, // eso
  fin: 39.05, // FIN
};

const FONDO = "#1A2214";
const P: Pieza[] = [
  { e: "☢️", x: 540, y: 1060, s: 300 },
  { e: "🐺", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.reactor], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Laexplosio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.reactor, T.exclusion], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "☢️", x: 330, y: 1080, s: 170, d: T.reactor, mov: "late" },
        { e: "🇺🇦", x: 750, y: 1080, s: 170, d: T.ucrania },
      ]}
      bucle={{ d: T.final, hasta: T.exclusion, texto: "qué crece en el reactor: al final" }}
    />
  );
};

export const E1Zonadeexcl: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.exclusion, T.radiacion], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.exclusion, "una zona de exclusión"], [T.seiscientos, "dos mil seiscientos"], [T.naturaleza, "la naturaleza volvió"], [T.lobos, "lobos, alces y osos"]]}
      piezas={[
        { e: "🚫", x: 330, y: 1000, s: 135, d: T.exclusion, mov: "flota" },
        { e: "2.600 km²", x: 750, y: 1000, s: 101, d: T.seiscientos, mov: "crece", txt: true, color: C.yellow },
        { e: "🌳", x: 330, y: 1290, s: 135, d: T.naturaleza, mov: "cae" },
        { e: "🐺", x: 750, y: 1290, s: 135, d: T.lobos, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.lobos, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Sinhumanos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.radiacion, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.radiacion, "la radiación les daña"], [T.problema, "un problema mayor"], [T.pripiat, "la ciudad de Prípiat"], [T.bosque, "hoy un bosque"]]}
      piezas={[
        { e: "☢️", x: 330, y: 1000, s: 135, d: T.radiacion, mov: "izq" },
        { e: "⚠️", x: 750, y: 1000, s: 135, d: T.problema, mov: "der" },
        { e: "🏚️", x: 330, y: 1290, s: 135, d: T.pripiat, mov: "gira" },
        { e: "🌲", x: 750, y: 1290, s: 135, d: T.bosque, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.bosque, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.bosque, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Hongosnegr: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y las paredes?"], [T.hongos, "hongos negros"], [T.melanina, "gracias a la melanina"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🍄", x: 750, y: 1000, s: 150, d: T.hongos, mov: "flota" },
        { e: "⚫", x: 540, y: 1290, s: 150, d: T.melanina, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.melanina, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.melanina+0.8, texto: "☢️ un refugio salvaje" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
