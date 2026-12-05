import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/petroleoplancton/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  anuncios: 2.86, // anuncios
  restos: 4.00, // restos
  final: 6.18, // final
  diminutos: 10.54, // diminutos
  plancton: 11.46, // plancton
  barro: 16.29, // barro
  pudrirse: 17.60, // pudrirse
  millones: 19.13, // millones
  aplastaron: 21.38, // aplastaron
  gas: 24.73, // gas
  antiguos: 26.80, // antiguos
  yp: 28.36, // ¿Y
  marino: 30.76, // marino
  aportaron: 32.07, // aportaron
  eso: 33.53, // eso
  fin: 36.15, // FIN
};

const FONDO = "#1A1A16";
const P: Pieza[] = [
  { e: "🛢️", x: 540, y: 1060, s: 300 },
  { e: "🦖", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.anuncios], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Restosdedi: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.anuncios, T.diminutos], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "📺", x: 330, y: 1080, s: 170, d: T.anuncios, mov: "late" },
        { e: "🦴", x: 750, y: 1080, s: 170, d: T.restos },
      ]}
      bucle={{ d: T.final, hasta: T.diminutos, texto: "de qué está hecho: al final" }}
    />
  );
};

export const E1Seresdimin: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.diminutos, T.millones], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.diminutos, "a partir de seres diminutos"], [T.plancton, "plancton y algas"], [T.barro, "enterrados en barro"], [T.pudrirse, "sin pudrirse del todo"]]}
      piezas={[
        { e: "🔬", x: 330, y: 1000, s: 135, d: T.diminutos, mov: "flota" },
        { e: "🦠", x: 750, y: 1000, s: 135, d: T.plancton, mov: "crece" },
        { e: "🟫", x: 330, y: 1290, s: 135, d: T.barro, mov: "cae" },
        { e: "🚫", x: 750, y: 1290, s: 135, d: T.pudrirse, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.pudrirse, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Millonesde: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.millones, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.millones, "durante millones de años"], [T.aplastaron, "los aplastaron y calentaron"], [T.gas, "petróleo y gas"], [T.antiguos, "más antiguos que los dinosaurios"]]}
      piezas={[
        { e: "⏳", x: 330, y: 1000, s: 135, d: T.millones, mov: "izq" },
        { e: "⬇️", x: 750, y: 1000, s: 135, d: T.aplastaron, mov: "der" },
        { e: "🛢️", x: 330, y: 1290, s: 135, d: T.gas, mov: "gira" },
        { e: "📜", x: 750, y: 1290, s: 135, d: T.antiguos, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.antiguos, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.antiguos, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Planctonma: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y de qué está hecho?"], [T.marino, "casi todo es plancton marino"], [T.aportaron, "los dinosaurios, muy poco"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🌊", x: 750, y: 1000, s: 150, d: T.marino, mov: "flota" },
        { e: "🦖", x: 540, y: 1290, s: 150, d: T.aportaron, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.aportaron, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.aportaron+0.8, texto: "🛢️ plancton, no dinosaurios" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
