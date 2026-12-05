import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/coxiscola/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  columna: 2.58, // columna
  huesito: 3.20, // huesito
  final: 5.82, // final
  coxis: 8.95, // coxis
  tres: 10.22, // tres
  ancestros: 13.60, // ancestros
  embriones: 14.76, // embriones
  veinticuatro: 20.04, // veinticuatro
  gen: 21.82, // gen
  simios: 23.42, // simios
  sentarte: 28.25, // sentarte
  yp: 29.09, // ¿Y
  pocos: 30.40, // pocos
  blanda: 31.71, // blanda
  facilmente: 33.45, // fácilmente
  eso: 34.40, // eso
  fin: 36.00, // FIN
};

const FONDO = "#241E1A";
const P: Pieza[] = [
  { e: "🦴", x: 540, y: 1060, s: 300 },
  { e: "🐒", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.columna], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Unhuesito: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.columna, T.coxis], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🦴", x: 330, y: 1080, s: 170, d: T.columna, mov: "late" },
        { e: "🦴", x: 750, y: 1080, s: 170, d: T.huesito },
      ]}
      bucle={{ d: T.final, hasta: T.coxis, texto: "qué pasa con algunos bebés: al final" }}
    />
  );
};

export const E1Elcoxis: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.coxis, T.veinticuatro], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.coxis, "el coxis"], [T.tres, "de tres a cinco vértebras"], [T.ancestros, "nuestros ancestros"], [T.embriones, "los embriones"]]}
      piezas={[
        { e: "🦴", x: 330, y: 1000, s: 135, d: T.coxis, mov: "flota" },
        { e: "3-5", x: 750, y: 1000, s: 101, d: T.tres, mov: "crece", txt: true, color: C.yellow },
        { e: "🐒", x: 330, y: 1290, s: 135, d: T.ancestros, mov: "cae" },
        { e: "🧬", x: 750, y: 1290, s: 135, d: T.embriones, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.embriones, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Ungen: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.veinticuatro, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.veinticuatro, "en 2024"], [T.gen, "un gen"], [T.simios, "los simios"], [T.sentarte, "al sentarte"]]}
      piezas={[
        { e: "📅", x: 330, y: 1000, s: 135, d: T.veinticuatro, mov: "izq" },
        { e: "🧬", x: 750, y: 1000, s: 135, d: T.gen, mov: "der" },
        { e: "🦍", x: 330, y: 1290, s: 135, d: T.simios, mov: "gira" },
        { e: "🪑", x: 750, y: 1290, s: 135, d: T.sentarte, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.sentarte, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.sentarte, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Losbebes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y los bebés?"], [T.pocos, "muy pocos"], [T.blanda, "una colita blanda"], [T.facilmente, "se retira"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🤏", x: 750, y: 1000, s: 135, d: T.pocos, mov: "flota" },
        { e: "👶", x: 330, y: 1290, s: 135, d: T.blanda, mov: "crece" },
        { e: "✂️", x: 750, y: 1290, s: 135, d: T.facilmente, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.facilmente, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.facilmente+0.8, texto: "🐒 la cola perdida" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
