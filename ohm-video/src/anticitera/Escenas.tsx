import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/anticitera/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Mecanismo de Anticitera: hallado en 1901 en un naufragio del s. I a. C.; ~30 engranajes de bronce
// conservados; posiciones del Sol y la Luna, fases, ciclos de eclipses (saros) y dial de los juegos panhelénicos (Freeth et al., 2006/2021).
export const T = {
  novecientos: 2.40, // novecientos
  buzos: 3.71, // buzos
  engranajes: 5.31, // engranajes
  final: 8.07, // final
  anticitera: 12.04, // Anticitera
  bronce: 13.60, // bronce
  treinta: 14.69, // treinta
  manivela: 18.47, // manivela
  sol: 20.80, // Sol
  eclipses: 23.64, // eclipses
  complejos: 26.47, // complejos
  relojes: 27.49, // relojes
  yp: 31.34, // ¿Y
  diales: 33.24, // diales
  juegos: 34.69, // juegos
  eso: 37.60, // eso
  fin: 39.85, // FIN
};

const FONDO = "#1E2A30";
const BRONCE = "#B88A4A";

// Engranaje de `n` dientes y radio r, girando con velocidad v
const Engranaje: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly n: number; readonly ang: number; readonly color?: string; readonly op?: number }> = ({ x, y, r, n, ang, color = BRONCE, op = 1 }) => {
  const pts = Array.from({ length: n * 2 }, (_, i) => {
    const a = (i * Math.PI) / n;
    const rr = i % 2 === 0 ? r : r * 0.86;
    return `${x + rr * Math.cos(a)},${y + rr * Math.sin(a)}`;
  }).join(" ");
  return (
    <g opacity={op} transform={`rotate(${ang} ${x} ${y})`}>
      <polygon points={pts} fill={color} stroke="#7A5A2A" strokeWidth={3} />
      <circle cx={x} cy={y} r={r * 0.55} fill="none" stroke="#7A5A2A" strokeWidth={4} />
      {[0, 1, 2, 3].map((k) => (
        <line key={k} x1={x} y1={y} x2={x + r * 0.55 * Math.cos((k * Math.PI) / 2)} y2={y + r * 0.55 * Math.sin((k * Math.PI) / 2)} stroke="#7A5A2A" strokeWidth={6} />
      ))}
    </g>
  );
};

// Tren de engranajes: tres ruedas engranadas
const Tren: React.FC<{ readonly t: number; readonly x: number; readonly y: number; readonly s?: number; readonly op?: number; readonly verde?: boolean }> = ({ t, x, y, s = 1, op = 1, verde = false }) => {
  const col = verde ? "#5A8A6A" : BRONCE;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      <Engranaje x={0} y={0} r={160} n={24} ang={t * 30} color={col} />
      <Engranaje x={246} y={-60} r={100} n={15} ang={-t * 48 + 6} color={col} />
      <Engranaje x={-200} y={140} r={80} n={12} ang={-t * 60 + 8} color={col} />
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Tren t={t} x={480} y={1100} verde />
    <Texto x={880} y={780} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿una computadora de la antigüedad?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.novecientos], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. 1901: buzos encuentran un aparato de engranajes en un barco hundido en Grecia + bucle abierto (qué evento deportivo marcaba)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.novecientos, T.anticitera], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#0E3048" />
      <rect x={-60} y={1360} width={1200} height={160} fill="#C8B080" />
      <path d="M 520 1380 L 980 1380 L 940 1300 L 580 1320 Z" fill="#5A3A2A" />
      <Emoji x={interpolate(t, [T.buzos, T.engranajes], [200, 480], clamp)} y={1040} s={120} op={aparece(t, T.buzos)}>
        🤿
      </Emoji>
      <Tren t={t} x={760} y={1250} s={0.25} op={aparece(t, T.engranajes)} verde />
      <Texto x={540} y={650} size={56} color={C.white} op={aparece(t, T.novecientos)}>
        1901 · Grecia
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.anticitera} texto="qué evento deportivo marcaba: al final" />
    </Lienzo>
  );
};

// C. Mecanismo de Anticitera: caja de bronce, al menos 30 engranajes, más de 2000 años; manivela: Sol, Luna, fases y eclipses
export const Mecanismo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const gira = t >= T.manivela ? (t - T.manivela) : 0;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.anticitera, T.complejos], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.manivela ? (
          <g>
            <rect x={240} y={820} width={600} height={560} rx={20} fill="#6A5030" opacity={aparece(t, T.bronce)} />
            <Tren t={t * 0.3} x={540} y={1100} s={0.8} op={aparece(t, T.anticitera)} />
            <Texto x={540} y={1450} size={50} color={C.yellow} op={aparece(t, T.treinta)}>
              30+ engranajes · 2000+ años
            </Texto>
          </g>
        ) : (
          <g>
            <circle cx={540} cy={1080} r={280} fill="#E8D8A8" />
            <circle cx={540} cy={1080} r={280} fill="none" stroke={BRONCE} strokeWidth={14} />
            <line x1={540} y1={1080} x2={540 + 240 * Math.cos(gira * 0.8)} y2={1080 + 240 * Math.sin(gira * 0.8)} stroke={C.orange} strokeWidth={10} />
            <circle cx={540 + 240 * Math.cos(gira * 0.8)} cy={1080 + 240 * Math.sin(gira * 0.8)} r={26} fill="#F0A030" opacity={aparece(t, T.sol)} />
            <line x1={540} y1={1080} x2={540 + 180 * Math.cos(gira * 2.4)} y2={1080 + 180 * Math.sin(gira * 2.4)} stroke="#5A5A6A" strokeWidth={8} />
            <circle cx={540 + 180 * Math.cos(gira * 2.4)} cy={1080 + 180 * Math.sin(gira * 2.4)} r={22} fill="#D8D8E0" opacity={aparece(t, T.sol + 0.6)} />
            <circle cx={540} cy={1080} r={16} fill="#3A3A3A" />
            {t >= T.eclipses && (
              <Emoji x={880} y={820} s={100}>
                🌑
              </Emoji>
            )}
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.anticitera)}>
          {t < T.bronce ? "el mecanismo de Anticitera" : t < T.manivela ? "una caja de bronce con engranajes" : t < T.sol ? "giras una manivela..." : t < T.eclipses ? "...y muestra el Sol y la Luna" : "y predecía eclipses"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.eclipses} x={880} y={820} tam={120} color={C.yellow} />
    </>
  );
};

// D. Nada tan complejo hasta los relojes astronómicos de la Edad Media, más de 1000 años después
export const Relojes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const X = (a: number) => 140 + ((a + 200) / 1600) * 800;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.complejos, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <line x1={100} y1={1100} x2={980} y2={1100} stroke={C.grey} strokeWidth={8} />
        <line x1={X(-100)} y1={1100} x2={X(-100) + (X(1350) - X(-100)) * interpolate(t, [T.relojes, T.relojes + 2], [0, 1], clamp)} y2={1100} stroke={C.orange} strokeWidth={14} opacity={0.8} />
        <Tren t={t} x={X(-100)} y={960} s={0.25} />
        <Texto x={X(-100)} y={1180} size={36} color={C.yellow}>
          s. I a. C.
        </Texto>
        <Emoji x={X(1350)} y={960} s={110} op={aparece(t, T.relojes)}>
          🕰️
        </Emoji>
        <Texto x={X(1350)} y={1180} size={36} color={C.cyan} op={aparece(t, T.relojes)}>
          s. XIV
        </Texto>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.complejos)}>
          {t < T.relojes ? "nada tan complejo hasta..." : "...los relojes de la Edad Media"}
        </Texto>
        <Tarjeta x={240} y={1390} w={600} h={100} op={aparece(t, T.relojes + 2)}>
          <Texto x={540} y={1456} size={42} color={C.yellow}>
            +1000 años de ventaja
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.relojes} x={X(1350)} y={1000} r={180} color={C.cyan} />
    </>
  );
};

// E. ¿Y el evento deportivo? Uno de sus diales marcaba el ciclo de los juegos griegos, incluidos los Olímpicos
export const Olimpicos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const juegos = ["Olimpia", "Nemea", "Ístmicos", "Pitios"];
  const ang = interpolate(t, [T.diales, T.eso], [0, 360], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <circle cx={540} cy={1080} r={260} fill="#E8D8A8" opacity={aparece(t, T.diales - 0.5)} />
        {juegos.map((j, i) => {
          const a = (i * Math.PI) / 2 - Math.PI / 2;
          return (
            <Texto key={j} x={540 + 180 * Math.cos(a)} y={1090 + 180 * Math.sin(a)} size={36} color={i === 0 ? C.red : "#5A3A2A"} op={aparece(t, T.diales)}>
              {j}
            </Texto>
          );
        })}
        <line x1={540} y1={1080} x2={540 + 120 * Math.sin((ang * Math.PI) / 180)} y2={1080 - 120 * Math.cos((ang * Math.PI) / 180)} stroke={C.orange} strokeWidth={10} opacity={aparece(t, T.diales)} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.diales ? "¿y el evento deportivo?" : t < T.juegos ? "uno de sus diales marcaba..." : "...los Juegos Olímpicos"}
        </Texto>
        <Emoji x={880} y={820} s={110} op={aparece(t, T.juegos + 1.5)}>
          🏅
        </Emoji>
      </Lienzo>
      <Particulas t={t} d={T.juegos + 1.5} x={880} y={820} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso es una computadora de la antigüedad (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
