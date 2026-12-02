import { interpolate, random } from "remotion";
import { Destello, Onda, sacudida } from "../components/Efectos";
import { BucleAbierto, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/relojarena/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Efecto Janssen: en un medio granular el peso se desvía a las paredes; caudal constante (Beverloo).
export const T = {
  arena: 0.58, // arena
  tanque: 2.11, // tanque
  rapido: 3.64, // rápido
  lento: 4.58, // lento
  reloj: 6.11, // reloj
  ritmo: 8.04, // ritmo
  veras: 9.24, // verás
  silos: 10.36, // silos
  encima: 13.86, // encima
  empuja: 14.73, // empuja
  sale: 16.51, // sale
  distinta: 17.86, // distinta
  apoyan: 19.27, // apoyan
  arcos: 21.27, // arcos
  paredes: 22.76, // paredes
  cuello: 24.29, // cuello
  cercanos: 26.87, // cercanos
  constante: 31.20, // constante
  tiempo: 32.80, // tiempo
  silos2: 33.96, // silos
  fuerza: 37.24, // fuerza
  revientan: 39.20, // revientan
  eso: 40.29, // eso
  fin: 41.74, // FIN
};

const ARENA = "#E8C878";

// Reloj de arena; k = fracción caída (0..1)
const RelojArena: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly k: number; readonly t: number }> = ({ x, y, s = 1, k, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={-300} width={340} height={30} rx={10} fill="#8A5A30" />
    <rect x={-170} y={270} width={340} height={30} rx={10} fill="#8A5A30" />
    <path d="M -140 -270 L 140 -270 Q 140 -120 14 0 Q 140 120 140 270 L -140 270 Q -140 120 -14 0 Q -140 -120 -140 -270 Z" fill="#BFE8FF" opacity={0.18} stroke="#BFE8FF" strokeWidth={6} />
    <path d={`M ${-120 * (1 - k * 0.8)} ${-40 - 200 * (1 - k)} L ${120 * (1 - k * 0.8)} ${-40 - 200 * (1 - k)} L 10 -10 L -10 -10 Z`} fill={ARENA} />
    <line x1={0} y1={0} x2={0} y2={250} stroke={ARENA} strokeWidth={6} strokeDasharray="8 6" strokeDashoffset={-t * 60} />
    <path d={`M -130 260 Q 0 ${260 - 200 * k} 130 260 Z`} fill={ARENA} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <RelojArena x={540} y={1030} s={1.2} k={0.5} t={t} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué la arena no acelera?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.tanque], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={ARENA} />
    </>
  );
};

// B. El tanque se vacía rápido y luego lento; el reloj de arena cae siempre igual + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const v = interpolate(t, [T.tanque, T.reloj], [0, 1], clamp);
  const nivel = 1 - Math.sqrt(v);
  return (
    <Lienzo zoom={interpolate(t, [T.tanque, T.encima], [1, 1.05])}>
      <g opacity={aparece(t, T.tanque)} transform="translate(290 980)">
        <rect x={-150} y={-260} width={300} height={360} rx={10} fill="none" stroke="#BFE8FF" strokeWidth={6} />
        <rect x={-146} y={96 - 352 * nivel} width={292} height={352 * nivel} fill="#3A8AE8" opacity={0.7} />
        <path d={`M 150 80 Q ${190 + 140 * nivel} 100 ${200 + 160 * nivel} 300`} stroke="#3A8AE8" strokeWidth={6 + 26 * nivel} fill="none" />
        <Texto x={0} y={380} size={30} color="#6AC8FF" op={aparece(t, T.lento)}>
          rápido… y luego lento
        </Texto>
      </g>
      <g opacity={aparece(t, T.reloj - 0.2)}>
        <RelojArena x={790} y={1000} s={0.7} k={v} t={t} />
        <Texto x={790} y={1360} size={30} color={ARENA} op={aparece(t, T.ritmo)}>
          siempre igual
        </Texto>
      </g>
      <BucleAbierto t={t} d={T.veras} hasta={T.encima} texto="por qué revientan los silos: al final" />
    </Lienzo>
  );
};

// C. En el agua, cuanta más hay encima, más empuja y más rápido sale
export const Agua: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.encima, T.distinta], [1, 1.05])}>
      <rect x={340} y={680} width={400} height={600} rx={10} fill="#3A8AE8" opacity={0.6} />
      <rect x={340} y={680} width={400} height={600} rx={10} fill="none" stroke="#BFE8FF" strokeWidth={6} />
      {[0, 1, 2, 3].map((i) => (
        <Flecha key={i} x1={540} y1={720 + i * 100} x2={540} y2={800 + i * 100 + i * 30} color={C.white} grosor={6 + i * 2} op={aparece(t, T.encima + i * 0.15)} />
      ))}
      <path d="M 740 1240 Q 900 1260 940 1450" stroke="#3A8AE8" strokeWidth={36} fill="none" opacity={aparece(t, T.sale)} />
      <Texto x={540} y={1380} size={34} color={C.white} op={aparece(t, T.empuja)}>
        más agua encima: más empuje
      </Texto>
    </Lienzo>
  );
};

// D. Los granos se apoyan y forman arcos que mandan el peso a las paredes; el cuello solo siente los granos cercanos
export const Arcos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.distinta, T.constante], [1, 1.05])}>
        <path d="M 260 640 L 260 1100 L 500 1320 L 580 1320 L 820 1100 L 820 640" stroke="#BFE8FF" strokeWidth={8} fill="none" />
        {new Array(70).fill(0).map((_, i) => {
          const fila = Math.floor(i / 10);
          const col = i % 10;
          return <circle key={i} cx={300 + col * 54 + (fila % 2) * 20 + (random(`g${i}`) - 0.5) * 8} cy={720 + fila * 54} r={24} fill={ARENA} opacity={aparece(t, T.apoyan)} />;
        })}
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M 270 ${860 + i * 120} Q 540 ${780 + i * 120} 810 ${860 + i * 120}`} stroke={C.orange} strokeWidth={10} fill="none" opacity={aparece(t, T.arcos + i * 0.2)} />
        ))}
        <Flecha x1={400} y1={900} x2={230} y2={960} color={C.red} op={aparece(t, T.paredes)} />
        <Flecha x1={680} y1={900} x2={850} y2={960} color={C.red} op={aparece(t, T.paredes)} />
        <circle cx={540} cy={1260} r={70} fill="none" stroke={C.yellow} strokeWidth={6} opacity={aparece(t, T.cuello)} />
        <Texto x={540} y={1420} size={32} color={C.yellow} op={aparece(t, T.cercanos)}>
          el cuello solo siente los granos cercanos
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.paredes} x={230} y={960} tam={50} color={C.red} />
    </>
  );
};

// E. Por eso cae a ritmo constante y sirve para medir el tiempo
export const Constante: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.constante, T.silos2], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.constante, T.silos2], [1, 1.05])}>
      <line x1={180} y1={1250} x2={900} y2={1250} stroke={C.grey} strokeWidth={4} />
      <line x1={180} y1={1250} x2={180} y2={760} stroke={C.grey} strokeWidth={4} />
      <line x1={180} y1={900} x2={180 + 720 * k} y2={900} stroke={ARENA} strokeWidth={10} />
      <path d={`M 180 800 Q ${180 + 300 * k} ${900 + 200 * k} ${180 + 720 * k} ${800 + 420 * k}`} stroke="#3A8AE8" strokeWidth={6} fill="none" opacity={0.6} />
      <Texto x={540} y={860} size={30} color={ARENA}>
        arena: constante
      </Texto>
      <Texto x={540} y={1330} size={30} color="#6AC8FF">
        agua: cada vez más lento
      </Texto>
      <Texto x={540} y={700} size={36} color={C.yellow} op={aparece(t, T.tiempo)}>
        sirve para medir el tiempo
      </Texto>
    </Lienzo>
  );
};

// F. Esos arcos empujan las paredes de los silos con muchísima fuerza: si no son resistentes, revientan
export const Silos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const s = sacudida(t, T.revientan, 18);
  const g = aparece(t, T.revientan);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.silos2, T.eso], [1, 1.06])} dx={s.dx} dy={s.dy}>
        <path d="M 380 740 Q 540 640 700 740 L 700 1380 L 380 1380 Z" fill="#C8C4D8" opacity={aparece(t, T.silos2 - 0.1)} />
        <rect x={400} y={800} width={280} height={560} fill={ARENA} opacity={0.8} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <Flecha x1={540} y1={880 + i * 120} x2={320 - 40 * g} y2={880 + i * 120} color={C.red} op={aparece(t, T.fuerza)} />
            <Flecha x1={540} y1={880 + i * 120} x2={760 + 40 * g} y2={880 + i * 120} color={C.red} op={aparece(t, T.fuerza)} />
          </g>
        ))}
        <path d="M 700 900 L 730 960 L 700 1010 L 740 1080" stroke="#1A1630" strokeWidth={10} fill="none" opacity={g} />
        <Texto x={540} y={1460} size={38} color={C.red} op={g}>
          ¡revientan!
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.revientan} x={720} y={1000} r={200} color={C.red} />
    </>
  );
};

// G. Cierre: por eso la arena no acelera (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
