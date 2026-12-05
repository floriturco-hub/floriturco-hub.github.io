import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pirataparche/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  peliculas: 2.47, // películas
  pelea: 4.87, // pelea
  final: 5.89, // final
  herida: 11.93, // herida
  cubierta: 13.31, // cubierta
  veinte: 17.09, // veinte
  oscuridad: 21.82, // oscuridad
  pilotos: 22.84, // pilotos
  pruebas: 25.67, // pruebas
  mitos: 29.16, // mitos
  yp: 31.34, // ¿Y
  cambiaban: 32.36, // cambiaban
  penumbra: 35.27, // penumbra
  eso: 36.22, // eso
  fin: 38.69, // FIN
};

const FONDO = "#1A1A22";
const P: Pieza[] = [
  { e: "🏴‍☠️", x: 540, y: 1060, s: 300 },
  { e: "👁️", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.peliculas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Unojomenos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.peliculas, T.herida], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🎬", x: 330, y: 1080, s: 170, d: T.peliculas, mov: "late" },
        { e: "⚔️", x: 750, y: 1080, s: 170, d: T.pelea },
      ]}
      bucle={{ d: T.final, hasta: T.herida, texto: "qué pasaba en la bodega: al final" }}
    />
  );
};

export const E1Lateoria: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.herida, T.oscuridad], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.herida, "no tapaba una herida"], [T.cubierta, "de la cubierta"], [T.veinte, "hasta veinte minutos"]]}
      piezas={[
        { e: "🩹", x: 330, y: 1000, s: 150, d: T.herida, mov: "flota" },
        { e: "☀️", x: 750, y: 1000, s: 150, d: T.cubierta, mov: "crece" },
        { e: "20 min", x: 540, y: 1290, s: 112, d: T.veinte, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.veinte, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Unojolisto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.oscuridad, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.oscuridad, "listo para la oscuridad"], [T.pilotos, "pilotos y soldados"], [T.pruebas, "no hay pruebas"], [T.mitos, "Cazadores de mitos"]]}
      piezas={[
        { e: "🌑", x: 330, y: 1000, s: 135, d: T.oscuridad, mov: "sube" },
        { e: "✈️", x: 750, y: 1000, s: 135, d: T.pilotos, mov: "izq" },
        { e: "❓", x: 330, y: 1290, s: 135, d: T.pruebas, mov: "der" },
        { e: "🔬", x: 750, y: 1290, s: 135, d: T.mitos, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.mitos, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.mitos, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Cambiodeoj: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y en la bodega?"], [T.cambiaban, "cambiaban el parche"], [T.penumbra, "veían en la penumbra"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🔄", x: 750, y: 1000, s: 150, d: T.cambiaban },
        { e: "👁️", x: 540, y: 1290, s: 150, d: T.penumbra, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.penumbra, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.penumbra+0.8, texto: "🏴‍☠️ un ojo de reserva" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
