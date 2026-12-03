import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/narvalcolmillo/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). El «cuerno» es el canino superior izquierdo (hasta ~3 m), con millones de terminaciones nerviosas
// (Nweeia et al., 2014). En 2017, drones (WWF Canadá / DFO) grabaron narvales aturdiendo bacalao ártico con el colmillo.
export const T = {
  artico: 3.09, // Ártico
  final: 5.82, // final
  diente: 10.54, // diente
  labio: 13.60, // labio
  metros: 15.78, // metros
  nerviosas: 20.18, // nerviosas
  sentir: 22.84, // sentir
  lucirse: 24.51, // lucirse
  dron: 27.45, // dron
  peces: 29.16, // peces
  yp: 32.80, // ¿Y
  media: 34.33, // Media
  venenos: 37.71, // venenos
  eso: 38.55, // eso
  fin: 40.58, // FIN
};

const FONDO = "#0E2A40";

// Narval de perfil mirando a la derecha; `largo` del colmillo (px); `golpe` ángulo extra
const Narval: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly s?: number; readonly largo?: number; readonly golpe?: number; readonly nervios?: number }> = ({ x, y, t, s = 1, largo = 380, golpe = 0, nervios = 0 }) => (
  <g transform={`translate(${x} ${y + 8 * Math.sin(t * 1.5)}) scale(${s})`}>
    <path d="M -260 0 Q -320 -60 -360 -30 Q -330 0 -360 30 Q -320 60 -260 0 Z" fill="#7A8A9A" />
    <ellipse cx={0} cy={0} rx={270} ry={90} fill="#8A9AAA" />
    {Array.from({ length: 12 }, (_, i) => (
      <circle key={i} cx={-200 + ((i * 47) % 380)} cy={-40 + ((i * 31) % 70)} r={10} fill="#5A6A7A" opacity={0.6} />
    ))}
    <circle cx={190} cy={-20} r={10} fill="#1A1A1A" />
    <g transform={`translate(255 -20) rotate(${-8 + golpe})`}>
      <path d={`M 0 -12 L ${largo} 0 L 0 12 Z`} fill="#F0E8D0" />
      {Array.from({ length: Math.floor(largo / 30) }, (_, i) => (
        <line key={i} x1={i * 30} y1={-10 + i * 0.3} x2={i * 30 + 14} y2={10 - i * 0.3} stroke="#C8B890" strokeWidth={3} />
      ))}
      {nervios > 0 && Array.from({ length: 8 }, (_, i) => <circle key={`n${i}`} cx={30 + i * (largo / 9)} cy={0} r={5} fill={C.yellow} opacity={nervios * (0.5 + 0.5 * Math.sin(t * 8 + i))} />)}
    </g>
  </g>
);

// Burbujitas de mar
const Mar: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    {Array.from({ length: 14 }, (_, i) => (
      <circle key={i} cx={(i * 83) % 1080} cy={1520 - ((t * 60 + i * 70) % 960)} r={4 + (i % 3) * 3} fill="#FFFFFF" opacity={0.25} />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Mar t={t} />
    <Narval x={400} y={1100} t={t} s={1.05} />
    <Texto x={860} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿para qué sirve el cuerno del narval?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.artico], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Animal del Ártico, unicornio del mar + bucle abierto (por qué los reyes pagaban fortunas)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.artico, T.diente], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Mar t={t} />
      <rect x={-60} y={560} width={1200} height={140} fill="#E8F0F8" opacity={0.85} />
      <Narval x={420} y={1120} t={t} />
      <Emoji x={860} y={880} s={120} op={aparece(t, T.artico + 1)}>
        🦄
      </Emoji>
      <BucleAbierto t={t} d={T.final} hasta={T.diente} texto="por qué los reyes pagaban fortunas: al final" />
    </Lienzo>
  );
};

// C. No es un cuerno, es un diente: atraviesa el labio, casi 3 m, en espiral; lleno de terminaciones nerviosas
export const Diente: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.diente, T.sentir], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Mar t={t} />
        <Narval x={300} y={1120} t={t} s={0.8} largo={interpolate(t, [T.labio, T.metros + 0.5], [80, 640], clamp)} nervios={aparece(t, T.nerviosas)} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.diente)}>
          {t < T.labio ? "no es un cuerno: es un diente" : t < T.metros ? "atraviesa el labio" : t < T.nerviosas ? "casi 3 metros, en espiral" : "lleno de nervios"}
        </Texto>
        <Tarjeta x={290} y={1380} w={500} h={100} op={aparece(t, T.metros)}>
          <Texto x={540} y={1446} size={46} color={C.yellow}>
            ~3 m
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.diente} x={600} y={1060} tam={120} color={C.white} />
    </>
  );
};

// D. Para sentir el agua y lucirse ante las hembras; en 2017 un dron los grabó golpeando peces para atontarlos
export const Usos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const golpe = t >= T.peces ? 18 * Math.sin((t - T.peces) * 10) * Math.max(0, 1 - (t - T.peces) / 2) : 0;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.sentir, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Mar t={t} />
        <Narval x={280} y={1120} t={t} s={0.75} largo={500} golpe={golpe} nervios={t < T.lucirse ? 1 : 0} />
        {t >= T.lucirse && t < T.dron && (
          <Emoji x={860} y={900} s={110}>
            💕
          </Emoji>
        )}
        {t >= T.dron && (
          <g>
            <Emoji x={800} y={1040} s={90} rot={t > T.peces + 0.4 ? 90 : 0}>
              🐟
            </Emoji>
            <Emoji x={900} y={760} s={90}>
              🚁
            </Emoji>
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.sentir)}>
          {t < T.lucirse ? "para sentir el agua" : t < T.dron ? "y lucirse ante las hembras" : t < T.peces ? "2017: lo grabó un dron" : "golpea peces para atontarlos"}
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.peces + 0.3} x={800} y={1040} color={C.white} />
    </>
  );
};

// E. ¿Y los reyes? En la Edad Media se vendía como cuerno de unicornio que curaba venenos
export const Reyes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Emoji x={300} y={940} s={170} op={aparece(t, T.yp + 0.3)}>
          👑
        </Emoji>
        <g transform="translate(560 1120) rotate(-30)" opacity={aparece(t, T.media)}>
          <path d="M 0 -14 L 460 0 L 0 14 Z" fill="#F0E8D0" />
        </g>
        <Emoji x={800} y={900} s={120} op={aparece(t, T.venenos - 0.4)}>
          ☠️
        </Emoji>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.media ? "¿y los reyes?" : "«cuerno de unicornio»"}
        </Texto>
        <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.venenos)}>
          <Texto x={540} y={1446} size={42} color={C.yellow}>
            decían que curaba venenos
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.media} x={700} y={1000} r={260} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso el narval tiene ese cuerno (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
