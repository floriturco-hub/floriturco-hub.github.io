import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Emoji, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/azucarninos/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Metaanálisis de Wolraich et al. (JAMA, 1995): el azúcar no afecta la conducta ni la cognición
// de los niños. Hoover y Milich (1994): madres que creían que su hijo había tomado azúcar lo juzgaron más hiperactivo.
export const T = {
  fiesta: 3.06, // fiesta
  final: 7.64, // final
  estudios: 11.05, // estudios
  endulzante: 14.62, // endulzante
  diferencia: 18.62, // diferencia
  euforicos: 21.24, // eufóricos
  juegos: 23.93, // juegos
  yp: 25.45, // ¿Y
  padres: 27.27, // padres
  madres: 29.67, // madres
  mentira: 32.58, // mentira
  vieron: 34.01, // vieron
  eso: 35.85, // eso
  fin: 38.55, // FIN
};

const FONDO = "#2A2238";

// Niño saltando
const Nino: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly salto?: number; readonly color?: string; readonly s?: number }> = ({ x, y, t, salto = 1, color = C.yellow, s = 1 }) => (
  <g transform={`translate(0 ${-Math.abs(Math.sin(t * 6 + x)) * 60 * salto})`}>
    <Persona x={x} y={y} s={s} color={color} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Emoji x={540} y={880} s={180}>
      🍬
    </Emoji>
    <Nino x={300} y={1300} t={t} color={C.orange} s={1.4} />
    <Nino x={540} y={1300} t={t + 0.3} color={C.cyan} s={1.4} />
    <Nino x={780} y={1300} t={t + 0.6} color={C.purple} s={1.4} />
    <Texto x={860} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿el azúcar pone hiperactivos a los niños?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.fiesta], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Fiesta infantil, tras la tarta parecen volverse locos + bucle abierto (quién cambia de verdad)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const loco = aparece(t, T.fiesta + 2.6);
  return (
    <Lienzo zoom={interpolate(t, [T.fiesta, T.estudios], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Emoji x={540} y={860} s={200}>
        🎂
      </Emoji>
      {[220, 440, 660, 880].map((x, i) => (
        <Nino key={x} x={x} y={1320} t={t + i * 0.4} salto={loco} color={[C.orange, C.cyan, C.purple, C.yellow][i]} s={1.3} />
      ))}
      <BucleAbierto t={t} d={T.final} hasta={T.estudios} texto="quién cambia de verdad: al final" />
    </Lienzo>
  );
};

// C. Estudios a ciegas: azúcar o endulzante sin azúcar, nadie sabía quién; no hubo diferencia
export const Estudios: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.estudios, T.euforicos], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <g opacity={aparece(t, T.estudios + 1)}>
          <Persona x={320} y={1180} s={1.6} color={C.orange} />
          <Persona x={760} y={1180} s={1.6} color={C.cyan} />
          <Emoji x={320} y={1300} s={100}>
            🍬
          </Emoji>
          <Emoji x={760} y={1300} s={100} op={aparece(t, T.endulzante)}>
            🧪
          </Emoji>
          <Texto x={320} y={880} size={110} color={C.white} op={aparece(t, T.endulzante + 1)}>
            ?
          </Texto>
          <Texto x={760} y={880} size={110} color={C.white} op={aparece(t, T.endulzante + 1)}>
            ?
          </Texto>
        </g>
        <Tarjeta x={240} y={1390} w={600} h={100} op={aparece(t, T.diferencia)}>
          <Texto x={540} y={1456} size={44} color={C.yellow}>
            ninguna diferencia
          </Texto>
        </Tarjeta>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.estudios)}>
          {t < T.endulzante ? "decenas de estudios" : t < T.diferencia ? "azúcar o endulzante, a ciegas" : "se portaron igual"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.diferencia} x={540} y={1440} tam={120} color={C.yellow} />
    </>
  );
};

// D. Lo que los pone eufóricos es la fiesta: otros niños, juegos y música
export const Fiesta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.euforicos, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Emoji x={240} y={900} s={160} op={aparece(t, T.euforicos + 1)}>
          🎈
        </Emoji>
        <Emoji x={540} y={880} s={160} op={aparece(t, T.juegos)}>
          🎮
        </Emoji>
        <Emoji x={840} y={900} s={160} op={aparece(t, T.juegos + 0.6)}>
          🎵
        </Emoji>
        {[260, 540, 820].map((x, i) => (
          <Nino key={x} x={x} y={1330} t={t + i * 0.5} color={[C.orange, C.cyan, C.purple][i]} s={1.3} />
        ))}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.euforicos)}>
          lo que los alborota es la fiesta
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.euforicos + 0.6} x={540} y={900} colores={[C.yellow, C.orange, C.cyan, C.purple]} />
    </>
  );
};

// E. ¿Y quién cambia? Los padres: madres engañadas creyeron ver a sus hijos mucho más hiperactivos
export const Padres: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Persona x={300} y={1300} s={2.2} color="#8A6AB0" op={aparece(t, T.padres)} />
        <Nino x={760} y={1300} t={t} salto={0.15} color={C.cyan} s={1.3} />
        <Emoji x={300} y={880} s={110} op={aparece(t, T.vieron)}>
          😱
        </Emoji>
        <Tarjeta x={460} y={820} w={420} h={100} op={aparece(t, T.madres) * (t < T.vieron ? 1 : 0.4)}>
          <Texto x={670} y={886} size={36} color={C.white}>
            «tomó azúcar»
          </Texto>
        </Tarjeta>
        <Texto x={670} y={960} size={40} color={C.red} op={aparece(t, T.mentira)}>
          (mentira)
        </Texto>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.padres ? "¿y quién cambia de verdad?" : t < T.vieron ? "los padres" : "lo vieron hiperactivo"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.vieron} x={300} y={1000} r={240} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso crees que el azúcar pone hiperactivos a los niños (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
