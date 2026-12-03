import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cdmxhunde/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Subsidencia de Ciudad de México: arcilla lacustre de Texcoco + bombeo del acuífero;
// el Ángel de la Independencia, sobre pilotes, ganó 14 escalones desde 1910.
export const T = {
  mexico: 2.47, // México
  cincuenta: 5.67, // cincuenta
  final: 7.56, // final
  angel: 8.80, // Ángel
  lago: 11.42, // lago
  texcoco: 12.07, // Texcoco
  arcilla: 14.76, // arcilla
  esponja: 17.24, // esponja
  bombea: 19.93, // bombea
  encoge: 22.95, // encoge
  baja: 24.07, // baja
  edificios: 25.64, // edificios
  yp: 29.24, // ¿Y
  monumento: 30.40, // monumento
  pilotes: 32.26, // pilotes
  hundio: 36.07, // hundió
  catorce: 39.56, // catorce
  eso: 41.13, // eso
  fin: 42.47, // FIN
};

const CIELO = "#8AB8E0";
const ARCILLA = "#6A5A48";
const ORO = "#E8B830";

// Ciudad: edificios sobre suelo a altura `y`; `incl` inclina algunos
const Ciudad: React.FC<{ readonly y: number; readonly incl?: number }> = ({ y, incl = 0 }) => (
  <g>
    {[[120, 180, 4], [260, 260, -3], [420, 200, 0], [640, 300, 5], [820, 220, -4]].map(([x, h, a], i) => (
      <g key={i} transform={`rotate(${a * incl} ${x + 50} ${y})`}>
        <rect x={x} y={y - h} width={110} height={h} fill={i % 2 ? "#C8C0B0" : "#B0A898"} />
        {Array.from({ length: Math.floor(h / 50) }, (_, k) => (
          <rect key={k} x={x + 20} y={y - h + 20 + k * 50} width={70} height={20} fill="#5A7AA0" />
        ))}
      </g>
    ))}
  </g>
);

// Columna del Ángel con `esc` escalones visibles
const Angel: React.FC<{ readonly x: number; readonly base: number; readonly esc: number }> = ({ x, base, esc }) => (
  <g>
    {Array.from({ length: esc }, (_, i) => (
      <rect key={i} x={x - 120 + i * 4} y={base - (i + 1) * 14} width={240 - i * 8} height={14} fill={i % 2 ? "#D8D0C0" : "#C8C0B0"} />
    ))}
    <rect x={x - 26} y={base - esc * 14 - 420} width={52} height={420} fill="#E8E0D0" />
    <circle cx={x} cy={base - esc * 14 - 450} r={26} fill={ORO} />
    <path d={`M ${x - 50} ${base - esc * 14 - 440} L ${x} ${base - esc * 14 - 470} L ${x + 50} ${base - esc * 14 - 440} Z`} fill={ORO} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
    <rect x={-60} y={1300 + 4 * Math.sin(t)} width={1200} height={300} fill={ARCILLA} />
    <Ciudad y={1300 + 4 * Math.sin(t)} incl={1} />
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué se hunde esta ciudad?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.mexico], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. CDMX baja cada año, hasta ~50 cm en algunas zonas + bucle abierto (los escalones del Ángel)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const y = 1200 + 120 * interpolate(t, [T.mexico, T.final], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mexico, T.lago], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <line x1={-60} y1={1200} x2={1140} y2={1200} stroke={C.white} strokeWidth={4} strokeDasharray="14 10" />
        <rect x={-60} y={y} width={1200} height={400} fill={ARCILLA} />
        <Ciudad y={y} />
        <g opacity={aparece(t, T.cincuenta)}>
          <Cifra x={540} y={690} texto="50 cm" sub="al año, en algunas zonas" color={C.yellow} />
        </g>
        <BucleAbierto t={t} d={T.final} hasta={T.lago} texto="los escalones del Ángel: al final" />
      </Lienzo>
      <Destello t={t} d={T.cincuenta} x={540} y={670} tam={90} color={C.yellow} />
    </>
  );
};

// C. Construida sobre el antiguo lago de Texcoco: debajo, arcilla blandísima llena de agua, como una esponja
export const Lago: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.lago, T.bombea], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
      <rect x={-60} y={1000} width={1200} height={520} fill="#3A7AC0" opacity={1 - aparece(t, T.arcilla)} />
      <rect x={-60} y={1000} width={1200} height={520} fill={ARCILLA} opacity={aparece(t, T.arcilla)} />
      <g opacity={aparece(t, T.esponja)}>
        {Array.from({ length: 40 }, (_, i) => (
          <circle key={i} cx={40 + ((i * 89) % 1000)} cy={1060 + ((i * 53) % 420)} r={10} fill="#4A8AD8" />
        ))}
      </g>
      <Texto x={540} y={660} size={44} color={C.white} op={aparece(t, T.lago)}>
        antiguo lago de Texcoco
      </Texto>
      <Tarjeta x={190} y={760} w={700} h={100} op={aparece(t, T.esponja)}>
        <Texto x={540} y={826} size={40} color={C.yellow}>
          arcilla como una esponja
        </Texto>
      </Tarjeta>
    </Lienzo>
  );
};

// D. Se bombea agua del subsuelo; la arcilla se encoge y el suelo baja: edificios inclinados, calles torcidas
export const Bombeo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const baja = interpolate(t, [T.encoge, T.baja + 0.8], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.bombea, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <rect x={-60} y={1100 + 80 * baja} width={1200} height={500} fill={ARCILLA} />
        <g opacity={1 - 0.7 * baja}>
          {Array.from({ length: 24 }, (_, i) => (
            <circle key={i} cx={40 + ((i * 89) % 1000)} cy={1200 + 80 * baja + ((i * 53) % 280)} r={9} fill="#4A8AD8" />
          ))}
        </g>
        <Ciudad y={1100 + 80 * baja} incl={aparece(t, T.edificios)} />
        <g opacity={aparece(t, T.bombea)}>
          <rect x={960} y={900} width={20} height={600} fill="#8A8A8A" />
          <Flecha x1={970} y1={1400} x2={970} y2={760} color="#4A8AD8" grosor={8} />
        </g>
        <Texto x={540} y={650} size={40} color={C.white} op={aparece(t, T.encoge)}>
          la arcilla se encoge
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.edificios} x={540} y={1180} n={18} color="#C8B8A8" semilla="grietas" />
    </>
  );
};

// E. ¿Y el Ángel? Apoyado en pilotes hasta suelo firme: no bajó; la ciudad se hundió alrededor: 14 escalones desde 1910
export const AngelEsc: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const h = interpolate(t, [T.hundio, T.catorce + 0.6], [0, 1], clamp);
  const suelo = 1240 + 14 * 14 * h;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <rect x={-60} y={suelo} width={1200} height={400} fill={ARCILLA} />
        <g opacity={aparece(t, T.pilotes)}>
          {[-80, -30, 30, 80].map((dx) => (
            <rect key={dx} x={540 + dx - 8} y={suelo} width={16} height={400} fill="#9A9A9A" />
          ))}
        </g>
        <Angel x={540} base={suelo} esc={Math.round(2 + 14 * h)} />
        <Texto x={540} y={640} size={44} color={C.yellow} op={aparece(t, T.yp)}>
          ¿y el Ángel?
        </Texto>
        <Tarjeta x={640} y={1180} w={380} h={100} op={aparece(t, T.catorce)}>
          <Texto x={830} y={1246} size={40} color={C.yellow}>
            +14 escalones
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.catorce} x={540} y={1300} r={220} color={ORO} />
    </>
  );
};

// F. Cierre: por eso se hunde esta ciudad (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
