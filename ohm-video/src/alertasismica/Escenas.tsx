import { interpolate } from "remotion";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/alertasismica/narracion.wav (voz x1,10), sacados con Whisper.
// La franja y 230-330 queda libre para los subtítulos.
export const T = {
  ciudad: 2.18, // ciudad
  alerta: 3.30, // alerta
  temblar: 5.80, // temblar
  final: 6.74, // final
  segundos: 7.80, // segundos
  capital: 10.30, // capital
  lejos: 11.12, // lejos
  costa: 11.94, // costa
  pacifico: 12.36, // pac
  sensores: 13.80, // sensores
  ondas: 15.42, // ondas
  rapidas: 16.94, // rapidas
  debiles: 17.66, // debiles
  detectan: 19.00, // detectan
  radio: 20.62, // radio
  ciudad2: 21.10, // ciudad
  luz: 23.76, // luz
  sacuden: 24.80, // sacuden
  kilometros: 25.88, // kil
  ventaja: 27.80, // ventaja
  costa2: 29.52, // costa
  minuto: 31.46, // minuto
  cerca: 32.88, // cerca
  tiempo: 33.98, // tiempo
  japon: 34.70, // jap
  porEso: 36.48, // por
  fin: 38.16, // FIN
};

const Ciudad: React.FC<{ readonly t: number; readonly tiembla?: number }> = ({ t, tiembla = 0 }) => {
  const dx = tiembla * 10 * Math.sin(t * 40);
  const edif = [
    [100, 260], [220, 380], [340, 300], [460, 440], [580, 340], [700, 400], [820, 280], [940, 360],
  ];
  return (
    <g transform={`translate(${dx} 0)`}>
      {edif.map(([x, h], k) => (
        <g key={k}>
          <rect x={x - 50} y={1420 - h} width={100} height={h} fill={k % 2 ? "#3A3E5A" : "#4A4E6A"} />
          {new Array(Math.floor(h / 60)).fill(0).map((_, j) => (
            <rect key={j} x={x - 30} y={1440 - h + j * 60} width={60} height={20} fill="#F0D070" opacity={0.5} />
          ))}
        </g>
      ))}
      <rect x={0} y={1420} width={1080} height={100} fill="#2A2440" />
    </g>
  );
};

const Altavoz: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly suena: number }> = ({ x, y, t, suena }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-8} y={0} width={16} height={260} fill="#8C92A4" />
    <path d="M -10 -40 L 40 -70 L 40 30 L -10 0 Z" fill="#DDE2EA" />
    <rect x={-40} y={-40} width={30} height={40} fill="#A8AEBC" />
    {suena > 0
      ? [0, 1, 2].map((k) => {
          const u = (t * 1.2 + k / 3) % 1;
          return <path key={k} d={`M ${60 + u * 120} -110 Q ${100 + u * 140} -20 ${60 + u * 120} 70`} stroke={C.red} strokeWidth={8} fill="none" opacity={suena * (1 - u)} />;
        })
      : null}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Ciudad t={t} />
    <Altavoz x={230} y={820} t={t} suena={1} />
    <Texto x={880} y={600} size={130} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo suena antes del sismo?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.ciudad], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. En Ciudad de México la alerta puede sonar antes de que empiece a temblar + bucle
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.ciudad, T.capital], [1, 1.04])}>
      <Ciudad t={t} tiembla={aparece(t, T.temblar + 0.8)} />
      <Altavoz x={230} y={820} t={t} suena={aparece(t, T.alerta)} />
      <Texto x={620} y={760} size={40} color={C.red} op={aparece(t, T.alerta)}>
        ¡alerta sísmica!
      </Texto>
      <Texto x={620} y={820} size={32} color={C.white} op={aparece(t, T.temblar)}>
        ...antes de que tiemble
      </Texto>
      <g opacity={aparece(t, T.final)}>
        <Texto x={540} y={470} color={C.white} size={34}>
          ¿cuántos segundos te da?: al final
        </Texto>
        <rect x={290} y={495} width={500} height={16} rx={8} fill="#2A2440" />
        <rect x={290} y={495} width={500 * interpolate(t, [T.final, T.capital], [0, 1], clamp)} height={16} rx={8} fill={C.yellow} />
      </g>
    </Lienzo>
  );
};

// Mapa simplificado: costa del Pacífico abajo a la izquierda, CDMX arriba a la derecha
const CDMX = [790, 760];
const EPI = [250, 1300];
const Mapa: React.FC = () => (
  <g>
    <rect x={60} y={640} width={960} height={840} rx={30} fill="#1E3A5A" />
    <path d="M 60 1480 L 60 1250 Q 300 1150 520 1260 Q 760 1380 1020 1300 L 1020 640 L 60 640 Z" fill="#3A5A3A" />
    <Texto x={250} y={1440} size={30} color="#8AC8E8">
      océano Pacífico
    </Texto>
    <circle cx={CDMX[0]} cy={CDMX[1]} r={22} fill={C.yellow} />
    <Texto x={CDMX[0]} y={CDMX[1] - 40} size={30} color={C.yellow}>
      CDMX
    </Texto>
  </g>
);

const Sensor: React.FC<{ readonly x: number; readonly y: number; readonly on: number }> = ({ x, y, on }) => (
  <path d={`M ${x} ${y - 26} L ${x + 24} ${y + 16} L ${x - 24} ${y + 16} Z`} fill={on > 0.5 ? "#5AD08A" : "#8C92A4"} />
);

// C. Muchos sismos nacen lejos, en la costa del Pacífico; allí los sensores detectan las primeras ondas, rápidas y débiles
export const Costa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = interpolate(t, [T.ondas, T.radio], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.capital, T.radio], [1, 1.04])}>
        <Mapa />
        <g opacity={aparece(t, T.costa)}>
          <path d={`M ${EPI[0]} ${EPI[1] - 40} l 12 28 l 30 2 l -24 18 l 9 30 l -27 -17 l -27 17 l 9 -30 l -24 -18 l 30 -2 Z`} fill={C.red} />
        </g>
        {[[380, 1180], [560, 1250], [190, 1180]].map(([x, y], k) => (
          <g key={k} opacity={aparece(t, T.sensores)}>
            <Sensor x={x} y={y} on={aparece(t, T.detectan - 0.6)} />
          </g>
        ))}
        {aparece(t, T.ondas) > 0 ? <circle cx={EPI[0]} cy={EPI[1] - 20} r={40 + 260 * p} fill="none" stroke={C.cyan} strokeWidth={4} strokeDasharray="10 10" opacity={0.8} /> : null}
        <Texto x={540} y={600} size={38} color={C.white} op={aparece(t, T.lejos) * (1 - aparece(t, T.rapidas))}>
          nacen lejos, en la costa
        </Texto>
        <Texto x={540} y={600} size={36} color={C.cyan} op={aparece(t, T.rapidas)}>
          primeras ondas: rápidas y débiles
        </Texto>
      </Lienzo>
      <Flash t={t} d={T.costa} color={C.red} />
    </>
  );
};

// D. La radio viaja casi a la velocidad de la luz; las ondas que sacuden, a pocos km por segundo
export const Carrera: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const radio = interpolate(t, [T.radio, T.radio + 0.4], [0, 1], clamp);
  const s = interpolate(t, [T.sacuden, T.ventaja + 2], [0, 0.45], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.radio, T.ventaja], [1, 1.04])}>
        <Mapa />
        <path d={`M ${EPI[0]} ${EPI[1] - 20} L ${CDMX[0]} ${CDMX[1]}`} stroke={C.grey} strokeWidth={3} strokeDasharray="10 12" />
        <path d={`M ${EPI[0]} ${EPI[1] - 20} L ${EPI[0] + (CDMX[0] - EPI[0]) * radio} ${EPI[1] - 20 + (CDMX[1] - EPI[1] + 20) * radio}`} stroke={C.yellow} strokeWidth={10} />
        <circle cx={EPI[0]} cy={EPI[1] - 20} r={60 + 900 * s} fill="none" stroke={C.red} strokeWidth={14} opacity={aparece(t, T.sacuden)} />
        <Texto x={540} y={600} size={38} color={C.yellow} op={aparece(t, T.radio)}>
          señal de radio: casi como la luz
        </Texto>
        <Texto x={540} y={1540} size={34} color={C.red} op={aparece(t, T.sacuden)}>
          ondas que sacuden: pocos km/s
        </Texto>
      </Lienzo>
      <Flash t={t} d={T.radio} color={C.yellow} />
    </>
  );
};

// E. Si nace en la costa, la alerta suena hasta un minuto antes; si nace cerca, apenas hay tiempo
export const Ventaja: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cerca = aparece(t, T.cerca);
  const seg = cerca > 0.5 ? interpolate(t, [T.cerca, T.tiempo + 0.6], [8, 0], clamp) : interpolate(t, [T.minuto, T.cerca], [60, 52], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ventaja, T.japon], [1, 1.04])}>
        <g transform="translate(540 1000)">
          <circle cx={0} cy={0} r={260} fill="#1A1636" stroke={cerca > 0.5 ? C.red : "#5AD08A"} strokeWidth={16} />
          <Texto x={0} y={50} size={150} color={cerca > 0.5 ? C.red : "#5AD08A"}>
            {`${Math.round(seg)}`}
          </Texto>
          <Texto x={0} y={120} size={36} color={C.white}>
            segundos
          </Texto>
        </g>
        <Texto x={540} y={600} size={38} color="#5AD08A" op={aparece(t, T.costa2) * (1 - cerca)}>
          sismo en la costa: hasta un minuto
        </Texto>
        <Texto x={540} y={600} size={38} color={C.red} op={cerca}>
          sismo cerca: apenas hay tiempo
        </Texto>
      </Lienzo>
      <Flash t={t} d={T.minuto} color="#5AD08A" />
    </>
  );
};

// F. Japón tiene un sistema parecido
export const Japon: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.japon, T.porEso], [1, 1.04])}>
      <g transform="translate(540 900)">
        <rect x={-180} y={-120} width={360} height={240} fill="#F4F4F4" />
        <circle cx={0} cy={0} r={72} fill="#C8102E" />
      </g>
      <g transform="translate(540 1250)">
        <rect x={-90} y={-150} width={180} height={300} rx={26} fill="#1A1A24" stroke="#5A6070" strokeWidth={6} />
        <rect x={-72} y={-110} width={144} height={80} rx={10} fill={C.red} opacity={0.6 + 0.4 * Math.sin(t * 8)} />
      </g>
      <Texto x={540} y={620} size={40} color={C.white} op={aparece(t, T.japon)}>
        Japón: un sistema parecido
      </Texto>
    </Lienzo>
  );
};

// G. Cierre: vuelve a la imagen del inicio (bucle)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [T.fin, T.fin + 0.4], [1, 0], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.porEso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={q} />
    </Lienzo>
  );
};
