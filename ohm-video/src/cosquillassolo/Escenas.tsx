import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cruz, Reloj, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cosquillassolo/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). El cerebelo predice las consecuencias sensoriales del propio movimiento y atenúa la
// sensación; Blakemore, Wolpert y Frith (UCL, 1998-2000): con un retraso de 200 ms en el robot, las cosquillas vuelven.
export const T = {
  dedos: 2.51, // dedos
  final: 4.44, // final
  cerebelo: 8.36, // cerebelo
  mueves: 9.82, // mueves
  coincide: 13.05, // coincide
  apaga: 14.51, // apaga
  ropa: 17.82, // ropa
  sorpresa: 20.29, // sorpresa
  donde: 22.55, // dónde
  yp: 24.58, // ¿Y
  brazo: 28.07, // brazo
  retraso: 32.00, // retraso
  volvian: 33.31, // volvían
  eso: 34.26, // eso
  fin: 36.29, // FIN
};

const PIEL = "#F0C8A0";
const FONDO = "#2A2040";

// Mano abierta (palma hacia arriba) con dedos; `dedo` 0..1 mueve el índice
const Mano: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly dedo?: number; readonly giro?: number }> = ({ x, y, s = 1, dedo = 0, giro = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${giro}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={110} ry={130} fill={PIEL} />
    {[-75, -25, 25, 75].map((dx, i) => (
      <rect key={dx} x={dx - 20} y={-260 + (i === 1 ? dedo * 40 : 0)} width={40} height={160} rx={20} fill={PIEL} transform={i === 1 ? `rotate(${-dedo * 10} ${dx} -100)` : undefined} />
    ))}
    <rect x={-170} y={-60} width={40} height={130} rx={20} fill={PIEL} transform="rotate(-40 -150 0)" />
    <rect x={-50} y={110} width={100} height={140} fill={PIEL} />
  </g>
);

// Cerebro de perfil con el cerebelo resaltado (`brillo` 0..1)
const Cerebro: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly brillo?: number }> = ({ x, y, s = 1, brillo = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -200 20 C -220 -120 -80 -200 40 -180 C 180 -170 230 -60 200 30 C 170 80 100 90 60 70 L -150 80 C -190 70 -200 50 -200 20 Z" fill="#F0A0B0" />
    {[-120, -40, 40, 120].map((dx) => (
      <path key={dx} d={`M ${dx} -160 q 30 60 -10 120`} stroke="#C87080" strokeWidth={8} fill="none" />
    ))}
    <ellipse cx={130} cy={100} rx={90} ry={55} fill={brillo > 0 ? C.yellow : "#D88090"} opacity={0.6 + 0.4 * brillo} />
    {Array.from({ length: 4 }, (_, i) => (
      <path key={i} d={`M ${60 + i * 10} ${80 + i * 12} q 70 -10 140 0`} stroke="#A85060" strokeWidth={4} fill="none" />
    ))}
    <rect x={40} y={130} width={40} height={110} rx={16} fill="#E890A0" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Mano x={420} y={1250} s={1.1} giro={-20} />
    <Mano x={700} y={1050} s={0.9} giro={160} dedo={0.5 + 0.5 * Math.sin(t * 10)} />
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué no puedes hacerte cosquillas?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.dedos], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Tus propios dedos casi no te hacen nada + bucle abierto (cómo engañaron al cerebro con un robot)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.dedos, T.cerebelo], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Mano x={420} y={1250} s={1.1} giro={-20} />
      <Mano x={700} y={1050} s={0.9} giro={160} dedo={0.5 + 0.5 * Math.sin(t * 10)} />
      <Tarjeta x={190} y={640} w={700} h={100} op={aparece(t, T.dedos)}>
        <Texto x={540} y={706} size={42} color={C.white}>
          casi no sientes nada
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.cerebelo} texto="el truco del robot: al final" />
    </Lienzo>
  );
};

// C. El cerebelo calcula qué vas a sentir; si coincide con lo esperado, apaga buena parte de la sensación
export const Prediccion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const senal = 1 - 0.75 * aparece(t, T.apaga);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cerebelo, T.ropa], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Cerebro x={540} y={940} s={1.1} brillo={aparece(t, T.cerebelo)} />
        <g opacity={aparece(t, T.mueves)}>
          <Burbujita x={300} y={1300} texto="espero: toque aquí" />
          <Mano x={760} y={1340} s={0.5} giro={-10} />
        </g>
        <g opacity={aparece(t, T.coincide)}>
          <Visto x={300} y={1420} s={50} />
          <rect x={560} y={1430} width={400 * senal} height={34} rx={17} fill={C.red} />
          <Texto x={760} y={1500} size={30} color={C.white}>
            sensación
          </Texto>
        </g>
        <Texto x={540} y={650} size={46} color={C.yellow} op={aparece(t, T.cerebelo)}>
          el cerebelo
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.apaga} x={760} y={1446} tam={90} color={C.cyan} />
    </>
  );
};

// Bocadillo simple de pensamiento
const Burbujita: React.FC<{ readonly x: number; readonly y: number; readonly texto: string }> = ({ x, y, texto }) => (
  <g>
    <rect x={x - 200} y={y - 50} width={400} height={90} rx={45} fill="#FFFFFF" />
    <Texto x={x} y={y + 10} size={30} color="#2A2040">
      {texto}
    </Texto>
  </g>
);

// D. Por eso no notas la ropa todo el día; las cosquillas necesitan sorpresa: no saber dónde ni cuándo
export const Sorpresa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ropa, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <g opacity={1 - aparece(t, T.sorpresa)}>
          <path d="M 340 820 L 440 760 Q 540 820 640 760 L 740 820 L 820 960 L 740 1000 L 720 1400 L 360 1400 L 340 1000 L 260 960 Z" fill={C.cyan} />
          <Cruz x={540} y={1080} s={80} op={aparece(t, T.ropa + 0.3)} />
          <Texto x={540} y={650} size={44} color={C.white}>
            tampoco notas tu ropa
          </Texto>
        </g>
        <g opacity={aparece(t, T.sorpresa)}>
          <Texto x={540} y={650} size={50} color={C.yellow}>
            ¡sorpresa!
          </Texto>
          <Texto x={330} y={1000} size={160} color={C.white} op={aparece(t, T.donde)}>
            ?
          </Texto>
          <Texto x={330} y={1120} size={40} color={C.cyan} op={aparece(t, T.donde)}>
            dónde
          </Texto>
          <Reloj x={750} y={940} r={110} frac={(t * 0.5) % 1} color={C.cyan} op={aparece(t, T.donde + 0.5)} />
          <Texto x={750} y={1120} size={40} color={C.cyan} op={aparece(t, T.donde + 0.5)}>
            cuándo
          </Texto>
          <Mano x={540} y={1360} s={0.6} giro={180} dedo={0.5 + 0.5 * Math.sin(t * 12)} />
        </g>
      </Lienzo>
      <Onda t={t} d={T.sorpresa} x={540} y={900} r={300} color={C.yellow} />
    </>
  );
};

// E. ¿Y el robot? En Londres, voluntarios movían un brazo robótico que les tocaba la mano; con un retraso, las cosquillas volvían
export const Robot: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ret = aparece(t, T.retraso);
  const mov = Math.sin(t * 6);
  const movRobot = Math.sin(t * 6 - ret * 1.6);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#1A2030" />
        <g opacity={aparece(t, T.brazo)}>
          <rect x={620} y={760} width={60} height={240} fill="#9AA0B0" />
          <g transform={`translate(650 1000) rotate(${20 * movRobot})`}>
            <rect x={-24} y={0} width={48} height={220} fill="#B8C0D0" />
            <circle cx={0} cy={0} r={34} fill="#6A7080" />
            <circle cx={0} cy={230} r={18} fill={C.red} />
          </g>
          <rect x={520} y={720} width={260} height={60} rx={10} fill="#6A7080" />
        </g>
        <g transform={`translate(${260 + 30 * mov} 1060)`} opacity={aparece(t, T.brazo)}>
          <rect x={-30} y={-20} width={60} height={90} rx={10} fill="#4A4A5A" />
          <circle cx={0} cy={-34} r={18} fill={C.yellow} />
        </g>
        <Mano x={700} y={1380} s={0.6} giro={-90} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          ¿y el robot?
        </Texto>
        <Tarjeta x={140} y={1420} w={800} h={90} op={ret}>
          <Texto x={540} y={1480} size={38} color={C.yellow}>
            con retraso: ¡vuelven las cosquillas!
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.volvian} x={700} y={1260} tam={110} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso no puedes hacerte cosquillas (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
