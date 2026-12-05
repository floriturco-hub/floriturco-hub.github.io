import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/corbatacroatas/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  millones: 1.82, // Millones
  cuello: 5.09, // cuello
  final: 6.07, // final
  diecisiete: 9.46, // diecisiete
  paris: 12.44, // París
  croatas: 13.46, // croatas
  panuelo: 14.73, // pañuelo
  luis: 16.66, // Luis
  corte: 19.49, // corte
  inglaterra: 22.47, // Inglaterra
  estrechando: 25.38, // estrechando
  yp: 27.34, // ¿Y
  cravate: 30.18, // cravate
  croata: 32.36, // croata
  eso: 33.34, // eso
  fin: 35.27, // FIN
};

const FONDO = "#1A1E2E";
const P: Pieza[] = [
  { e: "👔", x: 540, y: 1060, s: 300 },
  { e: "🇭🇷", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.millones], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Alcuello: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.millones, T.diecisiete], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "👥", x: 330, y: 1080, s: 170, d: T.millones, mov: "late" },
        { e: "👔", x: 750, y: 1080, s: 170, d: T.cuello },
      ]}
      bucle={{ d: T.final, hasta: T.diecisiete, texto: "qué tiene que ver un país: al final" }}
    />
  );
};

export const E1Mercenario: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.diecisiete, T.luis], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.diecisiete, "en el siglo XVII"], [T.paris, "llegaron a París"], [T.croatas, "mercenarios croatas"], [T.panuelo, "con un pañuelo al cuello"]]}
      piezas={[
        { e: "🗓️", x: 330, y: 1000, s: 135, d: T.diecisiete, mov: "flota" },
        { e: "🗼", x: 750, y: 1000, s: 135, d: T.paris, mov: "crece" },
        { e: "🇭🇷", x: 330, y: 1290, s: 135, d: T.croatas, mov: "cae" },
        { e: "🧣", x: 750, y: 1290, s: 135, d: T.panuelo, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.panuelo, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Modadelaco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.luis, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.luis, "al rey Luis XIV"], [T.corte, "la corte lo copió"], [T.inglaterra, "pasó a Inglaterra"], [T.estrechando, "se fue estrechando"]]}
      piezas={[
        { e: "👑", x: 330, y: 1000, s: 135, d: T.luis, mov: "izq" },
        { e: "🏰", x: 750, y: 1000, s: 135, d: T.corte, mov: "der" },
        { e: "🇬🇧", x: 330, y: 1290, s: 135, d: T.inglaterra, mov: "gira" },
        { e: "👔", x: 750, y: 1290, s: 135, d: T.estrechando, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.estrechando, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.estrechando, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Cravate: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y su nombre?"], [T.cravate, "lo llamaron cravate"], [T.croata, "que significa croata"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "cravate", x: 750, y: 1000, s: 112, d: T.cravate, mov: "crece", txt: true, color: C.white },
        { e: "🇭🇷", x: 540, y: 1290, s: 150, d: T.croata, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.croata, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.croata+0.8, texto: "👔 corbata = croata" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
