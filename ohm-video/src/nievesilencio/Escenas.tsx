import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cruz } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/nievesilencio/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). La nieve fresca es muy porosa (~90 % aire) y absorbe el sonido como una espuma acústica;
// compactada o helada, se vuelve reflectante.
export const T = {
  nevada: 2.76, // nevada
  raro: 5.31, // raro
  final: 6.25, // final
  aire: 10.47, // aire
  huecos: 13.31, // huecos
  sonido: 14.84, // sonido
  rebota: 16.36, // rebota
  espuma: 21.05, // espuma
  ecos: 24.14, // ecos
  autos: 26.84, // autos
  yp: 28.80, // ¿Y
  compacta: 30.84, // compacta
  lisa: 33.89, // lisa
  lejos: 36.29, // lejos
  eso: 37.09, // eso
  fin: 38.69, // FIN
};

const NOCHE = "#2A3450";

const Copos: React.FC<{ readonly t: number; readonly op?: number }> = ({ t, op = 1 }) => (
  <g opacity={op}>
    {Array.from({ length: 34 }, (_, i) => (
      <circle key={i} cx={((i * 113 + 20 * Math.sin(t + i)) % 1160) - 40} cy={570 + ((t * 70 + i * 67) % 900)} r={4 + (i % 3) * 2} fill="#FFFFFF" opacity={0.85} />
    ))}
  </g>
);

// Calle nevada con casas y farolas
const Calle: React.FC<{ readonly t: number }> = ({ t }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <rect x={40 + i * 360} y={900} width={280} height={360} fill="#4A3A4A" />
        <path d={`M ${20 + i * 360} 900 L ${180 + i * 360} 790 L ${340 + i * 360} 900 Z`} fill="#F0F4FA" />
        <rect x={130 + i * 360} y={1000} width={70} height={70} fill="#F8C848" opacity={0.8} />
      </g>
    ))}
    <rect x={-60} y={1260} width={1200} height={260} fill="#F0F4FA" />
    <Copos t={t} />
  </>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Calle t={t} />
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué la nieve hace silencio?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.nevada], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Tras una nevada, la calle queda en un silencio casi raro + bucle abierto (cuándo pasa lo contrario)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.nevada, T.aire], [1, 1.05])}>
      <Calle t={t} />
      <Tarjeta x={190} y={1340} w={700} h={100} op={aparece(t, T.raro)}>
        <Texto x={540} y={1406} size={42} color={C.cyan}>
          un silencio casi raro
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.aire} texto="cuándo pasa lo contrario: al final" />
    </Lienzo>
  );
};

// C. La nieve fresca es casi todo aire: millones de huecos donde el sonido rebota entre cristales y pierde energía
export const Huecos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = interpolate(t, [T.rebota - 0.3, T.espuma], [0, 1], clamp);
  const pts = [
    [100, 760], [380, 980], [240, 1180], [560, 1080], [460, 1320], [760, 1200], [660, 1420], [940, 1300],
  ];
  const k = Math.min(pts.length - 1, Math.floor(p * (pts.length - 1)));
  const f = p * (pts.length - 1) - k;
  const x = pts[k][0] + (pts[Math.min(k + 1, pts.length - 1)][0] - pts[k][0]) * f;
  const y = pts[k][1] + (pts[Math.min(k + 1, pts.length - 1)][1] - pts[k][1]) * f;
  return (
    <Lienzo zoom={interpolate(t, [T.aire, T.espuma], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#1A2238" />
      {Array.from({ length: 26 }, (_, i) => {
        const cx = 80 + ((i * 167) % 960);
        const cy = 760 + ((i * 113) % 700);
        return (
          <g key={i} opacity={aparece(t, T.aire + i * 0.03)} transform={`translate(${cx} ${cy}) rotate(${i * 17})`}>
            {[0, 60, 120].map((a) => (
              <line key={a} x1={-40} y1={0} x2={40} y2={0} stroke="#E8F4FF" strokeWidth={8} transform={`rotate(${a})`} />
            ))}
          </g>
        );
      })}
      <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.aire)}>
        casi todo aire
      </Texto>
      <g opacity={aparece(t, T.sonido)}>
        <polyline points={pts.slice(0, k + 1).map((q) => q.join(",")).join(" ") + ` ${x},${y}`} stroke={C.yellow} strokeWidth={6} fill="none" opacity={0.7} />
        <circle cx={x} cy={y} r={22 * (1 - 0.8 * p)} fill={C.yellow} />
      </g>
      <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.rebota + 1)}>
        <Texto x={540} y={1466} size={40} color={C.yellow}>
          rebota y pierde energía
        </Texto>
      </Tarjeta>
    </Lienzo>
  );
};

// D. Como la espuma de un estudio de grabación: se traga los ecos; además hay menos autos y gente
export const Espuma: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.espuma, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#2A2A3A" />
        <g opacity={aparece(t, T.espuma) * (1 - aparece(t, T.autos))}>
          {Array.from({ length: 6 }, (_, c) =>
            Array.from({ length: 5 }, (_, r) => (
              <path key={`${c}-${r}`} d={`M ${120 + c * 140} ${780 + r * 120} l 70 50 l -70 50 l -70 -50 Z`} fill={(c + r) % 2 ? "#4A4A5A" : "#3A3A4A"} transform={`translate(70 0)`} />
            )),
          )}
          <Texto x={540} y={1440} size={40} color={C.cyan} op={aparece(t, T.ecos)}>
            se traga los ecos
          </Texto>
        </g>
        <g opacity={aparece(t, T.autos)}>
          <rect x={-60} y={1260} width={1200} height={260} fill="#F0F4FA" />
          <g transform="translate(540 1180)">
            <rect x={-160} y={-60} width={320} height={90} rx={20} fill={C.red} />
            <circle cx={-90} cy={40} r={30} fill="#1A1A1A" />
            <circle cx={90} cy={40} r={30} fill="#1A1A1A" />
          </g>
          <Cruz x={540} y={1140} s={90} />
          <Texto x={540} y={940} size={42} color={C.white}>
            menos autos y gente
          </Texto>
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.espuma)}>
          como un estudio de grabación
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.ecos} x={540} y={1080} tam={100} color={C.cyan} />
    </>
  );
};

// E. ¿Y lo contrario? Nieve compactada o helada: dura y lisa; el sonido rebota y viaja más lejos
export const Contrario: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const lejos = aparece(t, T.lejos);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
        <rect x={-60} y={1260} width={1200} height={260} fill={aparece(t, T.compacta) > 0.5 ? "#B8D8F0" : "#F0F4FA"} />
        <rect x={-60} y={1260} width={1200} height={14} fill="#FFFFFF" opacity={aparece(t, T.lisa)} />
        {[0, 1, 2, 3].map((i) => {
          const f = ((t - T.lisa) * 0.5 + i * 0.25) % 1;
          return <path key={i} d={`M ${100 + f * 900} 1240 q 40 ${-60 - 30 * f} 80 0`} stroke={C.yellow} strokeWidth={6} fill="none" opacity={aparece(t, T.lisa) * (1 - f * (1 - lejos))} />;
        })}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          ¿y lo contrario?
        </Texto>
        <Tarjeta x={140} y={760} w={800} h={100} op={aparece(t, T.compacta)}>
          <Texto x={540} y={826} size={40} color={C.cyan}>
            compactada o helada
          </Texto>
        </Tarjeta>
        <Tarjeta x={190} y={1360} w={700} h={100} op={lejos}>
          <Texto x={540} y={1426} size={40} color={C.yellow}>
            el sonido llega más lejos
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.lejos} x={540} y={1200} r={400} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso la nieve hace silencio (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
