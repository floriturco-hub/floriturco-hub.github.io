import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/toqueestatica/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  picaporte: 2.62, // picaporte
  chispa: 5.24, // chispa
  final: 6.76, // final
  alfombra: 9.56, // alfombra
  sueter: 10.69, // suéter
  electrones: 12.80, // electrones
  metalico: 17.05, // metálico
  miles: 20.44, // miles
  humedo: 23.89, // húmedo
  seco: 28.44, // seco
  yp: 29.75, // ¿Y
  llave: 32.36, // llave
  dedo: 36.04, // dedo
  eso: 36.84, // eso
  fin: 38.76, // FIN
};

const FONDO = "#22182E";
const P: Pieza[] = [
  { e: "⚡", x: 540, y: 1060, s: 300 },
  { e: "🤝", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.picaporte], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Lachispa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.picaporte, T.alfombra], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🚪", x: 330, y: 1080, s: 170, d: T.picaporte, mov: "late" },
        { e: "⚡", x: 750, y: 1080, s: 170, d: T.chispa },
      ]}
      bucle={{ d: T.final, hasta: T.alfombra, texto: "cómo evitarlo: al final" }}
    />
  );
};

export const E1Elroce: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.alfombra, T.metalico], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.alfombra, "al caminar por la alfombra"], [T.sueter, "o quitarte un suéter"], [T.electrones, "ganas o pierdes electrones"]]}
      piezas={[
        { e: "🧶", x: 330, y: 1000, s: 150, d: T.alfombra, mov: "flota" },
        { e: "🧥", x: 750, y: 1000, s: 150, d: T.sueter, mov: "crece" },
        { e: "⚛️", x: 540, y: 1290, s: 150, d: T.electrones, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.electrones, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Descargade: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.metalico, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.metalico, "hasta tocar algo metálico"], [T.miles, "miles de voltios"], [T.humedo, "el aire húmedo la deja escapar"], [T.seco, "el aire seco, no"]]}
      piezas={[
        { e: "🔩", x: 330, y: 1000, s: 135, d: T.metalico, mov: "sube" },
        { e: "miles de V", x: 750, y: 1000, s: 101, d: T.miles, mov: "crece", txt: true, color: C.cyan },
        { e: "💧", x: 330, y: 1290, s: 135, d: T.humedo, mov: "der" },
        { e: "🏜️", x: 750, y: 1290, s: 135, d: T.seco, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.seco, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.seco, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Usaunallav: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y cómo evitarlo?"], [T.llave, "toca el metal con una llave"], [T.dedo, "y no con el dedo"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🔑", x: 750, y: 1000, s: 150, d: T.llave },
        { e: "☝️", x: 540, y: 1290, s: 150, d: T.dedo, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.dedo, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.dedo+0.8, texto: "⚡ la chispa salta de la llave" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
