import { interpolate } from "remotion";
import { Destello, Onda, Particulas, Rayos } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/solapaga/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11).
export const T = {
  apaga: 0.68, // apaga
  imagina: 1.50, // Imagina
  desaparece: 2.02, // desaparece
  final: 3.54, // final
  enterarte: 5.46, // enterarte
  luz: 6.68, // luz
  minutos: 8.22, // minutos
  llegar: 9.88, // llegar
  tiempo: 12.12, // tiempo
  normal: 13.72, // normal
  nada: 14.86, // nada
  gravedad: 15.66, // gravedad
  velocidad: 17.12, // velocidad
  girando: 19.46, // girando
  minutos2: 22.06, // minutos
  despues: 22.98, // Después
  luna: 25.30, // Luna
  disparada: 26.82, // disparada
  recta: 27.64, // recta
  superficie: 28.56, // superficie
  semana: 31.04, // semana
  cero: 33.10, // cero
  cuanto: 33.84, // Cuánto
  minutos3: 35.78, // minutos
  fin: 37.20, // FIN
};

const SX = 220;
const SY = 1000;
const RO = 640;

const Sol: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly t: number; readonly op?: number; readonly id: string }> = ({ x, y, r, t, op = 1, id }) => (
  <g opacity={op}>
    <Rayos x={x} y={y} t={t} id={`ra${id}`} largo={r * 5} op={0.3} />
    <circle cx={x} cy={y} r={r * 1.5} fill="#FF9A2A" opacity={0.18} filter="url(#neblina)" />
    <circle cx={x} cy={y} r={r} fill="#FFC23A" filter="url(#brillo)" />
  </g>
);

// Tierra con lado de día (luz = 0..1)
const Tierra: React.FC<{ readonly x: number; readonly y: number; readonly r?: number; readonly luz?: number; readonly hielo?: number }> = ({ x, y, r = 60, luz = 1, hielo = 0 }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#2F7FE0" />
    <ellipse cx={x - r * 0.2} cy={y - r * 0.2} rx={r * 0.4} ry={r * 0.3} fill="#3DBE6A" />
    <ellipse cx={x + r * 0.3} cy={y + r * 0.3} rx={r * 0.3} ry={r * 0.2} fill="#3DBE6A" />
    <circle cx={x} cy={y} r={r} fill="#E6F7FF" opacity={hielo * 0.8} />
    <path d={`M ${x} ${y - r} A ${r} ${r} 0 0 1 ${x} ${y + r} A ${r * 0.3} ${r} 0 0 0 ${x} ${y - r} Z`} fill="#05030F" opacity={0.55} />
    <circle cx={x} cy={y} r={r} fill="#05030F" opacity={(1 - luz) * 0.75} />
  </g>
);

const Reloj820: React.FC<{ readonly x: number; readonly y: number; readonly seg: number; readonly op?: number }> = ({ x, y, seg, op = 1 }) => {
  const m = Math.floor(seg / 60);
  const s = Math.floor(seg % 60);
  return (
    <g opacity={op}>
      <rect x={x - 200} y={y - 80} width={400} height={130} rx={24} fill={C.card} stroke={C.cardBorder} strokeWidth={2} />
      <text x={x} y={y + 22} textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontWeight={800} fontSize={96} fill={C.yellow}>
        {`${m}:${String(s).padStart(2, "0")}`}
      </text>
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Sol x={SX} y={SY} r={120} t={t} op={0.6 + 0.4 * Math.abs(Math.sin(t * 1.5))} id="i" />
    <Tierra x={SX + RO} y={SY} r={70} />
    <Texto x={700} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿y si el Sol se apaga?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.imagina], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#FFC23A" />
    </>
  );
};

// B. Imagina que desaparece de golpe + bucle abierto (cuánto tardarías en enterarte)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sol = 1 - interpolate(t, [T.desaparece, T.desaparece + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.imagina, T.luz], [1, 1.05])}>
        <Sol x={SX} y={SY} r={120 * (0.3 + 0.7 * sol)} t={t} op={sol} id="b" />
        <Tierra x={SX + RO} y={SY} r={70} />
        <BucleAbierto t={t} d={T.final} hasta={T.luz} texto="cuánto tardarías en enterarte: al final" />
      </Lienzo>
      <Flash t={t} d={T.desaparece} color={C.white} />
      <Particulas t={t} d={T.desaparece} x={SX} y={SY} n={60} semilla="sol" velocidad={500} gravedad={0} vida={0.8} duracion={0.15} colores={["#FFC23A", "#FFFFFF"]} />
    </>
  );
};

// C. La luz tarda 8 min 20 s en llegar: seguirías viendo un cielo normal
export const Luz: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = interpolate(t, [T.luz, T.gravedad], [0, 1], clamp);
  const seg = Math.min(500, p * 500);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.luz, T.gravedad], [1, 1.04])}>
        <circle cx={SX} cy={SY} r={40} fill="none" stroke="#5A5478" strokeWidth={4} strokeDasharray="8 8" />
        {/* último frente de luz viajando hacia la Tierra */}
        <rect x={SX + 40} y={SY - 70} width={(RO - 110) * (1 - p)} height={140} fill="#FFE9A8" opacity={0.25} transform={`translate(${(RO - 110) * p} 0)`} />
        <Tierra x={SX + RO} y={SY} r={70} luz={1} />
        <Reloj820 x={540} y={760} seg={seg} op={aparece(t, T.minutos - 0.3)} />
        <Texto x={540} y={1300} size={40} color={C.white} op={aparece(t, T.normal)}>
          cielo normal, sin notar nada
        </Texto>
      </Lienzo>
    </>
  );
};

// D. La gravedad también viaja a la velocidad de la luz: la Tierra sigue girando esos minutos
export const Gravedad: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const a = (t - T.gravedad) * 0.25;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.gravedad, T.despues], [1, 1.04])}>
        <circle cx={SX} cy={SY} r={RO} fill="none" stroke="#5FC8FF" strokeWidth={3} strokeDasharray="10 14" opacity={0.4} />
        {[0, 1, 2].map((k) => {
          const u = ((t - T.gravedad) * 0.4 + k / 3) % 1;
          return <circle key={k} cx={SX} cy={SY} r={60 + u * RO} fill="none" stroke={C.purpleLight} strokeWidth={6 * (1 - u)} opacity={(1 - u) * aparece(t, T.velocidad)} />;
        })}
        <Tierra x={SX + RO * Math.cos(a)} y={SY - RO * Math.sin(a)} r={60} />
        <Texto x={600} y={620} size={40} color={C.purpleLight} op={aparece(t, T.gravedad)}>
          la gravedad viaja a la velocidad de la luz
        </Texto>
        <Texto x={600} y={1460} size={36} color={C.white} op={aparece(t, T.girando)}>
          la Tierra sigue girando
        </Texto>
      </Lienzo>
    </>
  );
};

// E. Después todo se apaga, también la Luna, y la Tierra sale disparada en línea recta
export const Despues: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sale = interpolate(t, [T.disparada - 0.3, T.recta + 1], [0, 1], clamp);
  const ex = 760 + 260 * sale;
  const ey = 900 - 520 * sale;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.despues, T.superficie], [1, 1.04])}>
        <path d={`M ${SX + RO * 0.85} ${SY - RO * 0.5} L 1100 260`} stroke="#5FC8FF" strokeWidth={4} strokeDasharray="14 12" opacity={aparece(t, T.disparada) * 0.6} />
        <Tierra x={ex} y={ey} r={60} luz={1 - aparece(t, T.despues)} />
        <g opacity={aparece(t, T.luna)}>
          <circle cx={ex + 110} cy={ey + 40} r={22} fill="#F2F0E0" opacity={1 - aparece(t, T.luna + 0.3) * 0.85} />
          <Texto x={ex + 110} y={ey + 100} size={30} color={C.grey}>
            Luna
          </Texto>
        </g>
        <Texto x={540} y={1300} size={40} color={C.white} op={aparece(t, T.despues)}>
          todo se apaga
        </Texto>
        <Flecha x1={700} y1={1000} x2={900} y2={760} color={C.cyan} op={aparece(t, T.recta)} />
        <Texto x={540} y={1380} size={36} color={C.cyan} op={aparece(t, T.recta)}>
          sale disparada en línea recta
        </Texto>
      </Lienzo>
    </>
  );
};

// F. La superficie se enfría: en una semana, la temperatura media bajo cero
export const Frio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.superficie, T.cero + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.superficie, T.cuanto], [1, 1.05])}>
        <Tierra x={760} y={1000} r={180} luz={0} hielo={k} />
        <g transform="translate(260 1000)">
          <rect x={-30} y={-280} width={60} height={440} rx={30} fill="#E9EEF5" />
          <rect x={-18} y={-260 + 300 * k} width={36} height={400 - 300 * k} rx={18} fill={k > 0.6 ? "#5FC8FF" : C.red} />
          <circle cx={0} cy={180} r={56} fill={k > 0.6 ? "#5FC8FF" : C.red} />
          <line x1={-60} y1={-40} x2={60} y2={-40} stroke={C.white} strokeWidth={4} />
          <Texto x={110} y={-30} size={32} color={C.white} anchor="start">
            0 °C
          </Texto>
        </g>
        <Cifra x={540} y={720} texto="1 semana" sub="bajo cero" op={aparece(t, T.semana - 0.3)} color="#BFE8FF" w={460} />
      </Lienzo>
      <Particulas t={t} d={T.cero} x={760} y={900} n={40} semilla="hel" velocidad={240} gravedad={60} vida={1.2} duracion={0.6} tam={5} colores={["#FFFFFF", "#BFE8FF"]} />
    </>
  );
};

// G. Cierre: ¿cuánto tardarías en enterarte? 8 minutos y 20 segundos (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cuanto, T.fin + 0.5], [1, 1.12])}>
        <Inicio t={t} q={0} />
        <Reloj820 x={540} y={1400} seg={500} op={aparece(t, T.minutos3 - 0.3)} />
      </Lienzo>
      <Destello t={t} d={T.minutos3} x={700} y={1330} tam={90} color={C.yellow} />
      <Onda t={t} d={T.minutos3} x={540} y={1380} r={240} color={C.yellow} />
    </>
  );
};
