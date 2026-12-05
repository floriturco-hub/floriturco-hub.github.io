import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/tortugacaparazon/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  dibujos: 2.87, // dibujos
  chaqueta: 5.09, // chaqueta
  final: 6.11, // final
  casa: 10.91, // casa
  esqueleto: 12.95, // esqueleto
  cincuenta: 14.36, // cincuenta
  columna: 17.24, // columna
  escamas: 20.66, // escamas
  unas: 22.18, // uñas
  arrancarte: 24.07, // arrancarte
  yp: 25.82, // ¿Y
  nervios: 27.78, // nervios
  caricias: 31.42, // caricias
  eso: 32.36, // eso
  fin: 35.05, // FIN
};

const FONDO = "#1E2A1E";
const P: Pieza[] = [
  { e: "🐢", x: 540, y: 1060, s: 300 },
  { e: "🏠", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.dibujos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Comounacha: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.dibujos, T.casa], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "📺", x: 330, y: 1080, s: 170, d: T.dibujos, mov: "late" },
        { e: "🧥", x: 750, y: 1080, s: 170, d: T.chaqueta },
      ]}
      bucle={{ d: T.final, hasta: T.casa, texto: "si siente al tocarla: al final" }}
    />
  );
};

export const E1Suesquelet: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.casa, T.escamas], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.casa, "no es una casa"], [T.esqueleto, "es parte del esqueleto"], [T.cincuenta, "más de 50 huesos"], [T.columna, "sus costillas y columna"]]}
      piezas={[
        { e: "🏠", x: 330, y: 1000, s: 135, d: T.casa, mov: "flota" },
        { e: "🦴", x: 750, y: 1000, s: 135, d: T.esqueleto, mov: "crece" },
        { e: "50+", x: 330, y: 1290, s: 101, d: T.cincuenta, mov: "crece", txt: true, color: C.yellow },
        { e: "🦴", x: 750, y: 1290, s: 135, d: T.columna, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.columna, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Queratina: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.escamas, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.escamas, "escamas de queratina"], [T.unas, "como tus uñas"], [T.arrancarte, "como arrancarte las costillas"]]}
      piezas={[
        { e: "🐢", x: 330, y: 1000, s: 150, d: T.escamas, mov: "izq" },
        { e: "💅", x: 750, y: 1000, s: 150, d: T.unas, mov: "der" },
        { e: "😬", x: 540, y: 1290, s: 150, d: T.arrancarte, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.arrancarte, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.arrancarte, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Siente: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y si siente?"], [T.nervios, "tiene nervios"], [T.caricias, "nota hasta las caricias"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "⚡", x: 750, y: 1000, s: 150, d: T.nervios },
        { e: "🤚", x: 540, y: 1290, s: 150, d: T.caricias, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.caricias, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.caricias+0.8, texto: "🐢 el caparazón es su esqueleto" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
