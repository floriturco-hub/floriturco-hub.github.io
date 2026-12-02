import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/venas/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Kienle y col. (1996): por qué las venas parecen azules.
export const T = {
  azules: 0.92, // azules
  muneca: 2.18, // muñeca
  verdosas: 4.42, // verdosas
  final: 5.36, // final
  dice: 7.92, // dice
  aire: 10.80, // aire
  falso: 11.56, // falso
  luz: 12.38, // luz
  colores: 14.22, // colores
  roja: 15.22, // roja
  hondo: 16.22, // hondo
  traga: 18.44, // traga
  vuelve: 20.52, // vuelve
  compara: 23.64, // compara
  azulada: 25.44, // azulada
  real2: 27.68, // real
  siempre: 28.84, // siempre
  brillante: 30.50, // brillante
  arterias: 32.34, // arterias
  oscuro: 33.46, // oscuro
  venas2: 34.94, // venas
  eso: 35.66, // eso
  fin: 37.06, // FIN
};

const PIEL = "#E8B48E";
const VENA = "#5A7AB8";

const Muneca: React.FC<{ readonly t: number; readonly s?: number }> = ({ t, s = 1 }) => (
  <g transform={`translate(540 1060) scale(${s}) translate(-540 -1060)`}>
    <path d="M 200 1520 L 300 700 Q 540 640 780 700 L 880 1520 Z" fill={PIEL} />
    {[[430, 0], [540, 1], [650, 2]].map(([x, i]) => (
      <path key={i} d={`M ${x} 1500 Q ${x + 20 * Math.sin(i + 1)} 1100 ${x - 10 + 6 * Math.sin(t + i)} 720`} stroke={VENA} strokeWidth={14} fill="none" opacity={0.75} />
    ))}
    <path d="M 450 1000 Q 520 980 600 1010 M 600 1010 Q 640 1000 650 960" stroke={VENA} strokeWidth={8} fill="none" opacity={0.6} />
  </g>
);

const Tubo: React.FC<{ readonly x: number; readonly y: number; readonly color: string; readonly texto: string; readonly tc?: string }> = ({ x, y, color, texto, tc = C.white }) => (
  <g>
    <rect x={x - 50} y={y - 200} width={100} height={340} rx={50} fill={color} />
    <rect x={x - 56} y={y - 230} width={112} height={50} rx={10} fill="#C8CED8" />
    <rect x={x - 34} y={y - 170} width={14} height={260} rx={7} fill="#FFFFFF" opacity={0.3} />
    <Texto x={x} y={y + 200} size={30} color={tc}>
      {texto}
    </Texto>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Muneca t={t} />
    <Texto x={860} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué tus venas son azules?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.muneca], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={VENA} />
    </>
  );
};

// B. Mira tu muñeca: azules o verdosas + bucle abierto (el color real)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.muneca, T.dice], [1, 1.08])}>
        <Muneca t={t} s={1.15} />
        <Texto x={540} y={1400} size={40} color="#1A2A5A" op={aparece(t, T.verdosas)}>
          azules o verdosas
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.dice} texto="el color real de tu sangre: al final" />
      </Lienzo>
    </>
  );
};

// C. Dicen que la sangre de las venas es azul hasta que toca el aire: falso
export const Mito: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const roja = interpolate(t, [T.aire, T.aire + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.dice, T.luz], [1, 1.05])}>
        <Tubo x={540} y={1040} color={roja > 0.5 ? C.red : VENA} texto="«azul hasta tocar el aire»" />
        <g opacity={aparece(t, T.falso)} transform="rotate(-12 540 1000)">
          <rect x={320} y={940} width={440} height={120} rx={16} fill="none" stroke={C.red} strokeWidth={10} />
          <text x={540} y={1022} textAnchor="middle" fontSize={64} fontWeight={800} fill={C.red} fontFamily="sans-serif">
            FALSO
          </text>
        </g>
      </Lienzo>
      <Destello t={t} d={T.falso} x={760} y={940} tam={80} color={C.red} />
    </>
  );
};

// D. La luz tiene todos los colores; la roja entra más hondo y sobre una vena se la traga la sangre
export const Luz: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const baja = interpolate(t, [T.hondo - 0.3, T.hondo + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.luz, T.compara], [1, 1.05])}>
        <rect x={60} y={960} width={960} height={520} fill={PIEL} />
        <rect x={60} y={960} width={960} height={40} fill="#D89C76" />
        <ellipse cx={540} cy={1260} rx={160} ry={70} fill="#7A1A2A" />
        <g opacity={aparece(t, T.colores)}>
          <line x1={420} y1={640} x2={480} y2={980} stroke="#4A7AF8" strokeWidth={10} />
          <line x1={480} y1={980} x2={380} y2={760} stroke="#4A7AF8" strokeWidth={8} opacity={0.8} />
          <line x1={600} y1={640} x2={600 - 40 * baja} y2={980 + 260 * baja} stroke={C.red} strokeWidth={12} />
        </g>
        <Texto x={540} y={600} size={36} color={C.white} op={aparece(t, T.colores)}>
          la luz trae todos los colores
        </Texto>
        <Texto x={760} y={1150} size={30} color={C.red} op={aparece(t, T.hondo)}>
          el rojo entra más hondo
        </Texto>
        <Texto x={540} y={1400} size={32} color="#F2C8C8" op={aparece(t, T.traga)}>
          la sangre se traga el rojo
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.traga} x={540} y={1260} r={200} color={C.red} />
    </>
  );
};

// E. De la vena vuelve menos rojo; el cerebro compara y la ve azulada
export const Compara: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.vuelve, T.real2], [1, 1.05])}>
        <rect x={140} y={860} width={360} height={360} rx={24} fill={PIEL} />
        <rect x={580} y={860} width={360} height={360} rx={24} fill={PIEL} />
        <rect x={720} y={860} width={80} height={360} fill={VENA} opacity={0.4 + 0.5 * aparece(t, T.azulada)} />
        <Texto x={320} y={1280} size={32} color={C.white}>
          piel:
        </Texto>
        <Texto x={320} y={1325} size={28} color="#F2A0A0">
          vuelve más rojo
        </Texto>
        <Texto x={760} y={1280} size={32} color={C.white}>
          vena:
        </Texto>
        <Texto x={760} y={1325} size={28} color="#8AA8F8">
          vuelve menos rojo
        </Texto>
        <Texto x={540} y={700} size={40} color={C.white} op={aparece(t, T.compara)}>
          tu cerebro compara...
        </Texto>
        <Texto x={540} y={1420} size={40} color="#8AA8F8" op={aparece(t, T.azulada)}>
          ...y la ve azulada
        </Texto>
      </Lienzo>
    </>
  );
};

// F. La sangre siempre es roja: brillante con oxígeno (arterias), oscura sin él (venas)
export const Real: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.real2, T.eso], [1, 1.06])}>
        <g opacity={aparece(t, T.brillante - 0.2)}>
          <Tubo x={330} y={1020} color="#E8202A" texto="con oxígeno: arterias" tc="#F28A8A" />
        </g>
        <g opacity={aparece(t, T.oscuro - 0.2)}>
          <Tubo x={750} y={1020} color="#7A101A" texto="sin oxígeno: venas" tc="#C87A7A" />
        </g>
        <Texto x={540} y={680} size={48} color={C.red} op={aparece(t, T.siempre)}>
          siempre roja
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.brillante} x={400} y={860} tam={90} color="#E8202A" />
      <Particulas t={t} d={T.oscuro} x={750} y={960} n={20} semilla="vn" velocidad={220} gravedad={300} vida={0.8} duracion={0.2} colores={["#7A101A", C.red]} />
    </>
  );
};

// G. Cierre: por eso tus venas parecen azules (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
