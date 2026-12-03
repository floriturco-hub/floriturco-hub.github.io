import { interpolate } from "remotion";
import { Destello, Onda, Particulas, Rayo } from "../components/Efectos";
import { BucleAbierto, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/tormentasolar/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Evento Carrington (1-2 sep 1859): Richard Carrington observó la fulguración; la eyección de masa
// coronal llegó en ~17,6 h. Auroras en Cuba, Colombia y Hawái; telégrafos con chispas y operadores que transmitieron sin baterías.
// 23 jul 2012: una CME de intensidad similar cruzó la órbita terrestre (STEREO-A) una semana después de nuestro paso.
export const T = {
  ochocientos: 2.40, // ochocientos
  cuba: 4.66, // Cuba
  final: 6.33, // final
  carrington: 10.11, // Carrington
  destello: 11.16, // destello
  nube: 14.04, // nube
  choco: 16.00, // chocó
  ecuador: 19.20, // ecuador
  telegrafo: 20.66, // telégrafo
  incendiaron: 23.20, // incendiaron
  desconectadas: 26.47, // desconectadas
  yp: 27.64, // ¿Y
  satelites: 29.02, // satélites
  semanas: 31.93, // semanas
  doce: 33.24, // doce
  eso: 36.44, // eso
  fin: 38.55, // FIN
};

const NOCHE = "#0E1428";

// Cortinas de aurora
const Aurora: React.FC<{ readonly t: number; readonly op?: number; readonly y?: number }> = ({ t, op = 1, y = 620 }) => (
  <g opacity={op}>
    {[0, 1, 2].map((i) => (
      <path
        key={i}
        d={`M -60 ${y + 80 + i * 60} Q 200 ${y + 20 * Math.sin(t + i) + i * 60} 540 ${y + 90 + i * 60} T 1140 ${y + 60 + i * 60} L 1140 ${y + 260 + i * 60} L -60 ${y + 260 + i * 60} Z`}
        fill={["#3AE08A", "#A83AF0", "#3AE0D0"][i]}
        opacity={0.28}
      />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
    <Aurora t={t} />
    <path d="M -60 1340 L 200 1180 L 380 1300 L 600 1120 L 820 1280 L 1140 1160 L 1140 1520 L -60 1520 Z" fill="#1A2A1A" />
    <Emoji x={300} y={1400} s={110}>
      🇨🇴
    </Emoji>
    <Texto x={540} y={1000} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿auroras boreales en Colombia?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.ochocientos], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. 1859: hubo auroras en Cuba y en Colombia + bucle abierto (qué pasaría si ocurriera hoy)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.ochocientos, T.carrington], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
      <Aurora t={t} op={aparece(t, T.ochocientos + 1)} />
      <path d="M -60 1340 L 200 1180 L 380 1300 L 600 1120 L 820 1280 L 1140 1160 L 1140 1520 L -60 1520 Z" fill="#1A2A1A" />
      <Texto x={540} y={1000} size={60} color={C.white} op={aparece(t, T.ochocientos)}>
        1859
      </Texto>
      <Emoji x={300} y={1400} s={100} op={aparece(t, T.cuba)}>
        🇨🇺
      </Emoji>
      <Emoji x={780} y={1400} s={100} op={aparece(t, T.cuba + 0.6)}>
        🇨🇴
      </Emoji>
      <BucleAbierto t={t} d={T.final} hasta={T.carrington} texto="qué pasaría si ocurriera hoy: al final" />
    </Lienzo>
  );
};

// C. Carrington vio un destello enorme en el Sol; horas después una nube de partículas chocó con la Tierra: auroras casi en el ecuador
export const Carrington: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.nube, T.choco], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.carrington, T.telegrafo], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#08081A" />
        <circle cx={120} cy={1060} r={260} fill="#F0A030" />
        <circle cx={260} cy={980} r={30} fill="#FFFFF0" opacity={aparece(t, T.destello)} />
        {t >= T.nube && t < T.ecuador && (
          <ellipse cx={interpolate(k, [0, 1], [400, 820])} cy={1060} rx={60 + 80 * k} ry={120 + 60 * k} fill="#F0D060" opacity={0.45} />
        )}
        <circle cx={900} cy={1060} r={90} fill="#3A7AC0" />
        {t >= T.choco && <circle cx={900} cy={1060} r={130} fill="none" stroke="#3AE08A" strokeWidth={14} opacity={0.6} />}
        {t >= T.ecuador && <line x1={810} y1={1060} x2={990} y2={1060} stroke="#3AE08A" strokeWidth={10} />}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.carrington)}>
          {t < T.destello ? "el astrónomo Richard Carrington" : t < T.nube ? "vio un destello enorme en el Sol" : t < T.ecuador ? "una nube de partículas chocó" : "auroras casi en el ecuador"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.destello} x={260} y={980} tam={140} color={C.white} />
      <Onda t={t} d={T.choco} x={900} y={1060} r={200} color={C.cyan} />
    </>
  );
};

// D. Los telégrafos echaban chispas, papeles incendiados; mensajes enviados con las baterías desconectadas
export const Telegrafo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.telegrafo, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#2A2420" />
        {[200, 880].map((x) => (
          <g key={x}>
            <rect x={x - 12} y={820} width={24} height={500} fill="#6A4A2A" />
            <rect x={x - 70} y={840} width={140} height={14} fill="#6A4A2A" />
          </g>
        ))}
        <path d="M 130 848 Q 540 920 950 848" stroke="#3A3A3A" strokeWidth={5} fill="none" />
        <rect x={380} y={1160} width={320} height={120} rx={10} fill="#8A6A4A" />
        <rect x={420} y={1130} width={80} height={30} fill="#B0B0B0" />
        {t >= T.incendiaron && (
          <Emoji x={620} y={1110} s={90}>
            🔥
          </Emoji>
        )}
        {t >= T.desconectadas - 0.8 && (
          <g>
            <Emoji x={220} y={1380} s={90}>
              🔋
            </Emoji>
            <line x1={170} y1={1330} x2={270} y2={1430} stroke={C.red} strokeWidth={10} />
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.telegrafo)}>
          {t < T.incendiaron - 1 ? "los telégrafos echaban chispas" : t < T.desconectadas - 1.5 ? "algunos papeles se incendiaron" : "¡enviaban mensajes sin baterías!"}
        </Texto>
      </Lienzo>
      {t >= T.telegrafo + 0.4 && <Rayo t={t} d={T.telegrafo + 0.4} x1={540} y1={890} x2={460} y2={1130} semilla="telegrafo" color={C.cyan} />}
      <Particulas t={t} d={T.telegrafo + 0.4} x={460} y={1140} color={C.yellow} />
    </>
  );
};

// E. ¿Y hoy? Satélites dañados y ciudades sin luz durante semanas; en 2012 una tormenta así pasó cerca de la Tierra
export const Hoy: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const apagon = t >= T.semanas - 1.5;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
        {t < T.doce ? (
          <g>
            <Emoji x={240} y={820} s={110} rot={t >= T.satelites ? 30 * Math.sin(t * 6) : 0} op={aparece(t, T.satelites - 0.4)}>
              🛰️
            </Emoji>
            {[[80, 240], [240, 320], [400, 200], [560, 360], [720, 260], [880, 300]].map(([x, h], i) => (
              <g key={i}>
                <rect x={x} y={1400 - h} width={130} height={h + 120} fill="#2A2A3A" />
                {Array.from({ length: 6 }, (_, j) => (
                  <rect key={j} x={x + 20 + (j % 2) * 55} y={1420 - h + Math.floor(j / 2) * 60} width={34} height={30} fill={apagon ? "#1A1A22" : "#F0D060"} />
                ))}
              </g>
            ))}
          </g>
        ) : (
          <g>
            <circle cx={120} cy={1060} r={200} fill="#F0A030" />
            <circle cx={1060} cy={1060} r={700} fill="none" stroke={C.grey} strokeWidth={3} strokeDasharray="10 10" />
            <circle cx={410} cy={760} r={40} fill="#3A7AC0" />
            <ellipse cx={interpolate(t, [T.doce, T.eso], [400, 900], clamp)} cy={interpolate(t, [T.doce, T.eso], [1060, 1360], clamp)} rx={90} ry={140} fill="#F0D060" opacity={0.45} />
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.satelites ? "¿y hoy?" : t < T.semanas - 1.5 ? "dañaría satélites" : t < T.doce ? "ciudades sin luz por semanas" : "2012: una pasó cerca"}
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={90} op={aparece(t, T.doce + 1)}>
          <Texto x={540} y={1458} size={40} color={C.yellow}>
            ☀️ nos salvamos por una semana
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.satelites} x={240} y={820} tam={120} color={C.cyan} />
    </>
  );
};

// F. Cierre: por eso hubo auroras boreales en Colombia (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
