import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/lunadesaparece/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11).
export const T = {
  luna: 0.90, // Luna
  imagina: 1.54, // Imagina
  esfuma: 2.80, // esfuma
  final: 4.12, // final
  primero: 6.78, // primero
  mareas: 7.58, // mareas
  provoca: 9.06, // provoca
  sol: 10.84, // Sol
  mitad: 12.76, // mitad
  animales: 13.68, // animales
  ritmo: 15.38, // ritmo
  largo: 17.76, // largo
  eje: 18.70, // eje
  tambalearia: 19.50, // tambalearía
  estable: 21.56, // estable
  millones: 22.88, // millones
  estaciones: 24.04, // estaciones
  dias: 26.82, // días
  alargarse: 28.50, // alargarse
  noches2: 29.64, // noches
  oscuras: 31.30, // oscuras
  brillante: 32.72, // brillante
  eso: 35.34, // Eso
  fin: 37.28, // FIN
};

const LUNA = "#E8E4D0";

const Luna: React.FC<{ readonly x: number; readonly y: number; readonly r?: number; readonly op?: number }> = ({ x, y, r = 80, op = 1 }) => (
  <g opacity={op}>
    <circle cx={x} cy={y} r={r} fill={LUNA} filter="url(#brillo)" />
    <circle cx={x - r * 0.3} cy={y - r * 0.2} r={r * 0.18} fill="#C8C4B0" />
    <circle cx={x + r * 0.35} cy={y + r * 0.25} r={r * 0.12} fill="#C8C4B0" />
  </g>
);

const Tierra: React.FC<{ readonly x: number; readonly y: number; readonly r?: number; readonly incl?: number }> = ({ x, y, r = 150, incl = 23 }) => (
  <g transform={`translate(${x} ${y}) rotate(${incl})`}>
    <circle r={r} fill="#2F7FE0" />
    <ellipse cx={-r * 0.3} cy={-r * 0.2} rx={r * 0.4} ry={r * 0.25} fill="#3DBE6A" />
    <ellipse cx={r * 0.35} cy={r * 0.3} rx={r * 0.3} ry={r * 0.2} fill="#3DBE6A" />
    <line x1={0} y1={-r - 60} x2={0} y2={r + 60} stroke={C.white} strokeWidth={5} strokeDasharray="14 10" />
  </g>
);

const Estrellas: React.FC<{ readonly t: number; readonly n?: number; readonly op?: number }> = ({ t, n = 50, op = 1 }) => (
  <g opacity={op}>
    {new Array(n).fill(0).map((_, i) => (
      <circle key={i} cx={random(`sx${i}`) * 1080} cy={580 + random(`sy${i}`) * 700} r={2 + random(`sr${i}`) * 3} fill="#FFFFFF" opacity={0.5 + 0.5 * Math.sin(t * 2 + i)} />
    ))}
  </g>
);

const Mar: React.FC<{ readonly t: number; readonly nivel?: number }> = ({ t, nivel = 0 }) => (
  <g>
    <path d={`M -60 ${1260 - nivel} Q 270 ${1240 - nivel + 10 * Math.sin(t * 2)} 540 ${1260 - nivel} T 1140 ${1260 - nivel} L 1140 1520 L -60 1520 Z`} fill="#1E4A80" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Estrellas t={t} />
    <Luna x={540} y={880} r={130} />
    <Mar t={t} />
    <Texto x={860} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿y si desaparece la Luna?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.imagina], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={LUNA} />
    </>
  );
};

// B. Imagina que se esfuma de golpe + bucle abierto (tus noches)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const se = 1 - aparece(t, T.esfuma);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.imagina, T.primero], [1, 1.05])}>
        <Estrellas t={t} />
        <Luna x={540} y={880} r={130 * (0.6 + 0.4 * se)} op={se} />
        <Mar t={t} />
        <BucleAbierto t={t} d={T.final} hasta={T.primero} texto="qué les pasaría a tus noches: al final" />
      </Lienzo>
      <Particulas t={t} d={T.esfuma} x={540} y={880} n={40} semilla="lu" velocidad={400} gravedad={0} vida={1} duracion={0.3} colores={[LUNA, "#FFFFFF"]} />
      <Destello t={t} d={T.esfuma} x={540} y={880} tam={140} color={LUNA} />
    </>
  );
};

// C. Las mareas: casi todas las provoca la Luna; las del Sol son menos de la mitad
export const Mareas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sinLuna = interpolate(t, [T.sol - 0.3, T.sol + 0.6], [0, 1], clamp);
  const b = 70 * (1 - 0.55 * sinLuna);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.primero, T.animales], [1, 1.05])}>
        <ellipse cx={420} cy={1000} rx={170 + b} ry={170} fill="#3A8FD8" opacity={0.5} />
        <Tierra x={420} y={1000} r={160} incl={0} />
        <Luna x={880} y={1000} r={60} op={1 - sinLuna} />
        <g opacity={aparece(t, T.mitad - 0.3)}>
          <rect x={200} y={1260} width={600} height={30} rx={15} fill="#2A2640" />
          <rect x={200} y={1260} width={600} height={30} rx={15} fill={LUNA} opacity={0.4} />
          <rect x={200} y={1320} width={270} height={30} rx={15} fill={C.yellow} />
          <Texto x={860} y={1286} size={28} color={LUNA} anchor="start">
            Luna
          </Texto>
          <Texto x={500} y={1346} size={28} color={C.yellow} anchor="start">
            Sol
          </Texto>
        </g>
        <Texto x={540} y={680} size={44} color={C.cyan} op={aparece(t, T.mareas)}>
          las mareas
        </Texto>
        <Texto x={540} y={1440} size={36} color={C.white} op={aparece(t, T.mitad)}>
          solo quedarían las del Sol
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Los animales de las costas que viven al ritmo de las mareas lo pasarían mal
export const Costa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.animales, T.largo], [1, 1.05])}>
        <path d="M -60 1100 L 1140 1300 L 1140 1520 L -60 1520 Z" fill="#D8B878" />
        <path d={`M -60 ${1150 + 6 * Math.sin(t * 2)} L 500 ${1220 + 6 * Math.sin(t * 2)} L 500 1520 L -60 1520 Z`} fill="#1E4A80" opacity={0.85} />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${640 + i * 150} ${1280 + i * 20})`}>
            <ellipse rx={40} ry={26} fill={C.red} />
            <path d="M -40 -10 L -70 -30 M 40 -10 L 70 -30" stroke={C.red} strokeWidth={10} strokeLinecap="round" />
            <circle cx={-12} cy={-26} r={7} fill="#1A1A1A" />
            <circle cx={12} cy={-26} r={7} fill="#1A1A1A" />
          </g>
        ))}
        <Texto x={540} y={700} size={40} color={C.white} op={aparece(t, T.animales)}>
          viven al ritmo de las mareas
        </Texto>
        <Texto x={540} y={780} size={40} color={C.red} op={aparece(t, T.ritmo + 0.8)}>
          lo pasarían mal
        </Texto>
      </Lienzo>
    </>
  );
};

// E. A largo plazo el eje se tambalearía más; en millones de años, estaciones más extremas
export const Eje: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const tamb = aparece(t, T.tambalearia);
  const incl = 23 + tamb * 22 * Math.sin(t * 2.2);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.largo, T.dias], [1, 1.05])}>
        <Tierra x={540} y={1000} r={170} incl={incl} />
        <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.eje)}>
          el eje de la Tierra se tambalearía
        </Texto>
        <g opacity={aparece(t, T.estaciones)}>
          <circle cx={230} cy={1320} r={60} fill={C.yellow} filter="url(#brillo)" />
          <Texto x={230} y={1440} size={30} color={C.yellow}>
            más calor
          </Texto>
          <g transform="translate(850 1320)">
            {[0, 60, 120].map((a) => (
              <line key={a} x1={-60} y1={0} x2={60} y2={0} stroke="#BFE8FF" strokeWidth={10} transform={`rotate(${a})`} />
            ))}
          </g>
          <Texto x={850} y={1440} size={30} color="#BFE8FF">
            más frío
          </Texto>
        </g>
        <Texto x={540} y={1440} size={30} color={C.grey} op={aparece(t, T.millones)}>
          en millones de años
        </Texto>
      </Lienzo>
    </>
  );
};

// F. Los días dejarían de alargarse
export const Dias: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.dias, T.noches2], [1, 1.05])}>
        <Tierra x={540} y={1100} r={180} incl={23} />
        <Cifra x={540} y={720} texto="24 h" sub="los días dejarían de alargarse" op={aparece(t, T.dias)} color={C.yellow} w={620} />
      </Lienzo>
    </>
  );
};

// G. Noches mucho más oscuras: la más brillante sería como una noche sin luna
export const Noches: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.noches2, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#000000" opacity={0.6 * aparece(t, T.oscuras)} />
        <Estrellas t={t} n={80} />
        <Mar t={t} />
        <Texto x={540} y={700} size={48} color={C.white} op={aparece(t, T.oscuras)}>
          noches mucho más oscuras
        </Texto>
        <Texto x={540} y={1180} size={36} color={C.white} op={aparece(t, T.brillante)}>
          siempre como una noche sin luna
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.oscuras} x={540} y={900} r={400} color="#3A4A80" />
    </>
  );
};

// H. Cierre: eso pasaría si desaparece la Luna (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
