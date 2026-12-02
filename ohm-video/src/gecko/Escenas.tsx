import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Flecha, Medidor } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/gecko/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Setas y espátulas del gecko: fuerzas de van der Waals (Autumn et al., Nature 2000); pinzas gecko del JPL.
export const T = {
  techo: 0.87, // techo
  pared: 2.84, // pared
  vidrio: 3.71, // vidrio
  pegamento: 6.47, // pegamento
  final: 7.78, // final
  millones: 11.71, // millones
  pelitos: 12.36, // pelitos
  puntas: 15.71, // puntas
  superficie: 19.56, // superficie
  atraccion: 20.80, // atracción
  moleculas: 22.33, // moléculas
  sola: 24.22, // sola
  sumadas: 25.67, // sumadas
  sostienen: 27.56, // sostienen
  soltarse: 29.16, // soltarse
  inclina: 29.96, // inclina
  cinta: 33.60, // cinta
  invento2: 34.55, // invento
  cintas: 35.49, // cintas
  robots: 37.09, // robots
  asi: 39.42, // Así
  fin: 40.95, // FIN
};

const GECKO = "#7ACA5A";

const Gecko: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly r?: number; readonly t: number; readonly op?: number }> = ({ x, y, s = 1, r = 0, t, op = 1 }) => {
  const a = 12 * Math.sin(t * 6);
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={op}>
      <path d="M 100 0 Q 200 30 260 -20" stroke={GECKO} strokeWidth={22} fill="none" strokeLinecap="round" />
      <ellipse cx={0} cy={0} rx={110} ry={40} fill={GECKO} />
      <ellipse cx={-140} cy={0} rx={50} ry={34} fill={GECKO} />
      <circle cx={-160} cy={-16} r={10} fill="#1A1A1A" />
      {[[-60, 1], [60, -1]].map(([lx, sgn], i) => (
        <g key={i}>
          <path d={`M ${lx} -30 L ${lx - 20 + a * sgn} -80`} stroke={GECKO} strokeWidth={16} strokeLinecap="round" />
          <path d={`M ${lx} 30 L ${lx - 20 - a * sgn} 80`} stroke={GECKO} strokeWidth={16} strokeLinecap="round" />
          {[-1, 0, 1].map((k) => (
            <circle key={k} cx={lx - 20 + a * sgn + k * 12} cy={-88} r={8} fill="#5AAA4A" />
          ))}
          {[-1, 0, 1].map((k) => (
            <circle key={k} cx={lx - 20 - a * sgn + k * 12} cy={88} r={8} fill="#5AAA4A" />
          ))}
        </g>
      ))}
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={120} fill="#8C88A8" />
    <Gecko x={520 + 20 * Math.sin(t)} y={760} s={1.4} r={180} t={t} />
    <Texto x={880} y={1100} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo camina por el techo?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.pared], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={GECKO} />
    </>
  );
};

// B. Corre por la pared, el vidrio y boca abajo por el techo, sin pegamento + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const vid = aparece(t, T.vidrio);
  return (
    <Lienzo zoom={interpolate(t, [T.pared, T.millones], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={120} fill="#8C88A8" />
      <rect x={760} y={680} width={380} height={840} fill="#6AC8FF" opacity={0.2 * vid} stroke="#BFE8FF" strokeWidth={4} />
      <Gecko x={interpolate(t, [T.pared, T.pegamento], [300, 860], clamp)} y={interpolate(t, [T.pared, T.pegamento], [1300, 900], clamp)} s={0.9} r={-60} t={t} />
      <Texto x={540} y={1440} size={34} color={C.white} op={aparece(t, T.pegamento)}>
        ¡sin pegamento!
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.millones} texto="el invento que copia sus patas: al final" />
    </Lienzo>
  );
};

// C. Millones de pelitos microscópicos en sus dedos; cada uno se divide en cientos de puntas más finas
export const Pelitos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.millones, T.superficie], [1, 1.05])}>
        <rect x={140} y={700} width={800} height={160} rx={60} fill={GECKO} />
        <Texto x={540} y={800} size={30} color="#1A3A1A">
          dedo del gecko
        </Texto>
        {new Array(16).fill(0).map((_, i) => (
          <line key={i} x1={180 + i * 48} y1={860} x2={180 + i * 48} y2={1060} stroke="#5AAA4A" strokeWidth={8} opacity={aparece(t, T.pelitos + i * 0.03)} />
        ))}
        <g opacity={aparece(t, T.puntas)} transform="translate(540 1260)">
          <line x1={0} y1={-140} x2={0} y2={0} stroke="#5AAA4A" strokeWidth={14} />
          {new Array(9).fill(0).map((_, k) => (
            <line key={k} x1={0} y1={0} x2={-160 + k * 40} y2={120} stroke="#8ADA6A" strokeWidth={4} />
          ))}
        </g>
        <Texto x={540} y={1440} size={30} color="#8ADA6A" op={aparece(t, T.puntas)}>
          cada pelito: cientos de puntas
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.puntas} x={540} y={1380} tam={60} color="#8ADA6A" />
    </>
  );
};

// D. Las puntas se acercan tanto que aparece una atracción entre moléculas; sumadas, lo sostienen
export const Atraccion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.superficie, T.soltarse], [1, 1.05])}>
        <rect x={-60} y={1100} width={1200} height={420} fill="#8C88A8" />
        {new Array(12).fill(0).map((_, i) => (
          <g key={i}>
            <line x1={150 + i * 70} y1={760} x2={160 + i * 70} y2={1090} stroke="#8ADA6A" strokeWidth={5} opacity={aparece(t, T.superficie)} />
            <Flecha x1={160 + i * 70} y1={1140} x2={160 + i * 70} y2={1096} color={C.yellow} grosor={4} brillo={false} op={aparece(t, T.atraccion)} />
          </g>
        ))}
        <Texto x={540} y={700} size={32} color={C.white} op={aparece(t, T.moleculas)}>
          atracción entre moléculas
        </Texto>
        <Medidor x={230} y={1300} w={620} valor={interpolate(t, [T.sola, T.sumadas + 0.6], [0.02, 0.95], clamp)} color={C.yellow} etiqueta={t < T.sumadas ? "una sola: casi nada" : "sumadas: ¡muchísimas!"} op={aparece(t, T.sola)} />
      </Lienzo>
      <Onda t={t} d={T.sostienen} x={540} y={1100} r={300} color={C.yellow} />
    </>
  );
};

// E. Para soltarse, inclina los dedos y despega los pelitos poco a poco, como una cinta
export const Soltar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const desp = interpolate(t, [T.inclina, T.cinta + 0.4], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.soltarse, T.invento2], [1, 1.05])}>
      <rect x={-60} y={1100} width={1200} height={420} fill="#8C88A8" />
      <path d={`M 140 1096 L ${140 + 600 * (1 - desp)} 1096 Q ${200 + 600 * (1 - desp)} 1096 ${260 + 600 * (1 - desp) + 200 * desp} ${1096 - 300 * desp}`} stroke={GECKO} strokeWidth={60} fill="none" strokeLinecap="round" />
      <Texto x={540} y={720} size={34} color={C.white} op={aparece(t, T.inclina)}>
        inclina los dedos y despega
      </Texto>
      <Texto x={540} y={1300} size={34} color="#1A1630" op={aparece(t, T.cinta)}>
        como quien quita una cinta
      </Texto>
    </Lienzo>
  );
};

// F. Hay cintas adhesivas y pinzas para robots espaciales que imitan sus pelitos
export const Invento: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.invento2, T.asi], [1, 1.06])}>
        <g opacity={aparece(t, T.cintas)} transform="translate(300 950)">
          <circle cx={0} cy={0} r={130} fill="#C8C8D8" />
          <circle cx={0} cy={0} r={60} fill="#1A1630" />
          <path d="M 130 0 L 220 80 L 220 140 L 110 60 Z" fill="#C8C8D8" />
          <Texto x={0} y={210} size={30} color={C.white}>
            cintas adhesivas
          </Texto>
        </g>
        <g opacity={aparece(t, T.robots)} transform="translate(780 950)">
          <rect x={-60} y={-160} width={120} height={140} rx={20} fill="#9A96B0" />
          <path d="M -60 -20 L -100 80 M 60 -20 L 100 80" stroke="#9A96B0" strokeWidth={20} strokeLinecap="round" />
          <rect x={-130} y={80} width={60} height={20} fill={GECKO} />
          <rect x={70} y={80} width={60} height={20} fill={GECKO} />
          <Texto x={0} y={210} size={30} color={C.white}>
            pinzas para robots espaciales
          </Texto>
        </g>
        <Texto x={540} y={1360} size={34} color="#8ADA6A" op={aparece(t, T.robots)}>
          copian sus pelitos
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.robots} x={780} y={850} tam={70} color="#8ADA6A" />
    </>
  );
};

// G. Cierre: así camina por el techo (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
