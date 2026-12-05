import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/coliseonaval/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  textos: 2.29, // textos
  anfiteatro: 5.02, // anfiteatro
  final: 6.33, // final
  ochenta: 10.54, // ochenta
  cien: 11.49, // cien
  barcos: 16.95, // barcos
  toros: 18.98, // toros
  canales: 22.66, // canales
  acueducto: 23.78, // acueducto
  desagues: 24.51, // desagües
  naumaquias: 27.56, // naumaquias
  yp: 28.80, // ¿Y
  domiciano: 30.95, // Domiciano
  hipogeo: 33.27, // hipogeo
  jaulas: 35.34, // jaulas
  eso: 37.53, // eso
  fin: 39.27, // FIN
};

const FONDO = "#1A2430";
const P: Pieza[] = [
  { e: "🏛️", x: 540, y: 1060, s: 300 },
  { e: "⛵", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.textos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Batallasna: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.textos, T.ochenta], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "📜", x: 330, y: 1080, s: 170, d: T.textos, mov: "late" },
        { e: "🏛️", x: 750, y: 1080, s: 170, d: T.anfiteatro },
      ]}
      bucle={{ d: T.final, hasta: T.ochenta, texto: "por qué después no se pudo: al final" }}
    />
  );
};

export const E1Elestreno: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.ochenta, T.canales], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.ochenta, "se inauguró en el año 80"], [T.cien, "con 100 días de espectáculos"], [T.barcos, "lo inundaron con barcos"], [T.toros, "y hasta toros que nadaban"]]}
      piezas={[
        { e: "año 80", x: 330, y: 1000, s: 101, d: T.ochenta, mov: "crece", txt: true, color: C.yellow },
        { e: "100 días", x: 750, y: 1000, s: 101, d: T.cien, mov: "crece", txt: true, color: C.yellow },
        { e: "⛵", x: 330, y: 1290, s: 135, d: T.barcos, mov: "cae" },
        { e: "🐂", x: 750, y: 1290, s: 135, d: T.toros, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.toros, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Ingenieria: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.canales, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.canales, "tenía canales"], [T.acueducto, "conectados a un acueducto"], [T.desagues, "y desagües"], [T.naumaquias, "se llamaban naumaquias"]]}
      piezas={[
        { e: "🌊", x: 330, y: 1000, s: 135, d: T.canales, mov: "izq" },
        { e: "🏗️", x: 750, y: 1000, s: 135, d: T.acueducto, mov: "der" },
        { e: "🕳️", x: 330, y: 1290, s: 135, d: T.desagues, mov: "gira" },
        { e: "⚔️", x: 750, y: 1290, s: 135, d: T.naumaquias, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.naumaquias, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.naumaquias, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elhipogeo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y por qué ya no se pudo?"], [T.domiciano, "Domiciano construyó"], [T.hipogeo, "el hipogeo bajo la arena"], [T.jaulas, "túneles y jaulas"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "👑", x: 750, y: 1000, s: 135, d: T.domiciano, mov: "flota" },
        { e: "🕳️", x: 330, y: 1290, s: 135, d: T.hipogeo, mov: "crece" },
        { e: "🦁", x: 750, y: 1290, s: 135, d: T.jaulas, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.jaulas, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.jaulas+0.8, texto: "🏛️ primero mar, luego túneles" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
