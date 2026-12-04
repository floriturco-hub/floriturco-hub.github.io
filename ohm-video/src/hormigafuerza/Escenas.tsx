import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/hormigafuerza/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Hormigas: la fuerza muscular escala con la sección (L²) y el peso con el volumen (L³); exoesqueleto ligero. Ohio State (2014): la articulación del cuello de Formica exsecta aguantó presiones de ~3.400 a 5.000 veces su peso.
export const T = {
  algunas: 2.04, // algunas
  cincuenta: 4.87, // cincuenta
  final: 7.34, // final
  secreto: 9.82, // secreto
  grosor: 13.49, // grosor
  volumen: 15.56, // volumen
  encoge: 17.31, // encoge
  pequeno: 21.60, // pequeño
  gigante: 24.25, // gigante
  esqueleto: 26.98, // esqueleto
  yp: 30.62, // ¿Y
  n2014: 31.78, // 2014
  articulacion: 34.33, // articulación
  cinco: 37.96, // cinco
  eso: 39.96, // eso
  fin: 41.60, // FIN
};

const FONDO = "#2A1C14";
const P: Pieza[] = [
  { e: "🐜", x: 540, y: 1080, s: 300 },
  { e: "📦", x: 540, y: 860, s: 160 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.algunas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.algunas, T.secreto], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🐜", x: 540, y: 1140, s: 220, d: T.algunas, mov: "late" },
        { e: "🍃", x: 540, y: 920, s: 160, d: T.algunas+0.5, mov: "cae" },
        { e: "×50", x: 820, y: 900, s: 100, d: T.cincuenta, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.cincuenta, x: 820, y: 900, color: C.yellow }]}
      bucle={{ d: T.final, hasta: T.secreto, texto: "cuánto aguanta su cuello: al final" }}
    />
  );
};

export const Escala: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.secreto, T.esqueleto], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.secreto, "el secreto está en su tamaño"], [T.grosor, "la fuerza depende del grosor del músculo"], [T.volumen, "el peso, del volumen"], [T.encoge, "al encogerse, el peso baja más rápido que la fuerza"], [T.pequeno, "más pequeño, más fuerte en proporción"], [T.gigante, "una hormiga gigante no podría ni moverse"]]}
      piezas={[
        { e: "💪", x: 340, y: 1000, s: 150, d: T.grosor, h: T.gigante },
        { e: "⚖️", x: 740, y: 1000, s: 150, d: T.volumen, h: T.gigante },
        { e: "📉", x: 740, y: 1220, s: 120, d: T.encoge, h: T.gigante, mov: "late" },
        { e: "🐜", x: 540, y: 1220, s: 90, d: T.pequeno, h: T.gigante, mov: "late" },
        { e: "🐜", x: 540, y: 1080, s: 340, d: T.gigante, mov: "crece" },
        { e: "😵", x: 760, y: 900, s: 110, d: T.gigante+0.8 },
      ]}
      fx={[{ k: "destello", d: T.pequeno, x: 540, y: 1220, color: C.yellow }]}
    />
  );
};

export const Armadura: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.esqueleto, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.esqueleto, "su esqueleto está por fuera"], [T.esqueleto+1.6, "una armadura ligera y resistente"]]}
      piezas={[
        { e: "🛡️", x: 540, y: 1040, s: 240, d: T.esqueleto, mov: "late" },
        { e: "🐜", x: 540, y: 1040, s: 120, d: T.esqueleto+0.6 },
      ]}
      fx={[{ k: "onda", d: T.esqueleto+1.6, x: 540, y: 1040, color: C.cyan }]}
    />
  );
};

export const Cuello: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el cuello?"], [T.n2014, "Ohio, 2014"], [T.articulacion, "probaron la articulación del cuello"], [T.cinco, "aguantó hasta 5.000 veces su peso"]]}
      piezas={[
        { e: "🔬", x: 340, y: 1000, s: 150, d: T.n2014 },
        { e: "🐜", x: 640, y: 1040, s: 200, d: T.articulacion, mov: "late" },
        { e: "×5000", x: 540, y: 1290, s: 110, d: T.cinco, mov: "crece", txt: true, color: C.red },
      ]}
      fx={[{ k: "onda", d: T.cinco, x: 540, y: 1290, color: C.red }, { k: "destello", d: T.cinco, x: 640, y: 1040, color: C.yellow }]}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
