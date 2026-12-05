import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/amazonaspulmon/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  pulmon: 3.13, // pulmón
  veinte: 4.95, // veinte
  final: 6.98, // final
  arboles: 9.67, // árboles
  sol: 12.62, // sol
  consume: 14.18, // consume
  noche: 16.95, // noche
  hongos: 17.64, // hongos
  descomponer: 19.49, // descomponer
  cero: 22.84, // cero
  miles: 26.25, // miles
  yp: 27.49, // ¿Y
  igual: 29.38, // igual
  carbono: 31.34, // carbono
  lluvias: 32.66, // lluvias
  eso: 34.15, // eso
  fin: 37.16, // FIN
};

const FONDO = "#142A1A";
const P: Pieza[] = [
  { e: "🌳", x: 540, y: 1060, s: 300 },
  { e: "🫁", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.pulmon], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Elpulmon: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.pulmon, T.arboles], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🫁", x: 330, y: 1080, s: 170, d: T.pulmon, mov: "late" },
        { e: "20 %", x: 750, y: 1080, s: 127, d: T.veinte, mov: "crece", txt: true, color: C.white },
      ]}
      bucle={{ d: T.final, hasta: T.arboles, texto: "si desapareciera: al final" }}
    />
  );
};

export const E1Lafabrica: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.arboles, T.hongos], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.arboles, "sus árboles"], [T.sol, "con la luz del sol"], [T.consume, "lo consume casi todo"], [T.noche, "respiran de noche"]]}
      piezas={[
        { e: "🌳", x: 330, y: 1000, s: 135, d: T.arboles, mov: "flota" },
        { e: "☀️", x: 750, y: 1000, s: 135, d: T.sol, mov: "crece" },
        { e: "🔥", x: 330, y: 1290, s: 135, d: T.consume, mov: "cae" },
        { e: "🌙", x: 750, y: 1290, s: 135, d: T.noche, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.noche, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Balancecer: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.hongos, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.hongos, "hongos y bacterias"], [T.descomponer, "al descomponer"], [T.cero, "casi cero"], [T.miles, "miles de años"]]}
      piezas={[
        { e: "🍄", x: 330, y: 1000, s: 135, d: T.hongos, mov: "izq" },
        { e: "🍂", x: 750, y: 1000, s: 135, d: T.descomponer, mov: "der" },
        { e: "≈0", x: 330, y: 1290, s: 101, d: T.cero, mov: "crece", txt: true, color: C.cyan },
        { e: "1000s años", x: 750, y: 1290, s: 101, d: T.miles, mov: "crece", txt: true, color: C.cyan },
      ]}
      fx={[{ k: "destello", d: T.miles, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.miles, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Sinselva: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y si desapareciera?"], [T.igual, "respirarías igual"], [T.carbono, "muchísimo carbono"], [T.lluvias, "las lluvias"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🫁", x: 750, y: 1000, s: 135, d: T.igual, mov: "flota" },
        { e: "🏭", x: 330, y: 1290, s: 135, d: T.carbono, mov: "crece" },
        { e: "🌧️", x: 750, y: 1290, s: 135, d: T.lluvias, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.lluvias, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.lluvias+0.8, texto: "🌳 más que un pulmón" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
