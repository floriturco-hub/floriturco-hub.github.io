import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cleopatratiempo/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Gran Pirámide de Guiza: ~2560 a. C.; Cleopatra VII: 69 a. C.; Apolo 11: 1969 (~2040 años después).
// Tyrannosaurus: ~68-66 Ma; Stegosaurus: ~155-150 Ma (más de 80 Ma de diferencia).
export const T = {
  vivio: 2.76, // vivió
  luna: 4.36, // Luna
  construccion: 5.09, // construcción
  final: 7.20, // final
  guiza: 11.05, // Guiza
  nacio: 14.87, // nació
  ruinas: 19.27, // ruinas
  imperio: 22.69, // Imperio
  primer: 25.09, // primer
  pasaron: 26.11, // pasaron
  yp: 28.07, // ¿Y
  tiranosaurio: 29.31, // tiranosaurio
  estegosaurio: 31.56, // estegosaurio
  ochenta: 33.74, // ochenta
  eso: 35.64, // eso
  fin: 38.11, // FIN
};

const FONDO = "#2A2238";

// Línea de tiempo horizontal de a0 a a1 (años, negativos = a. C.) entre x 100 y 980
const X = (a: number, a0: number, a1: number) => 100 + ((a - a0) / (a1 - a0)) * 880;

const Marca: React.FC<{ readonly x: number; readonly emoji: string; readonly texto: string; readonly color: string; readonly op: number; readonly arriba?: boolean }> = ({ x, emoji, texto, color, op, arriba = true }) => (
  <g opacity={op}>
    <line x1={x} y1={1080} x2={x} y2={arriba ? 980 : 1180} stroke={color} strokeWidth={6} />
    <circle cx={x} cy={1080} r={14} fill={color} />
    <text x={x} y={arriba ? 900 : 1270} fontSize={100} textAnchor="middle" dominantBaseline="central">
      {emoji}
    </text>
    <Texto x={x} y={arriba ? 820 : 1360} size={34} color={color}>
      {texto}
    </Texto>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <path d="M 120 1320 L 330 980 L 540 1320 Z" fill="#C8A060" />
    <Emoji x={680} y={1120} s={200} rot={3 * Math.sin(t * 2)}>
      👸
    </Emoji>
    <Emoji x={920} y={820} s={110}>
      🌕
    </Emoji>
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿Cleopatra está más cerca de nosotros?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.vivio], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Vivió más cerca de la llegada a la Luna que de la Gran Pirámide + bucle abierto (el dinosaurio)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const a0 = -2700;
  const a1 = 2100;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.vivio, T.guiza], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <line x1={100} y1={1080} x2={980} y2={1080} stroke={C.grey} strokeWidth={8} />
        <Marca x={X(-69, a0, a1)} emoji="👸" texto="Cleopatra" color={C.yellow} op={aparece(t, T.vivio)} />
        <Marca x={X(1969, a0, a1)} emoji="🌕" texto="Luna" color={C.cyan} op={aparece(t, T.luna)} arriba={false} />
        <Marca x={X(-2560, a0, a1)} emoji="🔺" texto="Pirámide" color={C.orange} op={aparece(t, T.construccion)} arriba={false} />
        <BucleAbierto t={t} d={T.final} hasta={T.guiza} texto="qué dinosaurio te sorprenderá: al final" />
      </Lienzo>
      <Destello t={t} d={T.luna} x={X(1969, a0, a1)} y={1080} tam={100} color={C.cyan} />
    </>
  );
};

// C. La pirámide se terminó hace ~4500 años; Cleopatra nació ~2500 años después; para ella ya eran ruinas, más viejas que para ti el Imperio romano
export const Piramide: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const a0 = -2700;
  const a1 = 2100;
  const barra = interpolate(t, [T.nacio, T.nacio + 1.5], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.guiza, T.primer], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.ruinas ? (
          <g>
            <line x1={100} y1={1080} x2={980} y2={1080} stroke={C.grey} strokeWidth={8} />
            <Marca x={X(-2560, a0, a1)} emoji="🔺" texto="~2560 a. C." color={C.orange} op={aparece(t, T.guiza)} arriba={false} />
            <line x1={X(-2560, a0, a1)} y1={1080} x2={X(-2560, a0, a1) + (X(-69, a0, a1) - X(-2560, a0, a1)) * barra} y2={1080} stroke={C.orange} strokeWidth={16} />
            <Marca x={X(-69, a0, a1)} emoji="👸" texto="69 a. C." color={C.yellow} op={aparece(t, T.nacio + 1.2)} />
          </g>
        ) : (
          <g>
            <path d="M 160 1300 L 330 1000 L 500 1300 Z" fill="#A08050" />
            {[0, 1, 2].map((i) => (
              <rect key={i} x={220 + i * 90} y={1240 - i * 20} width={50} height={30} fill="#7A6040" transform={`rotate(${15 * i} ${245 + i * 90} ${1255 - i * 20})`} />
            ))}
            <Emoji x={760} y={1120} s={180} op={aparece(t, T.imperio)}>
              🏛️
            </Emoji>
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.guiza)}>
          {t < T.nacio ? "la Gran Pirámide: hace 4500 años" : t < T.ruinas ? "Cleopatra nació 2500 años después" : t < T.imperio ? "para ella ya eran ruinas antiquísimas" : "como para ti el Imperio romano"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.nacio + 1.5} x={X(-69, a0, a1)} y={1080} tam={110} color={C.yellow} />
    </>
  );
};

// D. Entre Cleopatra y el primer paso en la Luna: unos 2000 años
export const Luna: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const a0 = -2700;
  const a1 = 2100;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.primer, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <line x1={100} y1={1080} x2={980} y2={1080} stroke={C.grey} strokeWidth={8} />
        <line x1={X(-2560, a0, a1)} y1={1080} x2={X(-69, a0, a1)} y2={1080} stroke={C.orange} strokeWidth={16} />
        <line x1={X(-69, a0, a1)} y1={1080} x2={X(-69, a0, a1) + (X(1969, a0, a1) - X(-69, a0, a1)) * interpolate(t, [T.pasaron, T.pasaron + 1.2], [0, 1], clamp)} y2={1080} stroke={C.cyan} strokeWidth={16} />
        <Marca x={X(-2560, a0, a1)} emoji="🔺" texto="4500" color={C.orange} op={1} arriba={false} />
        <Marca x={X(-69, a0, a1)} emoji="👸" texto="Cleopatra" color={C.yellow} op={1} />
        <Marca x={X(1969, a0, a1)} emoji="👨‍🚀" texto="1969" color={C.cyan} op={aparece(t, T.primer)} arriba={false} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.primer)}>
          {t < T.pasaron ? "y hasta el primer paso en la Luna..." : "...unos 2000 años"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.pasaron + 1.2} x={X(1969, a0, a1)} y={1080} r={200} color={C.cyan} />
    </>
  );
};

// E. ¿Y el dinosaurio? El tiranosaurio vivió más cerca de ti que del estegosaurio: más de 80 millones de años entre ellos
export const Dino: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const a0 = -160;
  const a1 = 5;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <line x1={100} y1={1080} x2={980} y2={1080} stroke={C.grey} strokeWidth={8} />
        <Marca x={X(-152, a0, a1)} emoji="🦕" texto="Estegosaurio" color={C.orange} op={aparece(t, T.estegosaurio)} arriba={false} />
        <Marca x={X(-67, a0, a1)} emoji="🦖" texto="T. rex" color={C.red} op={aparece(t, T.tiranosaurio)} />
        <Marca x={X(0, a0, a1)} emoji="🧑" texto="tú" color={C.cyan} op={aparece(t, T.tiranosaurio + 1)} arriba={false} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.tiranosaurio ? "¿y el dinosaurio?" : t < T.estegosaurio ? "el T. rex, más cerca de ti..." : "...que del estegosaurio"}
        </Texto>
        <Tarjeta x={190} y={1390} w={700} h={100} op={aparece(t, T.ochenta)}>
          <Texto x={540} y={1456} size={42} color={C.yellow}>
            más de 80 millones de años
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Particulas t={t} d={T.estegosaurio} x={X(-152, a0, a1)} y={1080} color={C.orange} />
    </>
  );
};

// F. Cierre: por eso Cleopatra está más cerca de nosotros (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
