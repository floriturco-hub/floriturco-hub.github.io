import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/gatomaulla/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  olores: 5.96, // olores
  bufidos: 7.27, // bufidos
  final: 8.36, // final
  gatitos: 11.93, // gatitos
  madre: 13.46, // madre
  adultos: 14.40, // adultos
  puerta: 21.31, // puerta
  comida: 22.25, // comida
  privado: 27.78, // privado
  salvajes: 29.02, // salvajes
  yp: 30.98, // ¿Y
  ronroneo: 33.09, // ronroneo
  bebe: 35.78, // bebé
  eso: 36.51, // eso
  fin: 38.76, // FIN
};

const FONDO = "#2A2018";
const P: Pieza[] = [
  { e: "🐱", x: 540, y: 1060, s: 300 },
  { e: "💬", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.olores], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Entregatos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.olores, T.gatitos], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "👃", x: 330, y: 1080, s: 170, d: T.olores, mov: "late" },
        { e: "😾", x: 750, y: 1080, s: 170, d: T.bufidos },
      ]}
      bucle={{ d: T.final, hasta: T.gatitos, texto: "el maullido que no ignoras: al final" }}
    />
  );
};

export const E1Degatitos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.gatitos, T.puerta], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.gatitos, "los gatitos maúllan"], [T.madre, "a su madre"], [T.adultos, "de adultos dejan"]]}
      piezas={[
        { e: "🐱", x: 330, y: 1000, s: 150, d: T.gatitos, mov: "flota" },
        { e: "🐈", x: 750, y: 1000, s: 150, d: T.madre, mov: "crece" },
        { e: "🐈‍⬛", x: 540, y: 1290, s: 150, d: T.adultos, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.adultos, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Funciona: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.puerta, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.puerta, "abrimos la puerta"], [T.comida, "servimos comida"], [T.privado, "un idioma privado"], [T.salvajes, "los salvajes apenas maúllan"]]}
      piezas={[
        { e: "🚪", x: 330, y: 1000, s: 135, d: T.puerta, mov: "sube" },
        { e: "🍽️", x: 750, y: 1000, s: 135, d: T.comida, mov: "izq" },
        { e: "🔒", x: 330, y: 1290, s: 135, d: T.privado, mov: "der" },
        { e: "🐆", x: 750, y: 1290, s: 135, d: T.salvajes, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.salvajes, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.salvajes, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elllanto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el que no puedes ignorar?"], [T.ronroneo, "mezclan el ronroneo"], [T.bebe, "el llanto de un bebé"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "💤", x: 750, y: 1000, s: 150, d: T.ronroneo },
        { e: "👶", x: 540, y: 1290, s: 150, d: T.bebe, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.bebe, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.bebe+0.8, texto: "🐱 un idioma solo para ti" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
