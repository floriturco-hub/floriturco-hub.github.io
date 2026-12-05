import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/vacaamiga/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  rebano: 2.62, // rebaño
  companera: 5.16, // compañera
  final: 7.78, // final
  northampton: 12.29, // Northampton
  cardiaco: 13.78, // cardíaco
  estres: 14.76, // estrés
  favorita: 17.75, // favorita
  bajaba: 19.25, // bajaba
  lamen: 23.16, // lamen
  decenas: 26.98, // decenas
  yp: 29.09, // ¿Y
  sube: 30.98, // sube
  sanas: 35.34, // sanas
  eso: 36.36, // eso
  fin: 38.62, // FIN
};

const FONDO = "#1E2A1A";
const P: Pieza[] = [
  { e: "🐄", x: 540, y: 1060, s: 300 },
  { e: "🤝", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.rebano], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Unacompane: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.rebano, T.northampton], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🐄", x: 330, y: 1080, s: 170, d: T.rebano, mov: "late" },
        { e: "🤝", x: 750, y: 1080, s: 170, d: T.companera },
      ]}
      bucle={{ d: T.final, hasta: T.northampton, texto: "qué pasa si las separan: al final" }}
    />
  );
};

export const E1Elestudio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.northampton, T.favorita], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.northampton, "un estudio de Northampton"], [T.cardiaco, "midió el ritmo cardíaco"], [T.estres, "y el estrés"]]}
      piezas={[
        { e: "🎓", x: 330, y: 1000, s: 150, d: T.northampton, mov: "flota" },
        { e: "❤️", x: 750, y: 1000, s: 150, d: T.cardiaco, mov: "crece" },
        { e: "📈", x: 540, y: 1290, s: 150, d: T.estres, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.estres, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Mastranqui: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.favorita, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.favorita, "con su favorita"], [T.bajaba, "el ritmo bajaba"], [T.lamen, "se lamen y acicalan"], [T.decenas, "reconocen a decenas"]]}
      piezas={[
        { e: "💕", x: 330, y: 1000, s: 135, d: T.favorita, mov: "sube" },
        { e: "📉", x: 750, y: 1000, s: 135, d: T.bajaba, mov: "izq" },
        { e: "👅", x: 330, y: 1290, s: 135, d: T.lamen, mov: "der" },
        { e: "decenas", x: 750, y: 1290, s: 101, d: T.decenas, mov: "crece", txt: true, color: C.cyan },
      ]}
      fx={[{ k: "destello", d: T.decenas, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.decenas, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Separadas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y si las separan?"], [T.sube, "su estrés sube"], [T.sanas, "juntas están más sanas"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "📈", x: 750, y: 1000, s: 150, d: T.sube },
        { e: "🐄", x: 540, y: 1290, s: 150, d: T.sanas, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.sanas, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.sanas+0.8, texto: "🐄 amistad medida en latidos" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
