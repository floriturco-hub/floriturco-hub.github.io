import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/wifimicroondas/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  calientas: 2.18, // Calientas
  traba: 4.47, // traba
  final: 5.38, // final
  radio: 10.54, // radio
  gigahercios: 12.00, // gigahercios
  agua: 13.64, // agua
  cientos: 15.71, // cientos
  malla: 17.09, // malla
  fuga: 20.36, // fuga
  decima: 22.69, // décima
  yp: 23.86, // ¿Y
  libre: 26.25, // libre
  ruido: 30.18, // ruido
  eso: 31.02, // eso
  fin: 32.73, // FIN
};

const FONDO = "#1A1E2E";
const P: Pieza[] = [
  { e: "📶", x: 540, y: 1060, s: 300 },
  { e: "🍿", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.calientas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Elvideoset: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.calientas, T.radio], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🍿", x: 330, y: 1080, s: 170, d: T.calientas, mov: "late" },
        { e: "📱", x: 750, y: 1080, s: 170, d: T.traba },
      ]}
      bucle={{ d: T.final, hasta: T.radio, texto: "por qué la misma onda: al final" }}
    />
  );
};

export const E124ghz: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.radio, T.cientos], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.radio, "los dos usan ondas de radio"], [T.gigahercios, "de 2,4 gigahercios"], [T.agua, "hace vibrar el agua"]]}
      piezas={[
        { e: "📻", x: 330, y: 1000, s: 150, d: T.radio, mov: "flota" },
        { e: "2,4 GHz", x: 750, y: 1000, s: 112, d: T.gigahercios, mov: "crece", txt: true, color: C.yellow },
        { e: "💧", x: 540, y: 1290, s: 150, d: T.agua, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.agua, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Unapequena: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cientos, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cientos, "el microondas usa cientos de vatios"], [T.malla, "una malla lo bloquea casi todo"], [T.fuga, "pero una fuga basta"], [T.decima, "el wifi usa una décima de vatio"]]}
      piezas={[
        { e: "1000 W", x: 330, y: 1000, s: 101, d: T.cientos, mov: "crece", txt: true, color: C.cyan },
        { e: "🕸️", x: 750, y: 1000, s: 135, d: T.malla, mov: "izq" },
        { e: "💨", x: 330, y: 1290, s: 135, d: T.fuga, mov: "der" },
        { e: "0,1 W", x: 750, y: 1290, s: 101, d: T.decima, mov: "crece", txt: true, color: C.cyan },
      ]}
      fx={[{ k: "destello", d: T.decima, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.decima, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Bandalibre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y por qué la misma onda?"], [T.libre, "esa banda quedó libre"], [T.ruido, "el microondas ya la llenaba de ruido"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🆓", x: 750, y: 1000, s: 150, d: T.libre },
        { e: "📢", x: 540, y: 1290, s: 150, d: T.ruido, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.ruido, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.ruido+0.8, texto: "📶 comparten frecuencia" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
