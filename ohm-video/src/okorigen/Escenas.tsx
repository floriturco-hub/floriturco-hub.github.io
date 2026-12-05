import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/okorigen/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  planeta: 4.00, // planeta
  idiomas: 5.67, // idiomas
  final: 6.62, // final
  boston: 10.91, // Boston
  abreviaturas: 13.46, // abreviaturas
  korrect: 18.33, // korrect
  correcto: 21.82, // correcto
  desaparecieron: 23.64, // desaparecieron
  sobrevivio: 25.38, // sobrevivió
  linguista: 28.91, // lingüista
  yp: 32.07, // ¿Y
  buren: 35.85, // Buren
  kinderhook: 37.24, // Kinderhook
  lema: 39.20, // lema
  eso: 40.51, // eso
  fin: 41.96, // FIN
};

const FONDO = "#1E2430";
const P: Pieza[] = [
  { e: "👌", x: 540, y: 1060, s: 300 },
  { e: "📰", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.planeta], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Lamasusada: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.planeta, T.boston], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🌍", x: 330, y: 1080, s: 170, d: T.planeta, mov: "late" },
        { e: "🗣️", x: 750, y: 1080, s: 170, d: T.idiomas },
      ]}
      bucle={{ d: T.final, hasta: T.boston, texto: "qué presidente la hizo famosa: al final" }}
    />
  );
};

export const E1Unabroma: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.boston, T.desaparecieron], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.boston, "en Boston, en 1839"], [T.abreviaturas, "abreviaturas como broma"], [T.korrect, "de oll korrect"], [T.correcto, "todo correcto"]]}
      piezas={[
        { e: "📰", x: 330, y: 1000, s: 135, d: T.boston, mov: "flota" },
        { e: "🔤", x: 750, y: 1000, s: 135, d: T.abreviaturas, mov: "crece" },
        { e: "oll korrect", x: 330, y: 1290, s: 101, d: T.korrect, mov: "crece", txt: true, color: C.yellow },
        { e: "✅", x: 750, y: 1290, s: 135, d: T.correcto, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.correcto, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Sobrevivio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.desaparecieron, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.desaparecieron, "casi todas desaparecieron"], [T.sobrevivio, "pero OK sobrevivió"], [T.linguista, "un lingüista encontró la primera"]]}
      piezas={[
        { e: "💨", x: 330, y: 1000, s: 150, d: T.desaparecieron, mov: "izq" },
        { e: "👌", x: 750, y: 1000, s: 150, d: T.sobrevivio, mov: "der" },
        { e: "🔍", x: 540, y: 1290, s: 150, d: T.linguista, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.linguista, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.linguista, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Oldkinderh: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el presidente?"], [T.buren, "Martin Van Buren"], [T.kinderhook, "apodado Old Kinderhook"], [T.lema, "lo usó de lema"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🇺🇸", x: 750, y: 1000, s: 135, d: T.buren },
        { e: "Old Kinderhook", x: 330, y: 1290, s: 101, d: T.kinderhook, mov: "crece", txt: true, color: C.white },
        { e: "📢", x: 750, y: 1290, s: 135, d: T.lema, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.lema, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.lema+0.8, texto: "👌 una broma de periódico" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
