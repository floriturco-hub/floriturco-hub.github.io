import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas, Rayos } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/basurasol/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11).
export const T = {
  sol: 0.96, // sol
  mandar: 1.64, // Mandar
  basura: 2.16, // basura
  final: 4.58, // final
  facil: 7.16, // fácil
  sistema: 8.24, // sistema
  problema: 9.62, // problema
  tierra: 10.50, // Tierra
  viaja: 10.76, // viaja
  kilometros: 12.74, // kilómetros
  lanzas: 14.86, // lanzas
  lado: 16.54, // lado
  para: 17.08, // Para
  frenar: 18.56, // frenar
  vueltas: 22.22, // vueltas
  nosotros: 23.80, // nosotros
  frenar2: 24.70, // frenar
  cuesta: 26.46, // cuesta
  combustible: 27.62, // combustible
  cambio: 28.84, // cambio
  escapar: 29.50, // escapar
  basta: 30.70, // basta
  kilometros2: 32.24, // kilómetros
  llevamos: 34.36, // llevamos
  por: 35.14, // Por
  dificil: 37.06, // difícil
  fin: 37.82, // FIN
};

const ESTRELLAS = new Array(70).fill(0).map((_, i) => ({ x: random(`ex${i}`) * 1080, y: 420 + random(`ey${i}`) * 1100, r: 1 + random(`er${i}`) * 2.2 }));

const Estrellas: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    {ESTRELLAS.map((e, i) => (
      <circle key={i} cx={e.x} cy={e.y} r={e.r} fill="#FFFFFF" opacity={0.35 + 0.3 * Math.sin(t * 2 + i)} />
    ))}
  </g>
);

const Sol: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly t: number; readonly id: string }> = ({ x, y, r, t, id }) => (
  <g>
    <Rayos x={x} y={y} t={t} id={`ray${id}`} largo={r * 5} op={0.3} />
    <defs>
      <radialGradient id={`sol${id}`}>
        <stop offset="0%" stopColor="#FFF6C8" />
        <stop offset="55%" stopColor="#FFC23A" />
        <stop offset="100%" stopColor="#FF7A1A" />
      </radialGradient>
    </defs>
    <circle cx={x} cy={y} r={r * 1.5} fill="#FF9A2A" opacity={0.18} filter="url(#neblina)" />
    <circle cx={x} cy={y} r={r} fill={`url(#sol${id})`} filter="url(#brillo)" />
  </g>
);

const Tierra: React.FC<{ readonly x: number; readonly y: number; readonly r?: number }> = ({ x, y, r = 34 }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#2F7FE0" />
    <path d={`M ${x - r * 0.6} ${y - r * 0.3} q ${r * 0.4} ${-r * 0.5} ${r * 0.8} ${-r * 0.1} q ${-r * 0.1} ${r * 0.5} ${-r * 0.5} ${r * 0.7} Z`} fill="#3DBE6A" />
    <path d={`M ${x + r * 0.1} ${y + r * 0.3} q ${r * 0.5} ${-r * 0.2} ${r * 0.6} ${r * 0.3} q ${-r * 0.3} ${r * 0.3} ${-r * 0.6} ${-r * 0.3} Z`} fill="#3DBE6A" />
  </g>
);

// Bolsa de basura (plástico negro con nudo)
const Bolsa: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M -34 -10 Q -46 30 -24 44 Q 0 54 24 44 Q 46 30 34 -10 Q 20 -30 0 -30 Q -20 -30 -34 -10 Z" fill="#2B2F3A" stroke="#5A6070" strokeWidth={3} />
    <path d="M -10 -30 L -18 -48 M 10 -30 L 18 -48" stroke="#5A6070" strokeWidth={6} strokeLinecap="round" />
    <path d="M -20 0 Q -16 20 -6 30" stroke="#8890A0" strokeWidth={3} fill="none" opacity={0.6} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => {
  const u = (t % 2.6) / 2.6;
  return (
    <>
      <Estrellas t={t} />
      <Sol x={720} y={820} r={150} t={t} id="i" />
      <Bolsa x={260 + 300 * u} y={1300 - 380 * u} s={1.6} r={t * 40} />
      <Texto x={300} y={980} size={150} color={C.yellow} op={q}>
        ?
      </Texto>
    </>
  );
};

// A. Gancho: ¿por qué no lanzarla al Sol?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.mandar], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.yellow} />
    </>
  );
};

// B. Parece la solución perfecta + bucle abierto (es más fácil sacarla del sistema solar)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = interpolate(t, [T.basura, T.final], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mandar, T.problema], [1, 1.05])}>
        <Estrellas t={t} />
        <Sol x={760} y={820} r={150} t={t} id="b" />
        {[0, 1, 2].map((k) => (
          <Bolsa key={k} x={160 + 420 * p + k * 60} y={1340 - 400 * p - k * 90} s={1.1} r={t * 30 + k * 40} />
        ))}
        <Texto x={330} y={1440} size={36} color={"#3DFFA6"} op={aparece(t, T.basura + 0.6)}>
          ¿solución perfecta?
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.problema} texto="lo absurdo: al final" />
        <Texto x={540} y={1100} size={40} color={C.white} op={aparece(t, T.facil) * interpolate(t, [T.problema - 0.4, T.problema], [1, 0], clamp)}>
          más fácil: fuera del sistema solar
        </Texto>
      </Lienzo>
    </>
  );
};

const SX = 540;
const SY = 1000;
const RO = 360;

// C. La Tierra va a 30 km/s alrededor del Sol, y todo lo que lanzas lleva esa velocidad de lado
export const Lado: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const a = -Math.PI / 2 - 0.25 + (t - T.problema) * 0.18;
  const ex = SX + RO * Math.cos(a);
  const ey = SY + RO * Math.sin(a);
  const tx = -Math.sin(a);
  const ty = Math.cos(a);
  const lan = interpolate(t, [T.lanzas, T.lado + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.problema, T.para], [1, 1.05])}>
        <Estrellas t={t} />
        <circle cx={SX} cy={SY} r={RO} fill="none" stroke="#5FC8FF" strokeWidth={3} strokeDasharray="10 14" opacity={0.5} />
        <Sol x={SX} y={SY} r={90} t={t} id="l" />
        <Tierra x={ex} y={ey} />
        <Flecha x1={ex + tx * 50} y1={ey + ty * 50} x2={ex + tx * 230} y2={ey + ty * 230} color={C.cyan} op={aparece(t, T.viaja)} />
        <Cifra x={540} y={600} texto="30 km/s" sub="la Tierra alrededor del Sol" op={aparece(t, T.kilometros)} color={C.cyan} w={520} />
        {/* la bolsa sale hacia el Sol pero sigue de lado */}
        <g opacity={aparece(t, T.lanzas)}>
          <Bolsa x={ex + tx * 160 * lan - Math.cos(a) * 90 * lan} y={ey + ty * 160 * lan - Math.sin(a) * 90 * lan} s={0.8} r={t * 50} />
          <Flecha x1={ex - Math.cos(a) * 60} y1={ey - Math.sin(a) * 60} x2={ex - Math.cos(a) * 150} y2={ey - Math.sin(a) * 150} color={C.red} grosor={6} op={lan} />
        </g>
        <Texto x={540} y={1470} size={36} color={C.cyan} op={aparece(t, T.lado)}>
          todo lo que lanzas va de lado
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Para caer al Sol hay que frenar casi todo ese movimiento; si no, solo daría vueltas
export const Frenar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ex = SX;
  const ey = SY - RO;
  const v = interpolate(t, [T.frenar, T.frenar + 1.4], [1, 0.08], clamp);
  const orb = interpolate(t, [T.vueltas - 0.4, T.frenar2], [0, 1], clamp);
  const b = (t - T.vueltas) * 1.6;
  const bx = SX + 260 * Math.sin(b);
  const by = SY - 40 - 320 * Math.cos(b);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.para, T.frenar2], [1, 1.05])}>
        <Estrellas t={t} />
        <circle cx={SX} cy={SY} r={RO} fill="none" stroke="#5FC8FF" strokeWidth={3} strokeDasharray="10 14" opacity={0.4} />
        <Sol x={SX} y={SY} r={90} t={t} id="f" />
        <Tierra x={ex} y={ey} />
        <g opacity={1 - orb}>
          <Flecha x1={ex + 50} y1={ey} x2={ex + 50 + 300 * v} y2={ey} color={C.cyan} op={1} />
          <Texto x={ex + 210} y={ey - 50} size={34} color={C.red} op={aparece(t, T.frenar)}>
            frenar ~30 km/s
          </Texto>
          <Particulas t={t} d={T.frenar} x={ex + 60} y={ey} n={40} semilla="fr" angulo={0} apertura={40} velocidad={500} gravedad={0} vida={0.5} duracion={1.4} colores={["#FFB04A", "#FF6A3D"]} />
        </g>
        <g opacity={orb}>
          <ellipse cx={SX} cy={SY - 40} rx={260} ry={320} fill="none" stroke={C.orange} strokeWidth={4} strokeDasharray="14 12" />
          <Bolsa x={bx} y={by} s={0.9} r={t * 60} />
          <Texto x={540} y={1470} size={36} color={C.orange} op={aparece(t, T.vueltas)}>
            si no, da vueltas como nosotros
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// E. Frenar 30 km/s cuesta muchísimo combustible
export const Combustible: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const n = Math.min(9, Math.floor(interpolate(t, [T.cuesta, T.combustible + 0.4], [1, 9.99], clamp)));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.frenar2, T.cambio], [1, 1.05])}>
        <Estrellas t={t} />
        <Cifra x={540} y={620} texto="−30 km/s" sub="para caer al Sol" op={aparece(t, T.frenar2)} color={C.red} w={480} />
        {/* cohete con tanques apilados */}
        <g transform="translate(540 1440)">
          {new Array(n).fill(0).map((_, i) => (
            <g key={i} opacity={aparece(t, T.cuesta + i * 0.12)}>
              <rect x={-150 + (i % 3) * 100} y={-120 - Math.floor(i / 3) * 140} width={90} height={130} rx={18} fill="#D8DCE6" stroke="#8890A0" strokeWidth={4} />
              <rect x={-150 + (i % 3) * 100} y={-80 - Math.floor(i / 3) * 140} width={90} height={22} fill={C.red} />
            </g>
          ))}
          <path d="M -40 -560 Q 0 -660 40 -560 L 40 -440 L -40 -440 Z" fill="#F2F4F8" opacity={aparece(t, T.cuesta)} />
          <Bolsa x={0} y={-520} s={0.6} />
        </g>
        <Texto x={540} y={830} size={40} color={C.yellow} op={aparece(t, T.combustible)}>
          muchísimo combustible
        </Texto>
      </Lienzo>
    </>
  );
};

// F. Para escapar del sistema solar basta con sumar unos 12 km/s
export const Escapar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sal = interpolate(t, [T.escapar, T.llevamos + 0.6], [0, 1], clamp);
  const bx = 540 + 460 * sal;
  const by = 1100 - 560 * sal * sal;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cambio, T.por], [1, 1.05])}>
        <Estrellas t={t} />
        {[90, 170, 250, 330].map((r, i) => (
          <circle key={i} cx={360} cy={1150} r={r} fill="none" stroke="#5FC8FF" strokeWidth={2} strokeDasharray="8 12" opacity={0.35} />
        ))}
        <Sol x={360} y={1150} r={46} t={t} id="e" />
        <Tierra x={360 + 250} y={1150 - 10} r={18} />
        <path d={`M 610 1140 Q 900 1100 1000 540`} fill="none" stroke={"#3DFFA6"} strokeWidth={5} strokeDasharray="16 12" opacity={aparece(t, T.escapar)} filter="url(#brillo)" />
        <Bolsa x={bx} y={by} s={0.9} r={t * 40} />
        {/* comparación */}
        <g opacity={aparece(t, T.basta)}>
          <rect x={90} y={560} width={520 * 1} height={40} rx={20} fill={C.red} opacity={0.9} />
          <Texto x={100} y={540} size={30} color={C.white} anchor="start">
            al Sol: frenar 30 km/s
          </Texto>
          <rect x={90} y={680} width={520 * 0.4} height={40} rx={20} fill="#3DFFA6" opacity={aparece(t, T.kilometros2)} />
          <Texto x={100} y={660} size={30} color={C.white} anchor="start" op={aparece(t, T.kilometros2)}>
            escapar: sumar 12 km/s
          </Texto>
          <Visto x={360} y={700} s={40} op={aparece(t, T.llevamos)} />
        </g>
      </Lienzo>
      <Onda t={t} d={T.escapar} x={610} y={1140} r={160} color="#3DFFA6" />
    </>
  );
};

// G. Cierre: llegar al Sol es de lo más difícil que hay (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.por, T.fin + 0.5], [1, 1.12])}>
        <Inicio t={t} q={0} />
      </Lienzo>
      <Destello t={t} d={T.por} x={720} y={820} tam={120} color="#FFE9A8" />
    </>
  );
};
