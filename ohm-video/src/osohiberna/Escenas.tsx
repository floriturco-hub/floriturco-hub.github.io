import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/osohiberna/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  hibernacion: 2.98, // hibernación
  cinco: 4.80, // cinco
  final: 8.73, // final
  corazon: 11.13, // corazón
  diez: 14.18, // diez
  grasa: 15.35, // grasa
  urea: 17.78, // urea
  recicla: 22.62, // recicla
  proteinas: 25.96, // proteínas
  musculo: 28.07, // músculo
  yp: 30.49, // ¿Y
  astronautas: 34.51, // astronautas
  largos: 35.49, // largos
  eso: 36.44, // eso
  fin: 38.69, // FIN
};

const FONDO = "#2A2420";
const P: Pieza[] = [
  { e: "🐻", x: 540, y: 1060, s: 300 },
  { e: "💤", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.hibernacion], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E05meses: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.hibernacion, T.corazon], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "💤", x: 330, y: 1080, s: 170, d: T.hibernacion, mov: "late" },
        { e: "5 meses", x: 750, y: 1080, s: 127, d: T.cinco, mov: "crece", txt: true, color: C.white },
      ]}
      bucle={{ d: T.final, hasta: T.corazon, texto: "por qué le interesa a la NASA: al final" }}
    />
  );
};

export const E1Acamaralen: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.corazon, T.urea], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.corazon, "su corazón"], [T.diez, "baja a menos de 10 latidos"], [T.grasa, "y vive de su grasa"]]}
      piezas={[
        { e: "❤️", x: 330, y: 1000, s: 150, d: T.corazon, mov: "flota" },
        { e: "10", x: 750, y: 1000, s: 112, d: T.diez, mov: "crece", txt: true, color: C.yellow },
        { e: "🥓", x: 540, y: 1290, s: 150, d: T.grasa, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.grasa, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Recicla: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.urea, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.urea, "el problema es la urea"], [T.recicla, "la recicla"], [T.proteinas, "la convierte en proteínas"], [T.musculo, "casi no pierde músculo"]]}
      piezas={[
        { e: "🧪", x: 330, y: 1000, s: 135, d: T.urea, mov: "sube" },
        { e: "♻️", x: 750, y: 1000, s: 135, d: T.recicla, mov: "izq" },
        { e: "🍗", x: 330, y: 1290, s: 135, d: T.proteinas, mov: "der" },
        { e: "💪", x: 750, y: 1290, s: 135, d: T.musculo, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.musculo, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.musculo, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Astronauta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la NASA?"], [T.astronautas, "para proteger a los astronautas"], [T.largos, "en viajes largos"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "👨‍🚀", x: 750, y: 1000, s: 150, d: T.astronautas },
        { e: "🚀", x: 540, y: 1290, s: 150, d: T.largos, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.largos, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.largos+0.8, texto: "🐻 sin baño durante 5 meses" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
