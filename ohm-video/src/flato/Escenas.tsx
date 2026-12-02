import { interpolate } from "remotion";
import { Destello, Particulas } from "../components/Efectos";
import { BucleAbierto, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/flato/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Dolor abdominal transitorio relacionado con el ejercicio (ETAP); hipótesis del peritoneo parietal.
export const T = {
  dolor: 0.66, // dolor
  corriendo: 1.96, // corriendo
  punzada: 3.71, // punzada
  costillas: 5.96, // costillas
  final: 7.13, // final
  flato: 9.38, // flato
  comiste: 11.27, // comiste
  ejercicio: 13.27, // ejercicio
  correr2: 14.84, // correr
  nadar: 15.38, // nadar
  caballo: 16.36, // caballo
  sacude: 17.71, // sacude
  sabe: 18.95, // sabe
  peritoneo: 23.05, // peritoneo
  membrana: 24.14, // membrana
  estomago: 27.34, // estómago
  saltos: 28.44, // saltos
  roza: 29.89, // roza
  quitarlo2: 31.71, // quitarlo
  ritmo: 32.95, // ritmo
  hondo: 34.13, // hondo
  aprieta: 34.66, // aprieta
  inclinate: 36.29, // inclínate
  eso: 38.04, // Eso
  fin: 40.00, // FIN
};

const ROPA = "#3A8AD8";

const Corredor: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly mano?: boolean; readonly op?: number }> = ({ x, y, s = 1, t, mano = false, op = 1 }) => {
  const a = Math.sin(t * 9);
  return (
    <g transform={`translate(${x} ${y + 8 * Math.abs(a)}) scale(${s})`} opacity={op}>
      <circle cx={20} cy={-200} r={44} fill="#E8B48E" />
      <path d="M -40 -150 Q 20 -170 60 -140 L 50 20 L -40 20 Z" fill={ROPA} />
      <path d={`M 0 20 L ${-40 + 50 * a} 130 L ${-60 + 50 * a} 230`} stroke="#2A2448" strokeWidth={30} strokeLinecap="round" fill="none" />
      <path d={`M 20 20 L ${60 - 50 * a} 130 L ${40 - 50 * a} 230`} stroke="#2A2448" strokeWidth={30} strokeLinecap="round" fill="none" />
      {mano ? (
        <path d="M 50 -120 L 90 -40 L 50 -10" stroke="#E8B48E" strokeWidth={24} strokeLinecap="round" fill="none" />
      ) : (
        <path d={`M 50 -120 L ${80 + 30 * a} -40`} stroke="#E8B48E" strokeWidth={24} strokeLinecap="round" />
      )}
      <path d={`M -30 -120 L ${-70 - 30 * a} -40`} stroke="#E8B48E" strokeWidth={24} strokeLinecap="round" />
    </g>
  );
};

// Torso con costillas; dolor = brillo rojo bajo las costillas
const Torso: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly dolor?: number; readonly op?: number }> = ({ x, y, s = 1, dolor = 0, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M -200 -300 Q 0 -360 200 -300 L 180 300 Q 0 340 -180 300 Z" fill="#E8B48E" />
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} d={`M -150 ${-220 + i * 50} Q 0 ${-180 + i * 50} 150 ${-220 + i * 50}`} stroke="#C8906A" strokeWidth={10} fill="none" opacity={0.6} />
    ))}
    <circle cx={110} cy={60} r={70} fill={C.red} opacity={dolor * (0.5 + 0.3 * Math.sin(dolor * 20))} filter="url(#brillo)" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Corredor x={480} y={1150} s={1.5} t={t} mano />
    <circle cx={620} cy={1040} r={50} fill={C.red} opacity={0.4 + 0.3 * Math.sin(t * 8)} filter="url(#brillo)" />
    <Texto x={860} y={780} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿qué es este dolor al correr?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.corriendo], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.red} />
    </>
  );
};

// B. Una punzada en un costado, debajo de las costillas + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.corriendo, T.flato], [1, 1.05])}>
        <Torso x={540} y={1050} dolor={aparece(t, T.punzada)} />
        <Texto x={540} y={1450} size={36} color={C.white} op={aparece(t, T.costillas)}>
          justo debajo de las costillas
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.flato} texto="cómo quitarlo: al final" />
      </Lienzo>
      <Destello t={t} d={T.punzada} x={650} y={1110} tam={80} color={C.red} />
    </>
  );
};

// C. Se llama flato: tras comer o beber mucho; más común al correr, nadar o montar a caballo
export const Causa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.flato, T.sabe], [1, 1.05])}>
      <Tarjeta x={340} y={600} w={400} h={110} op={aparece(t, T.flato - 0.1)}>
        <Texto x={540} y={670} size={52} color={C.yellow}>
          flato
        </Texto>
      </Tarjeta>
      <g opacity={aparece(t, T.comiste)}>
        <circle cx={330} cy={860} r={80} fill="#E8D8A8" />
        <path d="M 270 840 Q 330 800 390 840" stroke={C.orange} strokeWidth={14} fill="none" />
        <rect x={640} y={790} width={100} height={150} rx={14} fill="#6AC8FF" opacity={0.7} />
        <Texto x={540} y={1000} size={32} color={C.white}>
          comer o beber mucho antes
        </Texto>
      </g>
      {[
        ["correr", T.correr2, 240],
        ["nadar", T.nadar, 540],
        ["caballo", T.caballo, 840],
      ].map(([txt, d, x]) => (
        <g key={txt as string} opacity={aparece(t, d as number)}>
          <circle cx={x as number} cy={1180 + 12 * Math.sin(t * 9)} r={80} fill={C.card} stroke={C.cyan} strokeWidth={5} />
          <Texto x={x as number} y={1192 + 12 * Math.sin(t * 9)} size={30} color={C.cyan}>
            {txt as string}
          </Texto>
        </g>
      ))}
      <Texto x={540} y={1380} size={34} color={C.yellow} op={aparece(t, T.sacude)}>
        el torso se sacude
      </Texto>
    </Lienzo>
  );
};

// D. No se sabe del todo: lo más aceptado es que se irrita el peritoneo, que roza con el estómago lleno
export const Peritoneo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const salto = t > T.saltos ? 22 * Math.abs(Math.sin(t * 8)) : 0;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.sabe, T.quitarlo2], [1, 1.05])}>
        <Texto x={540} y={650} size={36} color={C.grey} op={aparece(t, T.sabe) * (1 - aparece(t, T.peritoneo))}>
          aún no se sabe del todo
        </Texto>
        <path d="M 200 760 Q 540 700 880 760 L 860 1350 Q 540 1420 220 1350 Z" fill="#E8B48E" opacity={0.35} />
        <path d="M 230 790 Q 540 735 850 790 L 832 1325 Q 540 1390 248 1325 Z" fill="none" stroke={C.cyan} strokeWidth={10} opacity={aparece(t, T.peritoneo)} />
        <ellipse cx={540} cy={980 - salto} rx={200} ry={140} fill="#E89AA0" opacity={aparece(t, T.estomago)} />
        <Texto x={540} y={990 - salto} size={30} color="#5A2A3A" op={aparece(t, T.estomago)}>
          estómago lleno
        </Texto>
        <Texto x={540} y={700} size={38} color={C.cyan} op={aparece(t, T.peritoneo)}>
          peritoneo
        </Texto>
        <Texto x={540} y={1460} size={30} color={C.white} op={aparece(t, T.membrana)}>
          membrana que recubre el abdomen
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.roza} x={540} y={800} n={18} semilla="fl" velocidad={240} gravedad={0} vida={0.6} duracion={0.6} colores={[C.red, C.yellow]} />
    </>
  );
};

// E. Cómo quitarlo: baja el ritmo, respira hondo, aprieta la zona e inclínate hacia adelante
export const Quitar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const pasos: [string, number][] = [
    ["baja el ritmo", T.ritmo],
    ["respira hondo", T.hondo],
    ["aprieta la zona", T.aprieta],
    ["inclínate hacia adelante", T.inclinate],
  ];
  return (
    <Lienzo zoom={interpolate(t, [T.quitarlo2, T.eso], [1, 1.05])}>
      {pasos.map(([txt, d], i) => (
        <g key={i} opacity={aparece(t, d)}>
          <rect x={160} y={700 + i * 170} width={760} height={130} rx={28} fill={C.card} stroke="#3DFFA6" strokeWidth={4} />
          <Visto x={240} y={765 + i * 170} s={32} />
          <Texto x={300} y={780 + i * 170} size={38} color={C.white} anchor="start">
            {txt}
          </Texto>
        </g>
      ))}
    </Lienzo>
  );
};

// F. Cierre: eso es este dolor al correr (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
