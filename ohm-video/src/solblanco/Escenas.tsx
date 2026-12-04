import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/solblanco/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// El Sol emite todo el espectro visible (se ve blanco); la dispersión de Rayleigh quita azul y lo hace parecer amarillo, y naranja al atardecer. Desde el espacio se ve blanco. No hay estrellas verdes: el pico verde va con los demás colores.
export const T = {
  dibujamos: 1.72, // dibujamos
  blanco: 4.66, // blanco
  final: 5.82, // final
  emite: 9.09, // emite
  juntos: 11.53, // juntos
  atmosfera: 14.18, // atmósfera
  dispersa: 15.42, // dispersa
  cielo: 18.62, // cielo
  amarillento: 22.07, // amarillento
  atardecer: 23.05, // atardecer
  naranja: 27.34, // naranja
  astronautas: 29.75, // astronautas
  yp: 32.00, // ¿Y
  brilla: 34.11, // brilla
  demas: 36.15, // demás
  eso: 38.55, // eso
  fin: 40.29, // FIN
};

const FONDO = "#1A2440";
const P: Pieza[] = [
  { e: "☀️", x: 540, y: 1060, s: 320 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.dibujamos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.dibujamos, T.emite], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🖍️", x: 300, y: 1000, s: 150, d: T.dibujamos },
        { e: "🌞", x: 300, y: 1220, s: 150, d: T.dibujamos+0.4 },
        { e: "⚪", x: 740, y: 1100, s: 240, d: T.blanco, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.blanco, x: 740, y: 1100, color: C.white, r: 220 }]}
      bucle={{ d: T.final, hasta: T.emite, texto: "por qué no existen estrellas verdes: al final" }}
    />
  );
};

export const Colores: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.emite, T.atmosfera], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.emite, "emite todos los colores a la vez"], [T.juntos, "y juntos se ven blancos"]]}
      piezas={[
        { e: "🔴", x: 300, y: 1000, s: 80, d: T.emite },
        { e: "🟠", x: 390, y: 1000, s: 80, d: T.emite+0.1 },
        { e: "🟡", x: 480, y: 1000, s: 80, d: T.emite+0.2 },
        { e: "🟢", x: 570, y: 1000, s: 80, d: T.emite+0.3 },
        { e: "🔵", x: 660, y: 1000, s: 80, d: T.emite+0.4 },
        { e: "🟣", x: 750, y: 1000, s: 80, d: T.emite+0.5 },
        { e: "⚪", x: 540, y: 1240, s: 180, d: T.juntos, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.juntos, x: 540, y: 1240, color: C.white }]}
    />
  );
};

export const Aire: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.atmosfera, T.atardecer], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.atmosfera, "lo vemos amarillo por la atmósfera"], [T.dispersa, "el aire dispersa la luz azul"], [T.cielo, "por eso el cielo es azul"], [T.amarillento, "y al Sol le falta azul: amarillento"]]}
      piezas={[
        { e: "🌍", x: 540, y: 1100, s: 260, d: T.atmosfera, mov: "late" },
        { e: "🔵", x: 320, y: 900, s: 90, d: T.dispersa, mov: "izq" },
        { e: "🔵", x: 760, y: 900, s: 90, d: T.dispersa+0.2, mov: "der" },
        { e: "🌞", x: 540, y: 880, s: 120, d: T.amarillento },
      ]}
      fx={[{ k: "particulas", d: T.dispersa, x: 540, y: 950, color: C.cyan }]}
    />
  );
};

export const Atardecer: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.atardecer, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.atardecer, "al atardecer cruza mucho más aire"], [T.naranja, "se ve naranja o rojo"], [T.astronautas, "desde el espacio: blanco brillante"]]}
      piezas={[
        { e: "🌅", x: 540, y: 1040, s: 240, d: T.atardecer, h: T.astronautas },
        { e: "🧑‍🚀", x: 340, y: 1060, s: 160, d: T.astronautas },
        { e: "⚪", x: 740, y: 1040, s: 200, d: T.astronautas+0.5, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.astronautas+0.5, x: 740, y: 1040, color: C.white, r: 220 }]}
    />
  );
};

export const Verdes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y las estrellas verdes?"], [T.brilla, "aunque brille más en verde"], [T.demas, "emite los demás colores: se ve blanca"]]}
      piezas={[
        { e: "🟢", x: 540, y: 1000, s: 160, d: T.brilla, h: T.demas, mov: "late" },
        { e: "⭐", x: 540, y: 1040, s: 220, d: T.demas, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.demas, x: 540, y: 1040, color: C.white, r: 220 }]}
      tarjeta={{ d: T.demas+1, texto: "⚪ no existen estrellas verdes" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
