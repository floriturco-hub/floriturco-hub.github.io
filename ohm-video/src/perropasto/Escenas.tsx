import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/perropasto/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Perros que comen pasto: común en perros sanos; herencia de los lobos (fibra, parásitos); gusto por la textura y aburrimiento. Encuesta de Sueda et al. (UC Davis, 2008), >1.500 perros: ~22 % vomitaba después y <10 % parecía enfermo antes.
export const T = {
  muchos: 1.96, // muchos
  vomitar: 5.21, // vomitar
  final: 6.33, // final
  realidad: 10.04, // realidad
  sanos: 13.05, // sanos
  lobos: 16.11, // lobos
  fibra: 18.62, // fibra
  parasitos: 20.07, // parásitos
  sabor: 23.49, // sabor
  textura: 24.00, // textura
  aburridos: 26.04, // aburridos
  pasatiempo: 27.42, // pasatiempo
  yp: 28.44, // ¿Y
  mil: 30.91, // mil
  cinco: 33.45, // cinco
  diez: 36.26, // diez
  eso: 38.26, // eso
  fin: 39.85, // FIN
};

const FONDO = "#183018";
const P: Pieza[] = [
  { e: "🐕", x: 540, y: 1040, s: 320 },
  { e: "🌿", x: 760, y: 1240, s: 140 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.muchos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.muchos, T.realidad], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🐕", x: 420, y: 1060, s: 240, d: T.muchos },
        { e: "🌿", x: 680, y: 1180, s: 130, d: T.muchos+0.6 },
        { e: "🤢", x: 760, y: 900, s: 120, d: T.vomitar, mov: "late" },
        { e: "❓", x: 900, y: 820, s: 90, d: T.vomitar+0.4 },
      ]}
      bucle={{ d: T.final, hasta: T.realidad, texto: "qué descubrió un estudio con más de mil perros: al final" }}
    />
  );
};

export const Sanos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.realidad, T.lobos], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.realidad, "es muy común"], [T.sanos, "y casi siempre lo hacen perros sanos"]]}
      piezas={[
        { e: "🐕", x: 540, y: 1040, s: 260, d: T.realidad, mov: "late" },
        { e: "✅", x: 800, y: 880, s: 130, d: T.sanos, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.sanos, x: 800, y: 880, color: C.cyan }]}
    />
  );
};

export const Lobos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.lobos, T.sabor], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.lobos, "sus antepasados, los lobos, comían plantas"], [T.fibra, "aportan fibra"], [T.parasitos, "y ayudaban a eliminar parásitos"]]}
      piezas={[
        { e: "🐺", x: 540, y: 1000, s: 240, d: T.lobos, mov: "late" },
        { e: "🌾", x: 340, y: 1250, s: 120, d: T.fibra, mov: "sube" },
        { e: "🪱", x: 740, y: 1250, s: 120, d: T.parasitos },
        { e: "❌", x: 740, y: 1250, s: 160, d: T.parasitos+0.4 },
      ]}
      fx={[{ k: "onda", d: T.lobos, x: 540, y: 1000, color: C.purpleLight }]}
    />
  );
};

export const Gusto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.sabor, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.sabor, "les gusta el sabor y la textura"], [T.aburridos, "y en perros aburridos"], [T.pasatiempo, "puede ser solo un pasatiempo"]]}
      piezas={[
        { e: "😋", x: 540, y: 1000, s: 220, d: T.sabor, h: T.aburridos, mov: "late" },
        { e: "🥱", x: 540, y: 1000, s: 220, d: T.aburridos },
        { e: "🎾", x: 800, y: 1240, s: 120, d: T.pasatiempo, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.pasatiempo, x: 800, y: 1240, color: C.orange }]}
    />
  );
};

export const Estudio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el estudio?"], [T.mil, "más de 1.500 perros"], [T.cinco, "solo 1 de cada 5 vomitaba después"], [T.diez, "y menos de 1 de cada 10 parecía enfermo antes"]]}
      piezas={[
        { e: "📋", x: 540, y: 980, s: 180, d: T.yp+0.5, h: T.cinco },
        { e: "1 de 5", x: 540, y: 1000, s: 120, d: T.cinco, h: T.diez, mov: "crece", txt: true, color: C.yellow },
        { e: "1 de 10", x: 540, y: 1000, s: 120, d: T.diez, mov: "crece", txt: true, color: C.cyan },
        { e: "🐕", x: 540, y: 1250, s: 130, d: T.cinco, mov: "late" },
      ]}
      fx={[{ k: "onda", d: T.cinco, x: 540, y: 1000, color: C.red }, { k: "destello", d: T.diez, x: 540, y: 1000, color: C.cyan }]}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
