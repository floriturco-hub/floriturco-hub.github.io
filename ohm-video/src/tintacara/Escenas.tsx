import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/tintacara/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  litro: 1.89, // Litro
  perfume: 3.64, // perfume
  final: 5.09, // final
  baratas: 8.80, // baratas
  negocio: 10.80, // negocio
  cuchillas: 14.07, // cuchillas
  secarse: 17.02, // secarse
  inyectores: 18.76, // inyectores
  gotas: 20.51, // gotas
  precio: 22.55, // precio
  yp: 25.24, // ¿Y
  marca: 26.91, // marca
  rechazan: 28.51, // rechazan
  eso: 31.09, // eso
  fin: 32.58, // FIN
};

const FONDO = "#2A1A22";
const P: Pieza[] = [
  { e: "🖨️", x: 540, y: 1060, s: 300 },
  { e: "💸", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.litro], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Masqueperf: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.litro, T.baratas], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🧴", x: 330, y: 1080, s: 170, d: T.litro, mov: "late" },
        { e: "💐", x: 750, y: 1080, s: 170, d: T.perfume },
      ]}
      bucle={{ d: T.final, hasta: T.baratas, texto: "qué hacen los chips: al final" }}
    />
  );
};

export const E1Impresorab: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.baratas, T.secarse], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.baratas, "se venden baratas"], [T.negocio, "el negocio es la tinta"], [T.cuchillas, "como cobrar las cuchillas"]]}
      piezas={[
        { e: "💲", x: 330, y: 1000, s: 150, d: T.baratas, mov: "flota" },
        { e: "💰", x: 750, y: 1000, s: 150, d: T.negocio, mov: "crece" },
        { e: "🪒", x: 540, y: 1290, s: 150, d: T.cuchillas, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.cuchillas, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Suciencia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.secarse, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.secarse, "debe secarse en el papel"], [T.inyectores, "pero no en los inyectores"], [T.gotas, "miles de gotas por segundo"], [T.precio, "aun así, muy cara"]]}
      piezas={[
        { e: "📄", x: 330, y: 1000, s: 135, d: T.secarse, mov: "sube" },
        { e: "💧", x: 750, y: 1000, s: 135, d: T.inyectores, mov: "izq" },
        { e: "miles/s", x: 330, y: 1290, s: 101, d: T.gotas, mov: "crece", txt: true, color: C.cyan },
        { e: "💸", x: 750, y: 1290, s: 135, d: T.precio, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.precio, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.precio, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elchip: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y los chips?"], [T.marca, "identifican la marca"], [T.rechazan, "y rechazan otros cartuchos"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🏷️", x: 750, y: 1000, s: 150, d: T.marca },
        { e: "🚫", x: 540, y: 1290, s: 150, d: T.rechazan, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.rechazan, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.rechazan+0.8, texto: "🖨️ la impresora es el anzuelo" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
