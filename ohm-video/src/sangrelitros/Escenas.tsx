import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/sangrelitros/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  cortas: 2.62, // cortas
  garrafon: 4.00, // garrafón
  final: 5.13, // final
  cinco: 8.73, // cinco
  siete: 10.47, // siete
  minuto: 14.76, // minuto
  mil: 16.07, // mil
  globulo: 17.64, // glóbulo
  meses: 19.20, // meses
  millones: 21.09, // millones
  donar: 23.86, // donar
  yp: 27.05, // ¿Y
  cien: 29.53, // cien
  tierra: 32.15, // Tierra
  eso: 32.95, // eso
  fin: 34.84, // FIN
};

const FONDO = "#2A1416";
const P: Pieza[] = [
  { e: "🩸", x: 540, y: 1060, s: 300 },
  { e: "❤️", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.cortas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Ungarrafon: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cortas, T.cinco], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🩹", x: 330, y: 1080, s: 170, d: T.cortas, mov: "late" },
        { e: "🫙", x: 750, y: 1080, s: 170, d: T.garrafon },
      ]}
      bucle={{ d: T.final, hasta: T.cinco, texto: "cuánto miden tus vasos: al final" }}
    />
  );
};

export const E1Cincolitro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cinco, T.globulo], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cinco, "unos cinco litros"], [T.siete, "el siete por ciento"], [T.minuto, "en un minuto"], [T.mil, "siete mil litros al día"]]}
      piezas={[
        { e: "5 L", x: 330, y: 1000, s: 101, d: T.cinco, mov: "crece", txt: true, color: C.yellow },
        { e: "7 %", x: 750, y: 1000, s: 101, d: T.siete, mov: "crece", txt: true, color: C.yellow },
        { e: "⏱️", x: 330, y: 1290, s: 135, d: T.minuto, mov: "cae" },
        { e: "7000 L", x: 750, y: 1290, s: 101, d: T.mil, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.mil, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Globulosro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.globulo, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.globulo, "cada glóbulo rojo"], [T.meses, "unos cuatro meses"], [T.millones, "millones por segundo"], [T.donar, "al donar"]]}
      piezas={[
        { e: "🔴", x: 330, y: 1000, s: 135, d: T.globulo, mov: "izq" },
        { e: "📅", x: 750, y: 1000, s: 135, d: T.meses, mov: "der" },
        { e: "🏭", x: 330, y: 1290, s: 135, d: T.millones, mov: "gira" },
        { e: "🩸", x: 750, y: 1290, s: 135, d: T.donar, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.donar, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.donar, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Cienmilkil: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y los vasos?"], [T.cien, "cien mil kilómetros"], [T.tierra, "dos vueltas a la Tierra"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "100.000 km", x: 750, y: 1000, s: 112, d: T.cien, mov: "crece", txt: true, color: C.white },
        { e: "🌍", x: 540, y: 1290, s: 150, d: T.tierra, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.tierra, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.tierra+0.8, texto: "🩸 la red de sangre" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
