import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/salhervir/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Aumento ebulloscópico: ~17 g de sal en 4 L sube ~0,08 °C.
export const T = {
  antes: 1.02, // antes
  echas: 2.22, // echas
  burbujea: 4.12, // burbujea
  final: 5.92, // final
  realidad: 8.60, // realidad
  contrario: 10.04, // contrario
  temperatura: 11.98, // temperatura
  particulas: 14.08, // partículas
  estorban: 15.44, // estorban
  vapor: 17.38, // vapor
  calentarla: 18.70, // calentarla
  minusculo: 21.24, // minúsculo
  cucharada: 22.48, // cucharada
  decima: 24.54, // décima
  tiempo: 26.30, // tiempo
  sabor: 28.58, // sabor
  burbujas: 29.56, // burbujas
  granos: 30.54, // granos
  apoyo: 31.98, // apoyo
  mentos: 35.74, // Mentos
  sal2: 37.14, // sal
  fin: 38.56, // FIN
};

const AGUA = "#3A8FD8";

const Olla: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t?: number; readonly hierve?: number }> = ({ x, y, s = 1, t = 0, hierve = 0.5 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-240} y={-140} width={480} height={300} rx={20} fill="#8A90A4" />
    <rect x={-220} y={-110} width={440} height={250} rx={12} fill={AGUA} opacity={0.85} />
    <rect x={-300} y={-120} width={60} height={24} rx={10} fill="#5A6070" />
    <rect x={240} y={-120} width={60} height={24} rx={10} fill="#5A6070" />
    {new Array(14).fill(0).map((_, i) => {
      const u = (t * (0.6 + hierve) + random(`ob${i}`)) % 1;
      return <circle key={i} cx={-190 + random(`ox${i}`) * 380} cy={120 - u * 220} r={6 + 10 * u} fill="#E9F4FF" opacity={(1 - u) * hierve} />;
    })}
    {[0, 1, 2, 3].map((i) => (
      <path key={`f${i}`} d={`M ${-150 + i * 100} 200 q -20 -40 0 -70 q 20 30 0 70 z`} fill={C.orange} opacity={0.6 + 0.4 * Math.sin(t * 8 + i)} />
    ))}
  </g>
);

const Salero: React.FC<{ readonly x: number; readonly y: number; readonly r?: number }> = ({ x, y, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d="M -50 100 L -40 -60 Q 0 -100 40 -60 L 50 100 Z" fill="#E9EEF5" />
    <rect x={-44} y={-80} width={88} height={30} rx={10} fill="#8A90A4" />
    {[-20, 0, 20].map((dx) => (
      <circle key={dx} cx={dx} cy={-70} r={4} fill="#3A3448" />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Olla x={500} y={1100} s={1.1} t={t} />
    <Salero x={820} y={820} r={150} />
    <Texto x={260} y={800} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿la sal hace hervir antes?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.echas], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#FFFFFF" />
    </>
  );
};

// B. Echas sal y burbujea como loca + bucle abierto (por qué burbujea)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const loca = interpolate(t, [T.burbujea - 0.3, T.burbujea + 0.3, T.final, T.final + 1], [0.3, 1.6, 1.6, 0.5], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.echas, T.realidad], [1, 1.05])}>
        <Olla x={540} y={1150} s={1.1} t={t} hierve={loca} />
        <Salero x={780} y={830} r={150} />
        {[0, 1, 2, 3, 4].map((i) => {
          const u = ((t - T.echas) * 1.4 + i / 5) % 1;
          return t > T.echas ? <circle key={i} cx={720 - u * 60 + i * 8} cy={900 + u * 140} r={5} fill="#FFFFFF" /> : null;
        })}
        <Texto x={540} y={1440} size={40} color={C.cyan} op={aparece(t, T.burbujea)}>
          ¡burbujea como loca!
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.realidad} texto="por qué burbujea al echarla: al final" />
      </Lienzo>
    </>
  );
};

// C. En realidad hace lo contrario: sube un poquito la temperatura de ebullición
export const Contrario: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sube = interpolate(t, [T.temperatura, T.temperatura + 1], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.realidad, T.particulas], [1, 1.05])}>
        <g transform="translate(540 1060)">
          <rect x={-40} y={-300} width={80} height={480} rx={40} fill="#E9EEF5" />
          <rect x={-22} y={-260 - 30 * sube} width={44} height={420 + 30 * sube} rx={22} fill={C.red} />
          <circle cy={190} r={70} fill={C.red} />
          <line x1={60} y1={-260} x2={160} y2={-260} stroke={C.white} strokeWidth={4} />
        </g>
        <Texto x={760} y={810} size={40} color={C.white} anchor="start">
          100 °C
        </Texto>
        <Flecha x1={700} y1={760} x2={700} y2={680} color={C.yellow} op={aparece(t, T.temperatura)} />
        <Texto x={540} y={660} size={44} color={C.yellow} op={aparece(t, T.contrario)}>
          ¡lo contrario!
        </Texto>
        <Texto x={540} y={1400} size={36} color={C.white} op={aparece(t, T.temperatura)}>
          sube la temperatura de ebullición
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Las partículas de sal estorban a las de agua para escapar como vapor
export const Particulas_: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.particulas, T.minusculo], [1, 1.05])}>
        <rect x={120} y={940} width={840} height={440} rx={20} fill={AGUA} opacity={0.5} />
        <line x1={120} y1={940} x2={960} y2={940} stroke="#BFE8FF" strokeWidth={6} />
        {new Array(24).fill(0).map((_, i) => {
          const x = 160 + (i % 8) * 105;
          const y = 990 + Math.floor(i / 8) * 120;
          const sal = i % 3 === 1;
          return <circle key={i} cx={x + 6 * Math.sin(t * 3 + i)} cy={y} r={sal ? 26 : 20} fill={sal ? "#FFFFFF" : "#6AB8FF"} opacity={sal ? aparece(t, T.particulas) : 1} />;
        })}
        {[0, 1, 2].map((i) => {
          const u = (t * 0.6 + i / 3) % 1;
          return <circle key={`v${i}`} cx={300 + i * 240} cy={930 - u * 220} r={20} fill="#6AB8FF" opacity={(1 - u) * (1 - 0.6 * aparece(t, T.estorban))} />;
        })}
        <Texto x={540} y={680} size={38} color={C.white} op={aparece(t, T.estorban)}>
          la sal estorba al vapor
        </Texto>
        <Texto x={540} y={1460} size={36} color={C.orange} op={aparece(t, T.calentarla)}>
          hay que calentar un poco más
        </Texto>
      </Lienzo>
    </>
  );
};

// E. Efecto minúsculo: con una cucharada, menos de una décima de grado; la sal es solo sabor
export const Minusculo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.minusculo, T.burbujas], [1, 1.05])}>
        <Cifra x={540} y={760} texto="< 0,1 °C" sub="con una cucharada en la olla" op={aparece(t, T.decima - 0.3)} color={C.cyan} w={560} />
        <Olla x={540} y={1170} s={0.9} t={t} />
        <Texto x={540} y={1460} size={36} color={C.yellow} op={aparece(t, T.sabor)}>
          la sal es solo para el sabor
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.decima} x={760} y={700} tam={70} color={C.cyan} />
    </>
  );
};

// F. Los granos son puntos de apoyo donde se forman burbujas de golpe, como el Mentos
export const Granos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.burbujas, T.sal2], [1, 1.06])}>
        <rect x={120} y={800} width={840} height={600} rx={20} fill={AGUA} opacity={0.55} />
        {new Array(6).fill(0).map((_, i) => {
          const gx = 220 + i * 130;
          const gy = 1000 + (i % 2) * 180;
          return (
            <g key={i}>
              <rect x={gx - 18} y={gy - 18} width={36} height={36} fill="#FFFFFF" transform={`rotate(${20 * i} ${gx} ${gy})`} opacity={aparece(t, T.granos)} />
              {[0, 1, 2].map((k) => {
                const u = (t * 1.3 + k / 3 + i * 0.1) % 1;
                return <circle key={k} cx={gx + 10 * Math.sin(k + t)} cy={gy - 30 - u * 160} r={8 + 12 * u} fill="none" stroke="#E9F4FF" strokeWidth={4} opacity={(1 - u) * aparece(t, T.apoyo)} />;
              })}
            </g>
          );
        })}
        <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.granos)}>
          cada grano: un punto de apoyo
        </Texto>
        <Texto x={540} y={1460} size={34} color={C.cyan} op={aparece(t, T.mentos)}>
          como el Mentos en el refresco
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.apoyo} x={540} y={1000} n={24} semilla="sg" velocidad={300} gravedad={-200} vida={0.8} duracion={0.3} colores={["#E9F4FF", "#FFFFFF"]} />
      <Onda t={t} d={T.mentos} x={540} y={1100} r={300} color={C.cyan} />
    </>
  );
};

// G. Cierre: la sal no hace hervir antes (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.sal2, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
