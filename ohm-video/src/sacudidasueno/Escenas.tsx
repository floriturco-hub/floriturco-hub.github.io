import { interpolate } from "remotion";
import { Destello, Onda, sacudida } from "../components/Efectos";
import { BucleAbierto, Emoji, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/sacudidasueno/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Sacudida hípnica (mioclonía del sueño): hasta ~70 % de la población. Hipótesis: el cerebro
// interpreta la relajación muscular como caída; teoría evolutiva de los primates que dormían en árboles (Coolidge).
export const T = {
  durmiendo: 2.62, // durmiendo
  final: 6.11, // final
  sacudida: 9.24, // sacudida
  cuatro: 12.22, // cuatro
  relajan: 14.91, // relajan
  cerebro: 17.20, // cerebro
  cayendo: 21.31, // cayendo
  agarres: 24.36, // agarres
  cansado: 27.42, // cansado
  yp: 29.43, // ¿Y
  arboles: 34.98, // árboles
  eso: 37.53, // eso
  fin: 38.98, // FIN
};

const FONDO = "#141A34";

// Cama con persona acostada; `salto` en px
const Cama: React.FC<{ readonly x: number; readonly y: number; readonly salto?: number }> = ({ x, y, salto = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-320} y={0} width={640} height={60} rx={14} fill="#6A4A3A" />
    <rect x={-320} y={-130} width={40} height={250} rx={10} fill="#6A4A3A" />
    <rect x={-300} y={-40} width={600} height={50} rx={20} fill="#E8E8F0" />
    <g transform={`translate(0 ${-salto})`}>
      <circle cx={-220} cy={-70} r={42} fill="#F0C8A0" />
      <rect x={-180} y={-90} width={420} height={70} rx={30} fill="#5A6AB0" />
    </g>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <circle cx={850} cy={760} r={70} fill="#F0E8C0" />
    <circle cx={880} cy={740} r={62} fill={FONDO} />
    <Cama x={540} y={1240} salto={Math.max(0, 40 * Math.sin(t * 2.4)) ** 1.2} />
    <Texto x={540} y={900} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué sientes que te caes?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.durmiendo], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Te estás durmiendo, sientes que caes y saltas + bucle abierto (los monos)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const salto = interpolate(t, [T.durmiendo + 2.1, T.durmiendo + 2.3, T.durmiendo + 2.8], [0, 70, 0], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.durmiendo, T.sacudida], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Cama x={540} y={1240} salto={salto} />
        {["z", "Z", "z"].map((z, i) => (
          <Texto key={i} x={340 + i * 50} y={1060 - i * 60} size={50 + i * 10} color={C.white} op={t < T.durmiendo + 2 ? 0.7 : 0}>
            {z}
          </Texto>
        ))}
        <BucleAbierto t={t} d={T.final} hasta={T.sacudida} texto="qué tienen que ver los monos: al final" />
      </Lienzo>
      <Onda t={t} d={T.durmiendo + 2.2} x={540} y={1180} r={300} color={C.yellow} />
    </>
  );
};

// C. Se llama sacudida hípnica: 3 de cada 4 personas. Al dormirte, los músculos se relajan de golpe
export const Nombre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.sacudida, T.cerebro], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.relajan ? (
          <g>
            {[0, 1, 2, 3].map((i) => (
              <Persona key={i} x={240 + i * 200} y={1250} s={1.5} color={i < 3 ? C.yellow : "#4A4A6A"} op={aparece(t, T.cuatro + i * 0.15)} />
            ))}
          </g>
        ) : (
          <g>
            <Cama x={540} y={1240} />
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M ${380 + i * 140} ${1060} q 30 ${interpolate(t, [T.relajan, T.relajan + 1], [-40, 30], clamp)} 60 0`} stroke={C.cyan} strokeWidth={8} fill="none" />
            ))}
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.sacudida)}>
          {t < T.cuatro ? "sacudida hípnica" : t < T.relajan ? "casi 3 de cada 4 personas" : "los músculos se relajan de golpe"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.sacudida} x={540} y={650} tam={110} color={C.yellow} />
    </>
  );
};

// D. Tu cerebro medio despierto lo interpreta como una caída y manda agarrarte; más con cansancio o café
export const Cerebro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cae = interpolate(t, [T.cayendo - 0.3, T.cayendo + 1.4], [0, 360], clamp);
  const dx = sacudida(t, T.agarres, 16, 0.5).dx;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cerebro, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.cansado ? (
          <g transform={`translate(${dx} 0)`}>
            <Emoji x={300} y={980} s={200}>
              🧠
            </Emoji>
            <Persona x={760} y={980 + cae} s={1.3} color="#5A6AB0" op={aparece(t, T.cayendo - 0.4)} />
          </g>
        ) : (
          <g>
            <Emoji x={360} y={1060} s={200} op={aparece(t, T.cansado)}>
              🥱
            </Emoji>
            <Emoji x={720} y={1060} s={200} op={aparece(t, T.cansado + 0.8)}>
              ☕
            </Emoji>
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.cerebro)}>
          {t < T.cayendo ? "tu cerebro, medio despierto..." : t < T.agarres ? "cree que estás cayendo" : t < T.cansado ? "¡agárrate!" : "pasa más con cansancio o café"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.agarres} x={540} y={1000} tam={140} color={C.red} />
    </>
  );
};

// E. ¿Y los monos? Un reflejo heredado de antepasados que dormían en los árboles
export const Monos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <rect x={500} y={900} width={80} height={620} fill="#5A3A2A" />
        <path d="M 540 960 L 860 900" stroke="#5A3A2A" strokeWidth={34} strokeLinecap="round" />
        <circle cx={540} cy={820} r={220} fill="#2A4A3A" />
        <circle cx={760} cy={880} r={140} fill="#2A4A3A" />
        <Emoji x={760} y={850} s={150} op={aparece(t, T.yp + 0.4)}>
          🐒
        </Emoji>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.arboles ? "¿y los monos?" : "dormían en los árboles"}
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.arboles)}>
          <Texto x={540} y={1466} size={42} color={C.yellow}>
            un reflejo para no caer
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.arboles} x={760} y={850} r={220} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso sientes que te caes (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
