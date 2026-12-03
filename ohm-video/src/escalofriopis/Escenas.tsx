import { interpolate } from "remotion";
import { Destello, Onda, sacudida } from "../components/Efectos";
import { BucleAbierto, Emoji, Flecha, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/escalofriopis/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). «Post-micturition convulsion syndrome»: sin estudios concluyentes; dos hipótesis: pérdida de calor
// y respuesta del sistema nervioso (bajada de presión al relajarse -> descarga simpática). Más frecuente en hombres de pie.
export const T = {
  veces: 1.82, // veces
  final: 5.89, // final
  comun: 8.73, // común
  temperatura: 10.54, // temperatura
  calor: 14.98, // calor
  tiembla: 16.22, // tiembla
  nervioso: 18.98, // nervioso
  presion: 21.67, // presión
  adrenalina: 24.95, // adrenalina
  escalofrio: 28.04, // escalofrío
  yp: 30.06, // ¿Y
  pie: 32.51, // pie
  eso: 35.78, // eso
  fin: 37.24, // FIN
};

const FONDO = "#1E2A34";

// Ondas de temblor alrededor de una figura
const Temblor: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly op?: number }> = ({ x, y, t, op = 1 }) => (
  <g opacity={op} stroke={C.cyan} strokeWidth={6} fill="none" strokeLinecap="round">
    {[-1, 1].map((l) =>
      [0, 1, 2].map((i) => <path key={`${l}${i}`} d={`M ${x + l * (110 + i * 30)} ${y - 80 + 4 * Math.sin(t * 30 + i)} l ${l * 14} 30 l ${-l * 14} 30 l ${l * 14} 30`} opacity={1 - i * 0.25} />),
    )}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <g transform={`translate(${3 * Math.sin(t * 40)} 0)`}>
      <Persona x={480} y={1260} s={1.9} color="#5A6A8A" />
    </g>
    <Temblor x={480} y={1000} t={t} />
    <Emoji x={800} y={1180} s={200}>
      🚽
    </Emoji>
    <Texto x={840} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué tiemblas al orinar?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.veces], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Un escalofrío de pies a cabeza + bucle abierto (por qué más en hombres)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sube = interpolate(t, [T.veces + 1, T.veces + 2.6], [1400, 760], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.veces, T.comun], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Persona x={540} y={1300} s={2.2} color="#5A6A8A" />
      <rect x={380} y={sube} width={320} height={40} rx={20} fill={C.cyan} opacity={0.5} />
      <Emoji x={820} y={820} s={130} op={aparece(t, T.veces + 0.4)}>
        🥶
      </Emoji>
      <BucleAbierto t={t} d={T.final} hasta={T.comun} texto="por qué más en hombres: al final" />
    </Lienzo>
  );
};

// C. Hipótesis 1: temperatura. La orina sale a 37 °C, pierdes calor y tiemblas para recuperarlo
export const Calor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const dx = sacudida(t, T.tiembla, 10, 1.2).dx;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.comun, T.nervioso], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <g transform={`translate(${dx} 0)`}>
          <Persona x={420} y={1280} s={2} color="#5A6A8A" />
        </g>
        <g opacity={aparece(t, T.temperatura)}>
          <rect x={760} y={800} width={60} height={420} rx={30} fill="#2A2440" stroke={C.white} strokeWidth={4} />
          <rect x={772} y={interpolate(t, [T.calor - 0.5, T.calor + 1], [860, 1000], clamp)} width={36} height={interpolate(t, [T.calor - 0.5, T.calor + 1], [350, 210], clamp)} rx={18} fill={C.red} />
          <circle cx={790} cy={1240} r={56} fill={C.red} />
        </g>
        {t >= T.tiembla && <Temblor x={420} y={1020} t={t} />}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.comun)}>
          {t < T.temperatura ? "es muy común" : t < T.calor ? "hipótesis 1: la temperatura" : t < T.tiembla ? "pierdes un poco de calor" : "tiemblas para recuperarlo"}
        </Texto>
        <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.temperatura + 1)}>
          <Texto x={540} y={1446} size={42} color={C.yellow}>
            la orina sale a 37 °C
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.tiembla} x={420} y={1080} r={280} color={C.cyan} />
    </>
  );
};

// D. Hipótesis 2: sistema nervioso. Al relajarte baja la presión -> chorro de adrenalina -> escalofrío
export const Nervios: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = interpolate(t, [T.presion - 0.3, T.presion + 1.2], [0.8, 0.45], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.nervioso, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.adrenalina ? (
          <g opacity={aparece(t, T.presion - 0.4)}>
            <circle cx={540} cy={1060} r={240} fill="#2A2440" stroke={C.white} strokeWidth={6} />
            {Array.from({ length: 9 }, (_, i) => {
              const a = Math.PI * (0.8 + (i / 8) * 1.4);
              return <line key={i} x1={540 + Math.cos(a) * 200} y1={1060 + Math.sin(a) * 200} x2={540 + Math.cos(a) * 225} y2={1060 + Math.sin(a) * 225} stroke={C.grey} strokeWidth={6} />;
            })}
            <line x1={540} y1={1060} x2={540 + Math.cos(Math.PI * (0.8 + p * 1.4)) * 180} y2={1060 + Math.sin(Math.PI * (0.8 + p * 1.4)) * 180} stroke={C.red} strokeWidth={12} strokeLinecap="round" />
            <circle cx={540} cy={1060} r={18} fill={C.red} />
          </g>
        ) : (
          <g>
            <Emoji x={540} y={1060} s={260} op={aparece(t, T.adrenalina)}>
              ⚡
            </Emoji>
            {t >= T.escalofrio && <Temblor x={540} y={1060} t={t} />}
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.nervioso)}>
          {t < T.presion ? "hipótesis 2: los nervios" : t < T.adrenalina ? "baja la presión de la sangre" : t < T.escalofrio ? "un chorro de adrenalina" : "y eso da el escalofrío"}
        </Texto>
        <Tarjeta x={240} y={1400} w={600} h={100} op={aparece(t, T.escalofrio + 0.8)}>
          <Texto x={540} y={1466} size={44} color={C.yellow}>
            no es peligroso
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.adrenalina} x={540} y={1060} tam={140} color={C.yellow} />
    </>
  );
};

// E. ¿Y por qué más en hombres? Suelen orinar de pie: la bajada de presión se nota más
export const Hombres: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Persona x={400} y={1280} s={2.1} color="#4A6A9A" />
        <Flecha x1={700} y1={880} x2={700} y2={1220} color={C.red} op={aparece(t, T.pie + 0.6)} />
        <Texto x={760} y={1300} size={40} color={C.red} op={aparece(t, T.pie + 0.6)} anchor="start">
          presión
        </Texto>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.pie ? "¿y por qué más en hombres?" : "suelen orinar de pie"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.pie} x={400} y={1080} r={260} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso tiemblas al orinar (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
