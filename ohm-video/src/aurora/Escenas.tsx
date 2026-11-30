import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas, Rayos, sacudida } from "../components/Efectos";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/aurora/narracion.wav (voz x1,1), sacados con Whisper.
// Primer video de «calidad alta» (Efectos.tsx). La franja y 230-330 queda libre para los subtítulos.
export const T = {
  boreales: 0.4, // boreales
  mexico: 1.04, // México
  mayo: 2.14, // mayo
  paso: 3.04, // pasó
  final: 4.32, // final
  rojas: 6.14, // rojas
  todo: 7.2, // Todo
  sol: 8.04, // sol
  explosion: 8.84, // explosión
  espacio: 9.9, // espacio
  miles: 10.1, // miles
  toneladas: 11.42, // toneladas
  particulas: 11.98, // partículas
  menos: 13.58, // menos
  llegaron: 14.4, // llegaron
  tierra: 15.22, // Tierra
  campo: 16.24, // campo
  desvia: 17.18, // desvía
  polos: 17.9, // polos
  auroras: 19.08, // auroras
  alla: 20.48, // allá
  pero: 21.0, // Pero
  tormenta: 21.38, // tormenta
  fuerte: 22.4, // fuerte
  anillo: 23.24, // anillo
  estiro: 24.04, // estiró
  sur: 24.74, // sur
  chocar: 25.44, // chocar
  oxigeno: 25.98, // oxígeno
  brillar: 28.0, // brillar
  verde: 28.72, // Verde
  kilometros: 29.74, // kilómetros
  rojo: 31.0, // rojo
  doscientos: 32.02, // 200
  como: 33.12, // como
  alto: 34.16, // alto
  lejos: 35.74, // lejos
  porEso: 36.38, // Por
  cielo: 37.9, // cielo
  fin: 39.12, // FIN
};

const TAU = Math.PI * 2;
const CICLO = T.fin + 0.5; // duración del video: las ondulaciones de la aurora dan vueltas enteras (bucle)
const VERDE = "#3DFFA6";
const ROJO = "#FF3D6E";
const MAGENTA = "#D64DFF";
const SOL1 = "#FFF6C8";
const SOL2 = "#FFB040";
const SOL3 = "#FF6A1A";

// Cortina de aurora: banda ondulada con degradado vertical, neblina y rayos verticales
const Cortina: React.FC<{
  readonly id: string; readonly t: number; readonly y: number; readonly alto: number;
  readonly abajo: string; readonly arriba: string; readonly op?: number;
  readonly x0?: number; readonly x1?: number; readonly fase?: number;
}> = ({ id, t, y, alto, abajo, arriba, op = 1, x0 = -60, x1 = 1140, fase = 0 }) => {
  const u = (TAU * t) / CICLO;
  const pliegue = (x: number) => 46 * Math.sin(x * 0.006 + u * 2 + fase) + 18 * Math.sin(x * 0.019 - u * 3 + fase);
  const cima = (x: number) =>
    alto * (0.8 + 0.12 * Math.sin(x * 0.007 + u + fase * 2) + 0.08 * Math.sin(x * 0.021 - u * 2 + fase));
  const base = (x: number) => 26 * Math.sin(x * 0.011 + u * 2 + fase);
  const pts: number[] = [];
  for (let x = x0; x <= x1; x += 30) {
    pts.push(x);
  }
  const arribaPts = pts.map((x) => `${x + pliegue(x)},${y - cima(x)}`);
  const abajoPts = [...pts].reverse().map((x) => `${x + pliegue(x)},${y + base(x)}`);
  const rayos = new Array(46).fill(0).map((_, i) => x0 + ((x1 - x0) * (i + 0.5)) / 46);
  return (
    <g opacity={op} style={{ mixBlendMode: "screen" }}>
      <defs>
        <linearGradient id={id} x1="0" y1={y + 30} x2="0" y2={y - alto} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={abajo} stopOpacity={0} />
          <stop offset="6%" stopColor={abajo} stopOpacity={0.95} />
          <stop offset="40%" stopColor={abajo} stopOpacity={0.35} />
          <stop offset="68%" stopColor={arriba} stopOpacity={0.5} />
          <stop offset="100%" stopColor={arriba} stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${id}h`} x1={x0} y1="0" x2={x1} y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0} />
          <stop offset="18%" stopColor="#FFFFFF" stopOpacity={1} />
          <stop offset="82%" stopColor="#FFFFFF" stopOpacity={1} />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity={0} />
        </linearGradient>
        <mask id={`${id}m`} maskUnits="userSpaceOnUse" x={x0 - 200} y={y - alto - 200} width={x1 - x0 + 400} height={alto + 400}>
          <rect x={x0 - 200} y={y - alto - 200} width={x1 - x0 + 400} height={alto + 400} fill={`url(#${id}h)`} />
        </mask>
      </defs>
      <g mask={`url(#${id}m)`}>
      <polygon points={[...arribaPts, ...abajoPts].join(" ")} fill={`url(#${id})`} filter="url(#neblina)" />
      <g filter="url(#suave)">
        {rayos.map((x, i) => (
          <line key={i} x1={x + pliegue(x)} y1={y + base(x)} x2={x + pliegue(x)} y2={y - cima(x) * (0.8 + 0.2 * Math.sin(i * 2.1))}
            stroke={`url(#${id})`} strokeWidth={5 + 4 * Math.sin(i * 1.3)}
            opacity={0.35 + 0.35 * Math.sin(i * 1.7 + u * 4 + fase)} />
        ))}
      </g>
      </g>
    </g>
  );
};

// Ciudad con volcanes al fondo (Popocatépetl e Iztaccíhuatl estilizados)
const EDIFICIOS = new Array(19).fill(0).map((_, i) => ({
  x: -20 + i * 60,
  w: 52 + random(`bw${i}`) * 20,
  h: 140 + random(`bh${i}`) * 260,
}));
const Ciudad: React.FC<{ readonly t: number; readonly luz: number }> = ({ t, luz }) => (
  <g>
    <path d="M -40 1500 L 160 1300 Q 230 1240 300 1290 L 470 1500 Z" fill="#1A1438" />
    <path d="M 220 1262 Q 230 1240 262 1255 L 280 1270 Q 250 1262 220 1262 Z" fill="#D9D2F2" opacity={0.5} />
    <path d="M 520 1500 L 700 1340 Q 760 1300 820 1330 Q 880 1290 940 1335 L 1120 1500 Z" fill="#1A1438" />
    <path d="M 690 1348 Q 760 1306 820 1334 Q 880 1296 950 1340 Q 880 1316 820 1344 Q 760 1318 690 1348 Z" fill="#D9D2F2" opacity={0.45} />
    {/* resplandor de la aurora sobre el horizonte */}
    <rect x={-40} y={1250} width={1160} height={300} fill={ROJO} opacity={0.08 * luz} filter="url(#neblina)" />
    {EDIFICIOS.map((b, i) => (
      <g key={i}>
        <rect x={b.x} y={1700 - b.h} width={b.w} height={b.h + 300} fill="#0B0918" />
        <rect x={b.x} y={1700 - b.h} width={b.w} height={3} fill={ROJO} opacity={0.35 * luz} />
        {new Array(Math.floor(b.h / 44)).fill(0).map((_, j) =>
          [0, 1, 2].map((k) => {
            const on = random(`w${i}-${j}-${k}`) > 0.55;
            const flick = random(`f${i}-${j}-${k}`) > 0.93 ? 0.5 + 0.5 * Math.sin(t * 3 + i + j) : 1;
            return on ? (
              <rect key={`${j}-${k}`} x={b.x + 8 + k * 15} y={1700 - b.h + 18 + j * 44} width={9} height={14}
                fill={C.yellow} opacity={0.55 * flick} />
            ) : null;
          }),
        )}
      </g>
    ))}
    <rect x={-40} y={1700} width={1160} height={260} fill="#07060F" />
  </g>
);

// Cielo con aurora roja sobre la ciudad (inicio y final del bucle)
const Inicio: React.FC<{ readonly t: number; readonly q: number; readonly luz?: number }> = ({ t, q, luz = 1 }) => (
  <>
    <rect x={-100} y={300} width={1280} height={1300} fill={ROJO} opacity={0.07 * luz} filter="url(#neblina)" />
    <Cortina id="ci1" t={t} y={1180} alto={620} abajo={MAGENTA} arriba={ROJO} op={0.9 * luz} x0={-320} x1={1400} />
    <Cortina id="ci2" t={t} y={1260} alto={300} abajo={VERDE} arriba={MAGENTA} op={0.45 * luz} fase={2.1} x0={-320} x1={1400} />
    <Ciudad t={t} luz={luz} />
    <Texto x={880} y={640} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿auroras boreales en México?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.mexico], [1.12, 1])}>
        <Inicio t={t} q={q} luz={1.3} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Mayo de 2024: pasó + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const luz = interpolate(t, [T.paso, T.paso + 0.8], [1.3, 1.6], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mayo, T.todo], [1, 1.06])}>
        <Inicio t={t} q={1 - aparece(t, T.mayo)} luz={luz} />
        <Tarjeta x={330} y={560} w={420} h={190} op={aparece(t, T.mayo)}>
          <Texto x={540} y={625} size={38} color={C.grey}>
            MAYO
          </Texto>
          <Texto x={540} y={715} size={92} color={C.yellow}>
            2024
          </Texto>
        </Tarjeta>
        <Destello t={t} d={T.paso} x={760} y={560} tam={110} />
        <Destello t={t} d={T.paso + 0.25} x={300} y={820} tam={70} />
        <g opacity={aparece(t, T.final)}>
          <Texto x={540} y={470} color={C.white} size={34}>
            por qué eran rojas: al final
          </Texto>
          <rect x={290} y={495} width={500} height={16} rx={8} fill="#2A2440" />
          <rect x={290} y={495} width={500 * interpolate(t, [T.final, T.todo], [0, 1], clamp)} height={16} rx={8} fill={C.yellow} />
        </g>
      </Lienzo>
      <Flash t={t} d={T.paso} color={ROJO} />
    </>
  );
};

const GRANOS = new Array(46).fill(0).map((_, i) => ({
  a: random(`ga${i}`) * TAU,
  r: random(`gr${i}`) * 280,
  s: 10 + random(`gs${i}`) * 22,
  f: random(`gf${i}`) * TAU,
}));

const Sol: React.FC<{ readonly t: number; readonly x: number; readonly y: number; readonly r: number }> = ({ t, x, y, r }) => (
  <g>
    <defs>
      <radialGradient id="solgrad">
        <stop offset="0%" stopColor={SOL1} />
        <stop offset="55%" stopColor={SOL2} />
        <stop offset="100%" stopColor={SOL3} />
      </radialGradient>
      <clipPath id="solclip">
        <circle cx={x} cy={y} r={r} />
      </clipPath>
    </defs>
    <circle cx={x} cy={y} r={r * 1.35} fill={SOL2} opacity={0.35} filter="url(#neblina)" />
    <circle cx={x} cy={y} r={r} fill="url(#solgrad)" filter="url(#brillo-fuerte)" />
    <g clipPath="url(#solclip)">
      {GRANOS.map((g, i) => (
        <circle key={i} cx={x + (Math.cos(g.a) * g.r * r) / 300} cy={y + (Math.sin(g.a) * g.r * r) / 300}
          r={(g.s * r) / 300} fill="#FFE59A" opacity={0.18 + 0.18 * Math.sin(t * 2.4 + g.f)} />
      ))}
    </g>
  </g>
);

// C. El Sol: una explosión lanza partículas cargadas al espacio
export const Erupcion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const s = sacudida(t, T.explosion, 20);
  const arco = interpolate(t, [T.explosion - 0.3, T.explosion + 0.4], [0, 1], clamp);
  const corriente = aparece(t, T.particulas);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.todo, T.menos], [1, 1.08])} dx={s.dx} dy={s.dy}>
        <Rayos id="rsol" x={540} y={1000} t={t} n={16} largo={950} color="#FFD27A" op={0.22} />
        <Sol t={t} x={540} y={1000} r={300} />
        {/* protuberancia que se arquea y revienta */}
        <path d="M 700 790 Q 840 560 900 820" fill="none" stroke={SOL3} strokeWidth={26} strokeLinecap="round"
          pathLength={1} strokeDasharray={`${arco} 1`} filter="url(#brillo)" opacity={1 - aparece(t, T.espacio)} />
        <Particulas t={t} d={T.explosion} x={830} y={720} n={110} semilla="cme" velocidad={1000} gravedad={0}
          vida={1.8} duracion={1.1} angulo={-35} apertura={80} tam={7} colores={["#FFD27A", SOL3, "#FFF4D6"]} />
        <Onda t={t} d={T.explosion} x={830} y={720} r={460} color="#FFD27A" />
        <Destello t={t} d={T.explosion} x={830} y={720} tam={220} color="#FFF4D6" />
        {/* viento solar continuo */}
        <g opacity={corriente} filter="url(#brillo)">
          {new Array(60).fill(0).map((_, i) => {
            const x = 760 + ((t * 420 + i * 53) % 420);
            const y = 650 + 300 * random(`vs${i}`) + 20 * Math.sin(t * 3 + i);
            return <circle key={i} cx={x} cy={y} r={3 + 3 * random(`vr${i}`)} fill={i % 3 ? C.yellow : SOL3} opacity={0.8} />;
          })}
        </g>
        <Texto x={540} y={1440} size={40} color={C.yellow} op={aparece(t, T.miles)}>
          miles de millones de toneladas
        </Texto>
      </Lienzo>
      <Flash t={t} d={T.explosion} color={SOL2} />
    </>
  );
};

// Tierra con océano, continentes y atmósfera
const Tierra: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly t: number; readonly id: string }> = ({ x, y, r, t, id }) => (
  <g>
    <defs>
      <radialGradient id={`${id}o`} cx="38%" cy="35%">
        <stop offset="0%" stopColor="#4FA8FF" />
        <stop offset="70%" stopColor="#1E5BB8" />
        <stop offset="100%" stopColor="#0B2A66" />
      </radialGradient>
      <clipPath id={`${id}c`}>
        <circle cx={x} cy={y} r={r} />
      </clipPath>
    </defs>
    <circle cx={x} cy={y} r={r * 1.12} fill={C.cyan} opacity={0.25} filter="url(#neblina)" />
    <circle cx={x} cy={y} r={r} fill={`url(#${id}o)`} />
    <g clipPath={`url(#${id}c)`}>
     <g transform={`translate(${((t * 12) % (r * 2)) - r * 0.2} 0)`}>
      <path d={`M ${x - r * 0.9} ${y - r * 0.5} q ${r * 0.4} ${-r * 0.3} ${r * 0.8} ${-r * 0.1} q ${r * 0.2} ${r * 0.4} ${-r * 0.1} ${r * 0.6} q ${-r * 0.3} ${r * 0.3} ${-r * 0.2} ${r * 0.7} q ${-r * 0.4} ${-r * 0.2} ${-r * 0.5} ${-r * 1.2} Z`}
        fill="#3FA36B" opacity={0.85} />
      <path d={`M ${x + r * 0.2} ${y + r * 0.1} q ${r * 0.3} ${-r * 0.2} ${r * 0.6} 0 q ${r * 0.1} ${r * 0.4} ${-r * 0.2} ${r * 0.6} q ${-r * 0.3} ${-r * 0.1} ${-r * 0.4} ${-r * 0.6} Z`}
        fill="#3FA36B" opacity={0.85} />
     </g>
    </g>
    <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.55} fill="#FFFFFF" opacity={0.08} filter="url(#neblina)" />
    <circle cx={x} cy={y} r={r} fill="none" stroke={C.cyan} strokeWidth={4} opacity={0.6} filter="url(#brillo)" />
  </g>
);

// D. Viaje: en menos de dos días llegan a la Tierra
export const Viaje: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const horas = Math.round(interpolate(t, [T.menos, T.llegaron + 0.4], [0, 40], clamp));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.menos, T.campo], [1, 1.1])}>
        <Rayos id="rsol2" x={110} y={940} t={t} n={12} largo={380} color="#FFD27A" op={0.3} />
        <Sol t={t} x={110} y={940} r={110} />
        <g filter="url(#brillo)">
          {new Array(110).fill(0).map((_, i) => {
            const p = ((t * 0.45 + i / 110) % 1);
            const x = 200 + p * 640;
            const abre = 1 - p * 0.7;
            const y = 940 + (random(`vy${i}`) - 0.5) * 360 * abre + 14 * Math.sin(t * 4 + i);
            return (
              <g key={i}>
                <line x1={x - 26} y1={y} x2={x} y2={y} stroke={i % 3 ? C.yellow : SOL3} strokeWidth={3} opacity={0.35} />
                <circle cx={x} cy={y} r={4} fill={i % 3 ? C.yellow : SOL3} />
              </g>
            );
          })}
        </g>
        <Tierra x={900} y={940} r={130} t={t} id="tv" />
        <Onda t={t} d={T.tierra} x={900} y={940} r={260} color={C.cyan} />
        <Destello t={t} d={T.tierra} x={820} y={860} tam={120} />
        <Tarjeta x={290} y={1220} w={500} h={190} op={aparece(t, T.menos)}>
          <Texto x={540} y={1290} size={34} color={C.grey}>
            viaje Sol - Tierra
          </Texto>
          <Texto x={540} y={1375} size={78} color={C.yellow}>
            {`${horas} h`}
          </Texto>
        </Tarjeta>
      </Lienzo>
    </>
  );
};

// Línea de campo dipolar: r = L·sen²θ (x hacia fuera, y hacia arriba), comprimida del lado del Sol
const lineaCampo = (cx: number, cy: number, L: number, lado: 1 | -1, estira: number) => {
  const pts: string[] = [];
  for (let k = 0; k <= 40; k++) {
    const th = 0.12 * Math.PI + (k / 40) * 0.76 * Math.PI;
    const rr = L * Math.sin(th) ** 2;
    pts.push(`${cx + lado * rr * Math.sin(th) * estira},${cy - rr * Math.cos(th)}`);
  }
  return `M ${pts.join(" L ")}`;
};

// E. El campo magnético las desvía hacia los polos
export const Campo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const R = 170;
  const lineas = aparece(t, T.campo);
  const ovalos = aparece(t, T.polos);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.campo, T.pero], [1, 1.12])}>
        <g opacity={lineas} filter="url(#brillo)">
          {[1.7, 2.3, 3.0, 3.8].map((L) =>
            ([-1, 1] as const).map((lado) => (
              <g key={`${L}${lado}`}>
                <path d={lineaCampo(540, 960, L * R, lado, lado === -1 ? 0.78 : 1.35)} fill="none" stroke={C.cyan} strokeWidth={3} opacity={0.35} />
                <path d={lineaCampo(540, 960, L * R, lado, lado === -1 ? 0.78 : 1.35)} fill="none" stroke={C.cyan} strokeWidth={4}
                  strokeDasharray="16 26" strokeDashoffset={-t * 90} opacity={0.8} />
              </g>
            )),
          )}
        </g>
        {/* partículas que llegan del Sol y resbalan por las líneas hacia los polos */}
        <g opacity={aparece(t, T.desvia)} filter="url(#brillo)">
          {new Array(36).fill(0).map((_, i) => {
            const p = (t * 0.35 + i / 36) % 1;
            const norte = i % 2 === 0;
            const th = Math.PI / 2 + (norte ? -1 : 1) * p * 0.36 * Math.PI;
            const L = 3.0 * R;
            const rr = L * Math.sin(th) ** 2;
            const x = 540 - rr * Math.sin(th) * 0.78;
            const y = 960 - rr * Math.cos(th);
            return <circle key={i} cx={x} cy={y} r={5} fill={C.yellow} opacity={0.9 * (1 - p * 0.3)} />;
          })}
        </g>
        <Tierra x={540} y={960} r={R} t={t} id="tc" />
        <g opacity={ovalos} filter="url(#brillo-fuerte)">
          <ellipse cx={540} cy={960 - R + 22} rx={70} ry={16} fill="none" stroke={VERDE} strokeWidth={10} />
          <ellipse cx={540} cy={960 + R - 22} rx={70} ry={16} fill="none" stroke={VERDE} strokeWidth={10} />
        </g>
        <Destello t={t} d={T.polos} x={540} y={960 - R + 22} tam={130} color={VERDE} />
        <Destello t={t} d={T.polos + 0.15} x={540} y={960 + R - 22} tam={100} color={VERDE} />
        <Texto x={540} y={1330} size={38} color={VERDE} op={aparece(t, T.auroras)}>
          auroras: cerca de los polos
        </Texto>
      </Lienzo>
    </>
  );
};

// F. La tormenta fue tan fuerte que el anillo de luz se estiró hacia el sur
export const Tormenta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const s = sacudida(t, T.fuerte, 16);
  const e = interpolate(t, [T.estiro - 0.2, T.sur + 0.3], [0, 1], { ...clamp });
  const cy = 770 + 160 * e;
  const rx = 150 + 170 * e;
  const ry = 45 + 115 * e;
  const u = (TAU * t) / CICLO;
  const pin = aparece(t, T.sur);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pero, T.chocar], [1, 1.08])} dx={s.dx} dy={s.dy}>
        <defs>
          <radialGradient id="globo" cx="40%" cy="30%">
            <stop offset="0%" stopColor="#3F8FE8" />
            <stop offset="75%" stopColor="#174A9A" />
            <stop offset="100%" stopColor="#0A2259" />
          </radialGradient>
          <clipPath id="globoclip">
            <circle cx={540} cy={1010} r={380} />
          </clipPath>
        </defs>
        <circle cx={540} cy={1010} r={420} fill={C.cyan} opacity={0.18} filter="url(#neblina)" />
        <circle cx={540} cy={1010} r={380} fill="url(#globo)" />
        <g clipPath="url(#globoclip)">
          <path d="M 300 800 Q 380 720 520 735 Q 640 745 700 800 Q 720 860 670 900 Q 640 960 600 990 Q 560 1030 530 1090 Q 510 1140 480 1165 Q 455 1135 440 1095 Q 395 1015 340 965 Q 285 905 300 800 Z"
            fill="#3FA36B" opacity={0.9} />
          <path d="M 440 1095 Q 480 1060 530 1090 Q 510 1140 480 1165 Q 455 1135 440 1095 Z" fill={C.yellow} opacity={0.35 * pin} />
          <g filter="url(#brillo-fuerte)">
            <ellipse cx={540} cy={cy} rx={rx + 18} ry={ry + 14} fill="none" stroke={ROJO} strokeWidth={26} opacity={0.55} />
            <ellipse cx={540} cy={cy} rx={rx} ry={ry} fill="none" stroke={VERDE} strokeWidth={16}
              strokeDasharray="60 14 30 10" strokeDashoffset={-u * 400} />
          </g>
        </g>
        <circle cx={540} cy={1010} r={380} fill="none" stroke={C.cyan} strokeWidth={4} opacity={0.5} filter="url(#brillo)" />
        <g opacity={pin} filter="url(#brillo)">
          <circle cx={485} cy={1112} r={14 + 6 * Math.sin(t * 8)} fill={C.yellow} />
        </g>
        <Texto x={485} y={1215} size={34} color={C.white} op={pin}>
          México
        </Texto>
        <Texto x={540} y={575} size={40} color={VERDE} op={aparece(t, T.anillo)}>
          anillo de luz
        </Texto>
        <Onda t={t} d={T.fuerte} x={540} y={cy} r={420} color={ROJO} />
      </Lienzo>
      <Flash t={t} d={T.fuerte} color={ROJO} />
    </>
  );
};

const NUCLEO = new Array(16).fill(0).map((_, i) => {
  const a = i * 2.399963;
  const r = 13 * Math.sqrt(i);
  return { x: Math.cos(a) * r, y: Math.sin(a) * r, p: i % 2 === 0 };
});

// G1. La partícula choca con un átomo de oxígeno: el electrón salta y, al volver, suelta luz
export const Choque: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const imp = T.chocar + 0.35;
  const llega = interpolate(t, [T.chocar - 0.4, imp], [0, 1], clamp);
  const salto = interpolate(t, [imp, imp + 0.3, T.brillar - 0.1, T.brillar], [0, 1, 1, 0], clamp);
  const foton = interpolate(t, [T.brillar, T.brillar + 0.6], [0, 1], clamp);
  const s = sacudida(t, imp, 10);
  const ang = t * 3.2;
  // electrón que salta: elipse interior (150x60) -> exterior (270x105)
  const ex = 540 + Math.cos(ang) * (150 + 120 * salto);
  const ey = 1000 + Math.sin(ang) * (60 + 45 * salto);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.chocar, T.verde], [1, 1.1])} dx={s.dx} dy={s.dy}>
        <circle cx={540} cy={1000} r={300} fill={VERDE} opacity={0.22 * foton * (1 - aparece(t, T.verde))} filter="url(#neblina)" />
        <ellipse cx={540} cy={1000} rx={150} ry={60} fill="none" stroke={C.wire} strokeWidth={3} />
        <ellipse cx={540} cy={1000} rx={270} ry={105} fill="none" stroke={C.cyan} strokeWidth={3}
          opacity={0.25 + 0.6 * salto} strokeDasharray="10 12" />
        <g filter="url(#brillo)">
          {NUCLEO.map((n, i) => (
            <circle key={i} cx={540 + n.x} cy={1000 + n.y} r={15} fill={n.p ? C.red : "#8C88A8"} />
          ))}
        </g>
        <g filter="url(#brillo)">
          <circle cx={540 + Math.cos(ang + Math.PI) * 150} cy={1000 + Math.sin(ang + Math.PI) * 60} r={10} fill={C.cyan} />
          <circle cx={ex} cy={ey} r={12} fill={salto > 0 ? C.yellow : C.cyan} />
        </g>
        {/* partícula del Sol que llega */}
        <g opacity={1 - aparece(t, imp + 0.1)} filter="url(#brillo)">
          <line x1={120 + 330 * llega - 90} y1={500 + 440 * llega - 120} x2={120 + 330 * llega} y2={500 + 440 * llega}
            stroke={C.yellow} strokeWidth={6} opacity={0.5} strokeLinecap="round" />
          <circle cx={120 + 330 * llega} cy={500 + 440 * llega} r={11} fill={C.yellow} />
        </g>
        <Onda t={t} d={imp} x={470} y={960} r={260} color={C.yellow} />
        <Particulas t={t} d={imp} x={470} y={960} n={36} semilla="imp" velocidad={500} gravedad={300} vida={0.7} tam={5} />
        <Texto x={540} y={790} size={32} color={C.yellow} op={salto}>
          electrón excitado
        </Texto>
        {/* fotón verde */}
        <path d={`M 560 990 ${new Array(24).fill(0).map((_, k) => `L ${560 + k * 18} ${990 - k * 14 + 22 * Math.sin(k * 1.2)}`).join(" ")}`}
          fill="none" stroke={VERDE} strokeWidth={8} pathLength={1} strokeDasharray={`${foton} 1`} filter="url(#brillo-fuerte)" />
        <Destello t={t} d={T.brillar} x={540} y={1000} tam={240} color={VERDE} />
        <Texto x={930} y={620} size={46} color={VERDE} op={aparece(t, T.brillar + 0.4)}>
          ¡luz!
        </Texto>
      </Lienzo>
      <Flash t={t} d={T.brillar} color={VERDE} />
    </>
  );
};

const ALT = (km: number) => 1480 - km * 3.07; // 0 km en y 1480, 300 km en y 559

// G2. Verde a unos 100 km y rojo por encima de 200
export const Alturas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.verde, T.como], [1, 1.06])}>
        <Cortina id="cv" t={t} y={ALT(95)} alto={300} abajo={VERDE} arriba={VERDE} op={aparece(t, T.verde)} x0={230} x1={1060} />
        <Cortina id="cr" t={t} y={ALT(205)} alto={300} abajo={ROJO} arriba={MAGENTA} op={aparece(t, T.rojo)} x0={230} x1={1060} fase={1.3} />
        <line x1={150} y1={1480} x2={150} y2={540} stroke={C.grey} strokeWidth={3} />
        {[0, 100, 200, 300].map((km) => (
          <g key={km}>
            <line x1={140} y1={ALT(km)} x2={170} y2={ALT(km)} stroke={C.grey} strokeWidth={3} />
            <Texto x={128} y={ALT(km) + 10} size={28} color={C.grey} anchor="end">
              {`${km}`}
            </Texto>
          </g>
        ))}
        <Texto x={150} y={515} size={26} color={C.grey}>
          km
        </Texto>
        <path d="M 0 1480 Q 260 1440 520 1470 Q 800 1500 1080 1460 L 1080 1600 L 0 1600 Z" fill="#0B0918" />
        <Texto x={640} y={ALT(95) + 70} size={40} color={VERDE} op={aparece(t, T.kilometros)}>
          verde · 100 km
        </Texto>
        <Texto x={640} y={500} size={40} color={ROJO} op={aparece(t, T.doscientos)}>
          rojo · +200 km
        </Texto>
        <Destello t={t} d={T.doscientos} x={860} y={ALT(270)} tam={120} color="#FFD0DA" />
      </Lienzo>
    </>
  );
};

// H. Como el rojo está tan alto, se ve desde mucho más lejos (la curvatura tapa el verde)
export const Lejos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const linea = interpolate(t, [T.alto - 0.3, T.alto + 0.6], [0, 1], clamp);
  const tapado = interpolate(t, [T.alto, T.alto + 0.6], [1, 0.25], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.como, T.porEso], [1, 1.05])}>
        <circle cx={540} cy={2400} r={1135} fill={C.cyan} opacity={0.18} filter="url(#neblina)" />
        <circle cx={540} cy={2400} r={1100} fill="#101C3E" stroke={C.cyan} strokeWidth={4} />
        <Cortina id="lv" t={t} y={1311} alto={160} abajo={VERDE} arriba={VERDE} op={tapado} x0={40} x1={330} />
        <Cortina id="lr" t={t} y={1101} alto={200} abajo={ROJO} arriba={MAGENTA} x0={40} x1={330} fase={0.8} />
        {/* observador en México */}
        <g>
          <circle cx={900} cy={1312} r={12} fill={C.white} />
          <line x1={900} y1={1324} x2={900} y2={1360} stroke={C.white} strokeWidth={8} strokeLinecap="round" />
        </g>
        <line x1={900} y1={1312} x2={40} y2={1013} stroke={C.yellow} strokeWidth={5} strokeDasharray="18 14"
          pathLength={1} opacity={linea} filter="url(#brillo)" />
        <Texto x={900} y={1440} size={34} color={C.white}>
          México
        </Texto>
        <Texto x={185} y={1440} size={34} color={C.white}>
          cerca del polo
        </Texto>
        <Texto x={260} y={860} size={34} color={ROJO} op={aparece(t, T.alto)}>
          rojo: se ve
        </Texto>
        <Texto x={560} y={1235} size={32} color={VERDE} op={aparece(t, T.alto + 0.3)}>
          verde: tapado
        </Texto>
        <Destello t={t} d={T.lejos} x={190} y={1000} tam={140} color="#FFD0DA" />
      </Lienzo>
    </>
  );
};

// I. Cierre: por eso, desde México, el cielo se puso rojo (vuelve a la imagen del inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const luz = interpolate(t, [T.porEso, T.cielo, T.fin, T.fin + 0.5], [1.3, 1.7, 1.7, 1.3], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.porEso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} luz={luz} />
    </Lienzo>
  );
};
