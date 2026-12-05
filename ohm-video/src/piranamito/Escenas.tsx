import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/piranamito/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  cardumen: 2.87, // cardumen
  huesos: 4.58, // huesos
  final: 6.54, // final
  cuchillas: 10.04, // cuchillas
  peces: 12.00, // peces
  semillas: 13.42, // semillas
  protegerse: 15.71, // protegerse
  mordiscos: 19.75, // mordiscos
  seca: 22.33, // seca
  nidos: 23.82, // nidos
  yp: 24.58, // ¿Y
  roosevelt: 27.34, // Roosevelt
  vaca: 29.53, // vaca
  encerradas: 32.04, // encerradas
  eso: 34.55, // eso
  fin: 37.09, // FIN
};

const FONDO = "#2A1A1A";
const P: Pieza[] = [
  { e: "🐟", x: 540, y: 1060, s: 300 },
  { e: "🦷", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.cardumen], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Enminutos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cardumen, T.cuchillas], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🐟", x: 330, y: 1080, s: 170, d: T.cardumen, mov: "late" },
        { e: "🦴", x: 750, y: 1080, s: 170, d: T.huesos },
      ]}
      bucle={{ d: T.final, hasta: T.cuchillas, texto: "de dónde salió la fama: al final" }}
    />
  );
};

export const E1Quecomen: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cuchillas, T.mordiscos], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cuchillas, "dientes como cuchillas"], [T.peces, "comen peces e insectos"], [T.semillas, "semillas y carroña"], [T.protegerse, "van en grupo para protegerse"]]}
      piezas={[
        { e: "🔪", x: 330, y: 1000, s: 135, d: T.cuchillas, mov: "flota" },
        { e: "🐟", x: 750, y: 1000, s: 135, d: T.peces, mov: "crece" },
        { e: "🌰", x: 330, y: 1290, s: 135, d: T.semillas, mov: "cae" },
        { e: "🛡️", x: 750, y: 1290, s: 135, d: T.protegerse, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.protegerse, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Mordiscos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.mordiscos, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.mordiscos, "son mordiscos en pies y manos"], [T.seca, "en temporada seca"], [T.nidos, "o si tocas sus nidos"]]}
      piezas={[
        { e: "🦶", x: 330, y: 1000, s: 150, d: T.mordiscos, mov: "izq" },
        { e: "🏜️", x: 750, y: 1000, s: 150, d: T.seca, mov: "der" },
        { e: "🪺", x: 540, y: 1290, s: 150, d: T.nidos, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.nidos, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.nidos, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Unmontaje: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la fama?"], [T.roosevelt, "Roosevelt en 1914"], [T.vaca, "vio devorar una vaca"], [T.encerradas, "pirañas encerradas y hambrientas"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🎩", x: 750, y: 1000, s: 135, d: T.roosevelt },
        { e: "🐄", x: 330, y: 1290, s: 135, d: T.vaca, mov: "flota" },
        { e: "🔒", x: 750, y: 1290, s: 135, d: T.encerradas, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.encerradas, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.encerradas+0.8, texto: "🐟 un espectáculo, no la realidad" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
