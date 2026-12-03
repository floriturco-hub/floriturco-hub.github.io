import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/coposseis/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). El hielo Ih tiene red hexagonal; las esquinas del prisma crecen más rápido y forman seis
// brazos que viven las mismas condiciones; Wilson Bentley fotografió el primer copo en 1885 (Vermont).
export const T = {
  distinto: 3.13, // distinto
  final: 6.40, // final
  congelarse: 8.87, // congelarse
  anillos: 12.14, // anillos
  panal: 13.60, // panal
  hexagonal: 15.82, // hexagonal
  esquinas: 18.33, // esquinas
  vapor: 19.20, // vapor
  temperatura: 23.78, // temperatura
  iguales: 26.18, // iguales
  camino: 28.44, // camino
  identicos: 29.96, // idénticos
  yp: 30.98, // ¿Y
  bentley: 35.20, // Bentley
  eso: 36.91, // eso
  fin: 38.91, // FIN
};

const FONDO = "#10203A";
const HIELO = "#E8F4FF";

// Copo de seis brazos; `g` 0..1 crecimiento; `v` variación de ramas; `r` radio
const Copo: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly g?: number; readonly v?: number; readonly giro?: number; readonly op?: number }> = ({
  x, y, r, g = 1, v = 0, giro = 0, op = 1,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${giro})`} opacity={op}>
    <polygon points={Array.from({ length: 6 }, (_, i) => `${Math.cos((i * Math.PI) / 3) * r * 0.16},${Math.sin((i * Math.PI) / 3) * r * 0.16}`).join(" ")} fill={HIELO} />
    {Array.from({ length: 6 }, (_, i) => (
      <g key={i} transform={`rotate(${i * 60})`}>
        <line x1={0} y1={0} x2={r * g} y2={0} stroke={HIELO} strokeWidth={r * 0.06} strokeLinecap="round" />
        {[0.45, 0.7].map((f, j) => (
          <g key={f} opacity={g > f ? 1 : 0}>
            <line x1={r * f} y1={0} x2={r * f + r * (0.2 + 0.1 * Math.sin(v + j))} y2={-r * (0.2 + 0.1 * Math.sin(v + j))} stroke={HIELO} strokeWidth={r * 0.04} strokeLinecap="round" />
            <line x1={r * f} y1={0} x2={r * f + r * (0.2 + 0.1 * Math.sin(v + j))} y2={r * (0.2 + 0.1 * Math.sin(v + j))} stroke={HIELO} strokeWidth={r * 0.04} strokeLinecap="round" />
          </g>
        ))}
      </g>
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Copo x={540} y={1100} r={300} giro={t * 6} />
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué los copos tienen seis puntas?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.distinto], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Cada copo es distinto, pero casi todos tienen seis brazos + bucle abierto (quién fotografió el primero)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.distinto, T.congelarse], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      {[0, 1, 2, 3].map((i) => (
        <Copo key={i} x={260 + (i % 2) * 560} y={860 + Math.floor(i / 2) * 400} r={150} v={i * 1.7} giro={t * 8 + i * 20} op={aparece(t, T.distinto + i * 0.3)} />
      ))}
      <Texto x={540} y={1060} size={52} color={C.yellow} op={aparece(t, T.distinto + 1.4)}>
        6
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.congelarse} texto="quién fotografió el primero: al final" />
    </Lienzo>
  );
};

// C. Al congelarse, las moléculas de agua forman anillos de seis, como un panal: el cristal nace hexagonal
export const Hexagono: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const hex = (cx: number, cy: number, r: number) => Array.from({ length: 6 }, (_, i) => `${cx + Math.cos((i * Math.PI) / 3 + Math.PI / 6) * r},${cy + Math.sin((i * Math.PI) / 3 + Math.PI / 6) * r}`).join(" ");
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.congelarse, T.esquinas], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {Array.from({ length: 6 }, (_, i) => {
          const a = (i * Math.PI) / 3 + Math.PI / 6;
          const r = interpolate(t, [T.congelarse, T.anillos + 0.5], [360, 180], clamp);
          const x = 540 + Math.cos(a) * r;
          const y = 1060 + Math.sin(a) * r;
          return (
            <g key={i} opacity={aparece(t, T.congelarse) * (1 - aparece(t, T.hexagonal))}>
              <circle cx={x} cy={y} r={34} fill={C.red} />
              <circle cx={x - 30} cy={y + 24} r={16} fill={HIELO} />
              <circle cx={x + 30} cy={y + 24} r={16} fill={HIELO} />
            </g>
          );
        })}
        <polygon points={hex(540, 1060, 180)} fill="none" stroke={C.cyan} strokeWidth={6} opacity={aparece(t, T.anillos) * (1 - aparece(t, T.hexagonal))} />
        <g opacity={aparece(t, T.panal) * (1 - aparece(t, T.hexagonal))}>
          {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([dx, dy]) => (
            <polygon key={`${dx}${dy}`} points={hex(540 + dx * 160, 1060 + dy * 280, 90)} fill="#F8C848" fillOpacity={0.25} stroke={C.yellow} strokeWidth={4} />
          ))}
        </g>
        <polygon points={hex(540, 1060, 200)} fill={HIELO} fillOpacity={0.85} opacity={aparece(t, T.hexagonal)} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.congelarse)}>
          anillos de seis moléculas
        </Texto>
        <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.hexagonal)}>
          <Texto x={540} y={1446} size={42} color={C.yellow}>
            nace hexagonal
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.hexagonal} x={540} y={1060} tam={120} color={C.white} />
    </>
  );
};

// D. Las seis esquinas atrapan vapor y crecen en brazos; viven las mismas condiciones y crecen iguales; cada copo cae por un camino distinto
export const Crece: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const g = interpolate(t, [T.esquinas, T.iguales], [0.15, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.esquinas, T.yp], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <g opacity={1 - aparece(t, T.camino)}>
        <Copo x={540} y={1060} r={330} g={g} v={1} />
        {Array.from({ length: 10 }, (_, i) => {
          const a = (i / 10) * Math.PI * 2 + t;
          return <circle key={i} cx={540 + Math.cos(a) * (420 - ((t * 80 + i * 30) % 200))} cy={1060 + Math.sin(a) * (420 - ((t * 80 + i * 30) % 200))} r={6} fill="#7FD0FF" opacity={aparece(t, T.vapor)} />;
        })}
        <Tarjeta x={140} y={1400} w={800} h={100} op={aparece(t, T.temperatura)}>
          <Texto x={540} y={1466} size={38} color={C.yellow}>
            misma temperatura y humedad
          </Texto>
        </Tarjeta>
      </g>
      <g opacity={aparece(t, T.camino)}>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <path d={`M ${240 + i * 300} 760 Q ${200 + i * 300 + 120 * Math.sin(i * 2)} 1000 ${240 + i * 300} 1200`} stroke={C.grey} strokeWidth={4} strokeDasharray="12 10" fill="none" />
            <Copo x={240 + i * 300} y={1260} r={110} v={i * 2.3} />
          </g>
        ))}
        <Texto x={540} y={1450} size={40} color={C.cyan} op={aparece(t, T.identicos)}>
          no hay dos idénticos
        </Texto>
      </g>
      <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.esquinas)}>
        las esquinas crecen en brazos
      </Texto>
    </Lienzo>
  );
};

// E. ¿Y el primero? En 1885, el granjero Wilson Bentley lo fotografió
export const Bentley: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#2A2420" />
        <g transform="translate(540 1120)">
          <rect x={-300} y={-260} width={600} height={500} fill="#E8E0D0" />
          <rect x={-270} y={-230} width={540} height={400} fill="#1A1A1A" />
          <Copo x={0} y={-30} r={170} v={2} op={aparece(t, T.bentley)} />
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          ¿y el primero?
        </Texto>
        <Cifra x={540} y={840} texto="1885" sub="Wilson Bentley" op={aparece(t, T.bentley - 0.8)} w={460} />
      </Lienzo>
      <Destello t={t} d={T.bentley} x={540} y={1090} tam={160} color={C.white} />
      <Onda t={t} d={T.bentley} x={540} y={1090} r={300} color={C.white} />
    </>
  );
};

// F. Cierre: por eso los copos tienen seis puntas (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
