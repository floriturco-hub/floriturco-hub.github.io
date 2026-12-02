import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/menta/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Receptor TRPM8 (frío y mentol); TRPV1 (calor y capsaicina).
export const T = {
  fria: 0.92, // fría
  masticas: 1.70, // Masticas
  helada: 4.04, // helada
  siempre: 5.96, // siempre
  final: 6.84, // final
  nervios: 10.28, // nervios
  sensor: 11.16, // sensor
  proteina: 12.44, // proteína
  baja: 15.86, // baja
  abre: 16.70, // abre
  avisa: 17.34, // avisa
  mentol: 19.52, // mentol
  encaja: 20.46, // encaja
  cambie: 23.14, // cambie
  cerebro2: 24.54, // cerebro
  engano: 27.60, // engaño
  chile: 28.88, // chile
  calor: 30.38, // calor
  agua2: 31.44, // agua
  sensible: 33.88, // sensible
  todavia: 36.86, // todavía
  helada2: 38.42, // helada
  eso: 39.36, // eso
  fin: 40.44, // FIN
};

const MENTA = "#3DDC9A";
const HIELO = "#8AD8FF";

const Hoja: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M 0 120 Q -110 40 -80 -60 Q -40 -130 0 -150 Q 40 -130 80 -60 Q 110 40 0 120 Z" fill={MENTA} />
    <path d="M 0 120 L 0 -130" stroke="#2AA870" strokeWidth={6} />
    {[-1, 1].map((l) => [0, 1, 2].map((i) => <path key={`${l}${i}`} d={`M 0 ${60 - i * 50} L ${l * 60} ${20 - i * 50}`} stroke="#2AA870" strokeWidth={4} />))}
  </g>
);

const Copo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly op?: number; readonly t?: number }> = ({ x, y, s = 1, op = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${t * 20})`} opacity={op}>
    {[0, 60, 120].map((a) => (
      <g key={a} transform={`rotate(${a})`}>
        <line x1={-60} y1={0} x2={60} y2={0} stroke={HIELO} strokeWidth={8} strokeLinecap="round" />
        <path d="M 40 0 L 56 -14 M 40 0 L 56 14 M -40 0 L -56 -14 M -40 0 L -56 14" stroke={HIELO} strokeWidth={6} strokeLinecap="round" />
      </g>
    ))}
  </g>
);

// Canal sensor en una membrana: abierto 0..1; llave = molécula dentro
const Canal: React.FC<{ readonly x: number; readonly y: number; readonly abierto: number; readonly color?: string; readonly llave?: number }> = ({ x, y, abierto, color = HIELO, llave = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-400} y={-30} width={300} height={60} fill="#F2C8A8" />
    <rect x={100} y={-30} width={300} height={60} fill="#F2C8A8" />
    <rect x={-100 - 10 * abierto} y={-60} width={70} height={120} rx={24} fill={color} />
    <rect x={30 + 10 * abierto} y={-60} width={70} height={120} rx={24} fill={color} />
    <rect x={-30 - 10 * abierto} y={-60} width={60 + 20 * abierto} height={120} fill="#0B091D" opacity={abierto} />
    {llave > 0 ? <circle cx={0} cy={-90 + 60 * llave} r={26} fill={MENTA} stroke="#2AA870" strokeWidth={6} /> : null}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Hoja x={460} y={1060} s={1.6} r={-10 + 4 * Math.sin(t * 2)} />
    <Copo x={780} y={1180} s={1} t={t} />
    <Texto x={800} y={820} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué la menta es fría?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.masticas], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={MENTA} />
    </>
  );
};

// B. Chicle de menta: boca helada aunque esté a la misma temperatura + bucle abierto (el agua)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.masticas, T.nervios], [1, 1.05])}>
        <g transform="translate(420 1060)">
          <ellipse rx={200} ry={120 + 20 * Math.sin(t * 6)} fill="#5A1A20" />
          <ellipse rx={200} ry={120 + 20 * Math.sin(t * 6)} fill="none" stroke="#E8788A" strokeWidth={34} />
          <ellipse cx={30} cy={30} rx={60} ry={30} fill={MENTA} />
        </g>
        {[0, 1, 2].map((i) => (
          <Copo key={i} x={260 + i * 160} y={860} s={0.5} op={aparece(t, T.helada)} t={t + i} />
        ))}
        <g opacity={aparece(t, T.siempre)} transform="translate(820 1060)">
          <rect x={-24} y={-180} width={48} height={300} rx={24} fill="#E9EEF5" />
          <rect x={-12} y={-80} width={24} height={190} rx={12} fill={C.red} />
          <circle cy={140} r={44} fill={C.red} />
          <Texto x={0} y={230} size={32} color={C.white}>
            36 °C
          </Texto>
        </g>
        <BucleAbierto t={t} d={T.final} hasta={T.nervios} texto="por qué el agua se siente helada: al final" />
      </Lienzo>
    </>
  );
};

// C. Tus nervios tienen un sensor del frío (TRPM8): con frío se abre y avisa al cerebro
export const Sensor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ab = interpolate(t, [T.abre - 0.2, T.abre + 0.3], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.nervios, T.mentol], [1, 1.05])}>
        <Canal x={540} y={1080} abierto={ab} />
        <Tarjeta x={290} y={640} w={500} h={110} op={aparece(t, T.proteina - 0.3)}>
          <Texto x={540} y={710} size={50} color={HIELO}>
            TRPM8
          </Texto>
        </Tarjeta>
        <Copo x={260} y={880} s={0.6} op={aparece(t, T.baja)} t={t} />
        <Flecha x1={540} y1={1160} x2={540} y2={1340} color={C.yellow} op={aparece(t, T.avisa)} />
        <Texto x={540} y={1420} size={40} color={HIELO} op={aparece(t, T.avisa)}>
          «¡hace frío!»
        </Texto>
        <Texto x={540} y={860} size={32} color={C.white} op={aparece(t, T.sensor) * (1 - aparece(t, T.proteina - 0.3))}>
          sensor del frío
        </Texto>
      </Lienzo>
    </>
  );
};

// D. El mentol encaja en el mismo sensor y lo abre, sin que cambie la temperatura
export const Mentol: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const llave = interpolate(t, [T.encaja - 0.3, T.encaja + 0.4], [0, 1], clamp);
  const ab = interpolate(t, [T.encaja + 0.2, T.encaja + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mentol, T.engano], [1, 1.05])}>
        <Canal x={540} y={1080} abierto={ab} llave={llave} />
        <Texto x={540} y={680} size={44} color={MENTA} op={aparece(t, T.mentol)}>
          el mentol encaja
        </Texto>
        <Texto x={540} y={860} size={32} color={C.white} op={aparece(t, T.cambie)}>
          la temperatura no cambia
        </Texto>
        <Texto x={540} y={1400} size={40} color={HIELO} op={aparece(t, T.cerebro2)}>
          tu cerebro siente frío
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.encaja + 0.4} x={540} y={1060} tam={90} color={MENTA} />
    </>
  );
};

// E. Un engaño químico, como el del chile con el sensor del calor
export const Chile: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.engano, T.agua2], [1, 1.05])}>
        <Hoja x={300} y={1040} s={0.9} />
        <Copo x={300} y={1300} s={0.6} t={t} />
        <g opacity={aparece(t, T.chile - 0.2)}>
          <path d="M 740 880 Q 860 900 840 1080 Q 820 1200 720 1230 Q 780 1100 740 880 Z" fill={C.red} />
          <path d="M 740 880 Q 730 840 760 820" stroke="#4CAF50" strokeWidth={10} fill="none" />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${720 + i * 50} 1330 q -20 -40 0 -80 q 20 40 0 80 z`} fill={C.orange} opacity={aparece(t, T.calor) * (0.6 + 0.4 * Math.sin(t * 8 + i))} />
          ))}
        </g>
        <Texto x={540} y={680} size={44} color={C.yellow} op={aparece(t, T.engano)}>
          un engaño químico
        </Texto>
        <Texto x={780} y={1440} size={32} color={C.orange} op={aparece(t, T.calor)}>
          sensor del calor
        </Texto>
      </Lienzo>
    </>
  );
};

// F. Con el mentol el sensor queda más sensible; el agua lo activa todavía más: la sientes helada
export const Agua: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ab = aparece(t, T.todavia);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.agua2, T.eso], [1, 1.06])}>
        <g transform="translate(170 980) scale(0.85)">
          <path d="M -90 -150 L 90 -150 L 70 150 L -70 150 Z" fill="#6AB8FF" opacity={0.7} />
          <path d="M -100 -170 L 100 -170 L 76 160 L -76 160 Z" fill="none" stroke="#E9F4FF" strokeWidth={6} />
        </g>
        <Canal x={700} y={1080} abierto={0.4 + 0.6 * ab} />
        <Texto x={700} y={900} size={32} color={MENTA} op={aparece(t, T.sensible)}>
          más sensible
        </Texto>
        <Texto x={540} y={1400} size={48} color={HIELO} op={aparece(t, T.helada2)}>
          ¡helada!
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.helada2} x={540} y={1080} n={28} semilla="mh" velocidad={320} gravedad={0} vida={0.9} duracion={0.3} colores={[HIELO, "#FFFFFF"]} />
      <Onda t={t} d={T.helada2} x={700} y={1080} r={300} color={HIELO} />
    </>
  );
};

// G. Cierre: por eso la menta es fría (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
