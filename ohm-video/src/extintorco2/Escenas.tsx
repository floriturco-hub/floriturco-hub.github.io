import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/extintorco2/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  chorro: 2.98, // chorro
  incendio: 3.93, // incendio
  final: 6.18, // final
  triangulo: 10.54, // triángulo
  combustible: 11.38, // combustible
  quitas: 13.82, // quitas
  polvo: 16.22, // polvo
  espuma: 19.86, // espuma
  desplazan: 23.78, // desplazan
  electricos: 25.93, // eléctricos
  yp: 28.44, // ¿Y
  liquido: 31.93, // líquido
  expande: 33.74, // expande
  setenta: 35.56, // setenta
  eso: 37.67, // eso
  fin: 39.71, // FIN
};

const FONDO = "#2A1414";
const P: Pieza[] = [
  { e: "🧯", x: 540, y: 1060, s: 300 },
  { e: "🔥", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.chorro], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Unossegund: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.chorro, T.triangulo], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🧯", x: 330, y: 1080, s: 170, d: T.chorro, mov: "late" },
        { e: "🔥", x: 750, y: 1080, s: 170, d: T.incendio },
      ]}
      bucle={{ d: T.final, hasta: T.triangulo, texto: "por qué sale helado: al final" }}
    />
  );
};

export const E1Eltriangul: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.triangulo, T.polvo], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.triangulo, "todo fuego es un triángulo"], [T.combustible, "combustible, oxígeno y calor"], [T.quitas, "quita uno y se apaga"]]}
      piezas={[
        { e: "🔺", x: 330, y: 1000, s: 150, d: T.triangulo, mov: "flota" },
        { e: "🪵", x: 750, y: 1000, s: 150, d: T.combustible, mov: "crece" },
        { e: "❌", x: 540, y: 1290, s: 150, d: T.quitas, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.quitas, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Tresextint: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.polvo, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.polvo, "el de polvo corta la reacción"], [T.espuma, "la espuma lo aísla del aire"], [T.desplazan, "el CO₂ desplaza el oxígeno"], [T.electricos, "sirve con equipos eléctricos"]]}
      piezas={[
        { e: "🌫️", x: 330, y: 1000, s: 135, d: T.polvo, mov: "sube" },
        { e: "🫧", x: 750, y: 1000, s: 135, d: T.espuma, mov: "izq" },
        { e: "💨", x: 330, y: 1290, s: 135, d: T.desplazan, mov: "der" },
        { e: "🔌", x: 750, y: 1290, s: 135, d: T.electricos, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.electricos, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.electricos, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E378c: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y por qué sale helado?"], [T.liquido, "dentro va líquido"], [T.expande, "se expande de golpe"], [T.setenta, "y baja a −78 °C"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "💧", x: 750, y: 1000, s: 135, d: T.liquido },
        { e: "💨", x: 330, y: 1290, s: 135, d: T.expande, mov: "flota" },
        { e: "−78 °C", x: 750, y: 1290, s: 101, d: T.setenta, mov: "crece", txt: true, color: C.white },
      ]}
      fx={[{ k: "destello", d: T.setenta, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.setenta+0.8, texto: "🧯 quita una punta del triángulo" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
