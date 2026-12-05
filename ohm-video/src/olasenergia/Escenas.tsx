import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/olasenergia/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  horizonte: 2.84, // horizonte
  playa: 5.53, // playa
  final: 6.54, // final
  energia: 10.26, // energía
  viento: 12.14, // viento
  circulo: 17.42, // círculo
  estadio: 21.09, // estadio
  asiento: 24.22, // asiento
  orilla: 25.38, // orilla
  rompe: 28.14, // rompe
  yp: 30.62, // ¿Y
  retrocede: 33.56, // retrocede
  sitio: 35.53, // sitio
  eso: 36.22, // eso
  fin: 38.26, // FIN
};

const FONDO = "#14243A";
const P: Pieza[] = [
  { e: "🌊", x: 540, y: 1060, s: 300 },
  { e: "🦆", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.horizonte], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Elmarviaja: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.horizonte, T.energia], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🌅", x: 330, y: 1080, s: 170, d: T.horizonte, mov: "late" },
        { e: "🏖️", x: 750, y: 1080, s: 170, d: T.playa },
      ]}
      bucle={{ d: T.final, hasta: T.energia, texto: "qué pasa con un pato: al final" }}
    />
  );
};

export const E1Viajalaene: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.energia, T.estadio], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.energia, "lo que viaja es la energía"], [T.viento, "el viento empuja"], [T.circulo, "cada gota da vueltas en círculo"]]}
      piezas={[
        { e: "⚡", x: 330, y: 1000, s: 150, d: T.energia, mov: "flota" },
        { e: "🌬️", x: 750, y: 1000, s: 150, d: T.viento, mov: "crece" },
        { e: "🔄", x: 540, y: 1290, s: 150, d: T.circulo, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.circulo, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Laoladeles: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.estadio, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.estadio, "como en un estadio"], [T.asiento, "nadie deja su asiento"], [T.orilla, "solo en la orilla"], [T.rompe, "la ola rompe"]]}
      piezas={[
        { e: "🏟️", x: 330, y: 1000, s: 135, d: T.estadio, mov: "sube" },
        { e: "💺", x: 750, y: 1000, s: 135, d: T.asiento, mov: "izq" },
        { e: "🏖️", x: 330, y: 1290, s: 135, d: T.orilla, mov: "der" },
        { e: "🌊", x: 750, y: 1290, s: 135, d: T.rompe, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.rompe, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.rompe, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elpato: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el pato?"], [T.retrocede, "sube, avanza y retrocede"], [T.sitio, "casi no se mueve"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🔄", x: 750, y: 1000, s: 150, d: T.retrocede },
        { e: "🦆", x: 540, y: 1290, s: 150, d: T.sitio, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.sitio, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.sitio+0.8, texto: "🌊 viaja la energía, no el agua" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
