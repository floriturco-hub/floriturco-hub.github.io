import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/turbulenciaavion/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  sacude: 2.98, // sacude
  peor: 5.60, // peor
  final: 6.47, // final
  irregular: 10.69, // irregular
  olas: 11.64, // olas
  tormentas: 13.46, // tormentas
  despejado: 17.02, // despejado
  disenados: 18.84, // diseñados
  alas: 21.75, // alas
  metros: 23.13, // metros
  evitan: 25.31, // evitan
  yp: 27.78, // ¿Y
  cinturon: 29.24, // cinturón
  sujetos: 31.86, // sujetos
  eso: 32.80, // eso
  fin: 35.20, // FIN
};

const FONDO = "#1A2430";
const P: Pieza[] = [
  { e: "✈️", x: 540, y: 1060, s: 300 },
  { e: "🌬️", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.sacude], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Sesacude: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.sacude, T.irregular], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "✈️", x: 330, y: 1080, s: 170, d: T.sacude, mov: "late" },
        { e: "😱", x: 750, y: 1080, s: 170, d: T.peor },
      ]}
      bucle={{ d: T.final, hasta: T.irregular, texto: "qué es lo peligroso: al final" }}
    />
  );
};

export const E1Olasdeaire: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.irregular, T.disenados], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.irregular, "aire que se mueve irregular"], [T.olas, "como olas o remolinos"], [T.tormentas, "de tormentas o montañas"], [T.despejado, "o con cielo despejado"]]}
      piezas={[
        { e: "🌀", x: 330, y: 1000, s: 135, d: T.irregular, mov: "flota" },
        { e: "🌊", x: 750, y: 1000, s: 135, d: T.olas, mov: "crece" },
        { e: "⛈️", x: 330, y: 1290, s: 135, d: T.tormentas, mov: "cae" },
        { e: "☀️", x: 750, y: 1290, s: 135, d: T.despejado, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.despejado, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Alasflexib: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.disenados, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.disenados, "están diseñados para soportarla"], [T.alas, "sus alas se doblan"], [T.metros, "varios metros sin romperse"], [T.evitan, "la evitan por comodidad"]]}
      piezas={[
        { e: "🛠️", x: 330, y: 1000, s: 135, d: T.disenados, mov: "izq" },
        { e: "🪽", x: 750, y: 1000, s: 135, d: T.alas, mov: "der" },
        { e: "📏", x: 330, y: 1290, s: 135, d: T.metros, mov: "gira" },
        { e: "↪️", x: 750, y: 1290, s: 135, d: T.evitan, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.evitan, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.evitan, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elcinturon: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y lo más peligroso?"], [T.cinturon, "ir sin cinturón"], [T.sujetos, "los heridos no estaban sujetos"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "💺", x: 750, y: 1000, s: 150, d: T.cinturon, mov: "flota" },
        { e: "🔒", x: 540, y: 1290, s: 150, d: T.sujetos, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.sujetos, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.sujetos+0.8, texto: "✈️ abróchate y tranquilo" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
