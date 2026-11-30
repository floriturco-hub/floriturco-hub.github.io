import { interpolate } from "remotion";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/botonascensor/narracion.wav (voz x1,10), sacados con Whisper.
// La franja y 230-330 queda libre para los subtítulos.
export const T = {
  aprietas: 2.16, // aprietas
  quiere: 4.96, // quiere
  final: 6.00, // final
  paises: 6.92, // pa
  estados: 8.70, // estados
  ley: 9.80, // ley
  abierta: 12.90, // abierta
  silla: 15.54, // silla
  desconectado: 20.54, // desconect
  bomberos: 22.68, // bomberos
  llave: 23.60, // llave
  apretando: 25.56, // apret
  controlas: 27.08, // controlas
  placebo: 29.92, // placebo
  semaforo: 31.24, // sem
  japon: 33.16, // jap
  conectado: 34.20, // conectado
  cierra: 35.72, // cierra
  pero: 36.72, // pero
  fin: 39.30, // FIN
};

const METAL = "#A8AEBC";

// Ascensor: puertas (abre 0..1 = abiertas) y panel con botones; pulsa resalta el botón de cerrar
const Ascensor: React.FC<{ readonly abre: number; readonly pulsa?: number; readonly x?: number; readonly s?: number }> = ({ abre, pulsa = 0, x = 430, s = 1 }) => {
  const w = 170 * (1 - abre);
  return (
    <g transform={`translate(${x} 1060) scale(${s})`}>
      <rect x={-210} y={-420} width={420} height={760} rx={10} fill="#1A1636" stroke={METAL} strokeWidth={12} />
      <rect x={-190} y={-400} width={380} height={720} fill="#2A2440" />
      <rect x={-190} y={-400} width={w} height={720} fill="#8C92A4" />
      <rect x={190 - w} y={-400} width={w} height={720} fill="#9AA0B2" />
      <line x1={-190 + w} y1={-400} x2={-190 + w} y2={320} stroke="#5A6070" strokeWidth={4} opacity={w > 2 ? 1 : 0} />
      {/* panel */}
      <g transform="translate(330 -40)">
        <rect x={-60} y={-150} width={120} height={300} rx={18} fill="#3A3E4A" stroke={METAL} strokeWidth={6} />
        <circle cx={0} cy={-70} r={38} fill="#5A6070" />
        <path d="M -24 -70 l 14 -14 l 0 28 Z M 24 -70 l -14 -14 l 0 28 Z" fill="#E8E6F0" />
        <circle cx={0} cy={50} r={38} fill={pulsa > 0.5 ? C.yellow : "#5A6070"} />
        <path d="M -6 50 l -18 -14 l 0 28 Z M 6 50 l 18 -14 l 0 28 Z" fill={pulsa > 0.5 ? "#1A1636" : "#E8E6F0"} />
      </g>
    </g>
  );
};

const Dedo: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly ritmo?: number }> = ({ x, y, t, ritmo = 0 }) => {
  const d = ritmo > 0 ? 18 * Math.max(0, Math.sin(t * ritmo)) : 0;
  return (
    <g transform={`translate(${x + d} ${y})`}>
      <rect x={0} y={-26} width={150} height={52} rx={26} fill="#E8B48A" />
      <ellipse cx={8} cy={0} rx={20} ry={18} fill="#F0C8A8" />
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Ascensor abre={0.6} pulsa={Math.sin(t * 6) > 0 ? 1 : 0} />
    <Dedo x={790} y={1070} t={t} ritmo={6} />
    <Texto x={880} y={600} size={130} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿este botón del ascensor funciona?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.aprietas], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Lo aprietas una y otra vez y la puerta cierra cuando quiere + bucle
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const abre = interpolate(t, [T.aprietas, T.quiere, T.quiere + 1.2], [0.9, 0.9, 0.1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.aprietas, T.estados], [1, 1.04])}>
      <Ascensor abre={abre} pulsa={Math.sin(t * 9) > 0 ? 1 : 0} />
      <Dedo x={790} y={1070} t={t} ritmo={9} />
      <Texto x={540} y={1500} size={38} color={C.white} op={aparece(t, T.quiere)}>
        ...y cierra cuando quiere
      </Texto>
      <g opacity={aparece(t, T.final)}>
        <Texto x={540} y={470} color={C.white} size={34}>
          ¿dónde sí funciona?: al final
        </Texto>
        <rect x={290} y={495} width={500} height={16} rx={8} fill="#2A2440" />
        <rect x={290} y={495} width={500 * interpolate(t, [T.final, T.estados], [0, 1], clamp)} height={16} rx={8} fill={C.yellow} />
      </g>
    </Lienzo>
  );
};

const Silla: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={C.cyan} strokeWidth={10} fill="none" strokeLinecap="round">
    <circle cx={0} cy={60} r={60} />
    <circle cx={0} cy={-110} r={22} fill={C.cyan} />
    <path d="M -10 -80 L -10 10 L 70 10 L 95 70" />
    <path d="M -10 -40 L 50 -40" />
  </g>
);

// C. En EE. UU., una ley de 1990 obliga a que la puerta espere abierta (silla de ruedas, muletas)
export const Ley: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const espera = interpolate(t, [T.abierta, T.desconectado], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.estados, T.desconectado], [1, 1.04])}>
        <Ascensor abre={1} x={380} s={0.9} />
        <g opacity={aparece(t, T.silla)}>
          <Silla x={380 - 100 + 160 * espera} y={1120} s={1.1} />
        </g>
        <Texto x={540} y={620} size={42} color={C.white} op={aparece(t, T.estados)}>
          EE. UU. · ley de 1990
        </Texto>
        <g opacity={aparece(t, T.abierta)}>
          <rect x={160} y={1440} width={600} height={24} rx={12} fill="#2A2440" />
          <rect x={160} y={1440} width={600 * espera} height={24} rx={12} fill={C.cyan} />
          <Texto x={460} y={1505} size={32} color={C.cyan}>
            la puerta debe esperar abierta
          </Texto>
        </g>
      </Lienzo>
      <Flash t={t} d={T.estados} color={C.white} />
    </>
  );
};

const Llave: React.FC<{ readonly x: number; readonly y: number; readonly op: number; readonly r?: number }> = ({ x, y, op, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} opacity={op}>
    <circle cx={0} cy={0} r={46} fill="none" stroke={C.red} strokeWidth={16} />
    <rect x={40} y={-10} width={180} height={20} rx={6} fill={C.red} />
    <rect x={170} y={10} width={18} height={36} fill={C.red} />
    <rect x={200} y={10} width={18} height={26} fill={C.red} />
  </g>
);

// D. El botón de cerrar está desconectado: solo funciona con la llave de bomberos
export const Desconectado: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const corte = aparece(t, T.desconectado);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.desconectado, T.apretando], [1, 1.04])}>
        <g transform="translate(540 980)">
          <rect x={-240} y={-330} width={480} height={660} rx={30} fill="#3A3E4A" stroke={METAL} strokeWidth={8} />
          <circle cx={0} cy={-170} r={70} fill="#5A6070" />
          <path d="M -44 -170 l 26 -26 l 0 52 Z M 44 -170 l -26 -26 l 0 52 Z" fill="#E8E6F0" />
          <circle cx={0} cy={50} r={70} fill="#5A6070" />
          <path d="M -12 50 l -32 -26 l 0 52 Z M 12 50 l 32 -26 l 0 52 Z" fill="#E8E6F0" />
          <path d="M 0 -100 L 0 -40 Q 0 0 -120 0 L -200 0" stroke="#5AD08A" strokeWidth={10} fill="none" />
          <path d={`M 0 120 L 0 ${190 - 30 * corte}`} stroke={C.orange} strokeWidth={10} />
          <path d={`M 0 ${240 + 30 * corte} L 0 300`} stroke={C.orange} strokeWidth={10} />
          {corte > 0.5 ? <path d="M -30 215 l 20 -15 l 10 25 l 20 -20" stroke={C.yellow} strokeWidth={6} fill="none" /> : null}
        </g>
        <Texto x={540} y={600} size={42} color={C.orange} op={corte}>
          botón de cerrar: desconectado
        </Texto>
        <Llave x={150} y={1420} op={aparece(t, T.bomberos)} r={-10 + 10 * Math.sin(t * 3)} />
        <Texto x={700} y={1430} size={34} color={C.red} op={aparece(t, T.llave)}>
          solo con llave de bomberos
        </Texto>
      </Lienzo>
      <Flash t={t} d={T.desconectado} color={C.orange} />
    </>
  );
};

// E. Lo seguimos apretando: sentir control acorta la espera. Botón placebo, como algunos del semáforo
export const Placebo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sem = aparece(t, T.semaforo);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.apretando, T.japon], [1, 1.04])}>
        <g opacity={1 - sem * 0.6}>
          <Ascensor abre={0.7} pulsa={Math.sin(t * 9) > 0 ? 1 : 0} x={380} s={0.8} />
          <Dedo x={680} y={1030} t={t} ritmo={9} />
        </g>
        <g opacity={aparece(t, T.controlas)} transform="translate(800 760)">
          <circle cx={0} cy={0} r={70} fill="none" stroke={C.yellow} strokeWidth={8} />
          <path d="M -30 0 l 22 22 l 40 -44" stroke={C.yellow} strokeWidth={10} fill="none" />
        </g>
        <Texto x={540} y={620} size={36} color={C.white} op={aparece(t, T.controlas)}>
          sentir control acorta la espera
        </Texto>
        <g opacity={sem} transform="translate(800 1180)">
          <rect x={-60} y={-130} width={120} height={200} rx={20} fill="#2A2A2A" />
          <circle cx={0} cy={-80} r={34} fill={C.red} />
          <circle cx={0} cy={10} r={34} fill="#3A3A3A" />
          <rect x={-40} y={90} width={80} height={90} rx={14} fill="#E8C040" />
          <circle cx={0} cy={135} r={22} fill="#1A1A1A" />
        </g>
      </Lienzo>
      <Flash t={t} d={T.placebo} color={C.yellow} />
    </>
  );
};

// F. En otros países, como Japón, suele estar conectado y la puerta sí cierra antes
export const Japon: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cierra = interpolate(t, [T.cierra, T.cierra + 0.6], [1, 0], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.japon, T.pero], [1, 1.04])}>
        <g transform="translate(540 700)" opacity={aparece(t, T.japon)}>
          <rect x={-120} y={-80} width={240} height={160} fill="#F4F4F4" />
          <circle cx={0} cy={0} r={48} fill="#C8102E" />
        </g>
        <Ascensor abre={cierra} pulsa={aparece(t, T.conectado)} x={430} s={0.75} />
        <Dedo x={700} y={1030} t={t} />
        <Texto x={540} y={1480} size={38} color="#5AD08A" op={aparece(t, T.cierra)}>
          aquí la puerta sí cierra antes
        </Texto>
      </Lienzo>
      <Flash t={t} d={T.cierra} color="#5AD08A" />
    </>
  );
};

// G. Cierre: vuelve a la imagen del inicio (bucle)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [T.fin, T.fin + 0.4], [1, 0], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.pero, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={q} />
    </Lienzo>
  );
};
