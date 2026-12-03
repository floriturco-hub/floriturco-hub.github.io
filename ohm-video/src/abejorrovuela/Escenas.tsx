import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cruz, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/abejorrovuela/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). El mito procede de cálculos de ala fija de los años 30 (Magnan). Los abejorros baten
// ~200 veces/s con rotación del ala que genera un vórtice de borde de ataque. Termogénesis por tiritona hasta ~30 °C.
export const T = {
  ciencia: 2.91, // ciencia
  final: 5.96, // final
  calculo: 9.86, // cálculo
  avion: 12.73, // avión
  bate: 16.62, // bate
  gira: 19.49, // gira
  remolino: 23.02, // remolino
  presion: 25.02, // presión
  helicopteros: 27.60, // helicópteros
  yp: 29.89, // ¿Y
  tiembla: 30.95, // Tiembla
  musculos: 32.44, // músculos
  treinta: 35.49, // treinta
  despega: 37.16, // despega
  eso: 38.11, // eso
  fin: 39.56, // FIN
};

const CIELO = "#8AC8E8";

const Abejorro: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly bate?: number; readonly vibra?: number }> = ({ x, y, s = 1, t, bate = 1, vibra = 0 }) => {
  const a = bate * 40 * Math.sin(t * 60);
  return (
    <g transform={`translate(${x + vibra * 4 * Math.sin(t * 80)} ${y}) scale(${s})`}>
      <ellipse cx={-30} cy={-90} rx={90} ry={40} fill="#FFFFFF" opacity={0.6} transform={`rotate(${-20 + a} 0 -40)`} />
      <ellipse cx={30} cy={-90} rx={90} ry={40} fill="#FFFFFF" opacity={0.5} transform={`rotate(${20 - a} 0 -40)`} />
      <ellipse cx={0} cy={0} rx={130} ry={90} fill={C.yellow} />
      <rect x={-50} y={-88} width={34} height={176} fill="#1A1A1A" />
      <rect x={30} y={-84} width={30} height={168} fill="#1A1A1A" />
      <circle cx={-140} cy={-10} r={56} fill="#1A1A1A" />
      <circle cx={-160} cy={-24} r={10} fill="#FFFFFF" />
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
    {[200, 880].map((x, i) => (
      <g key={x}>
        <line x1={x} y1={1520} x2={x} y2={1280} stroke="#3A8A3A" strokeWidth={10} />
        {Array.from({ length: 6 }, (_, k) => (
          <ellipse key={k} cx={x + 40 * Math.cos(k)} cy={1250 + 40 * Math.sin(k)} rx={30} ry={18} fill={i ? "#E85A9A" : "#9A5AE8"} transform={`rotate(${k * 60} ${x} 1250)`} />
        ))}
      </g>
    ))}
    <Abejorro x={540} y={1000 + 30 * Math.sin(t * 2)} t={t} />
    <Texto x={820} y={760} size={120} color={C.red} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo vuela este abejorro?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.ciencia], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Dicen que según la ciencia no debería poder volar + bucle abierto (cómo despega con frío)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.ciencia, T.calculo], [1, 1.05])}>
      <Inicio t={t} q={0} />
      <Tarjeta x={190} y={620} w={700} h={100} op={aparece(t, T.ciencia)}>
        <Texto x={540} y={686} size={42} color={C.red}>
          «no debería poder volar»
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.calculo} texto="cómo despega con frío: al final" />
    </Lienzo>
  );
};

// C. El mito: un cálculo de los años 30 que trataba sus alas como las de un avión, fijas y rígidas
export const Calculo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.calculo, T.bate], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#F0ECE0" />
      {Array.from({ length: 8 }, (_, i) => (
        <line key={i} x1={100} y1={800 + i * 60} x2={980} y2={800 + i * 60} stroke="#C8D8E8" strokeWidth={3} />
      ))}
      <Texto x={300} y={900} size={40} color="#2A3A6A" op={aparece(t, T.calculo)}>
        L = ½ρv²SC
      </Texto>
      <g opacity={aparece(t, T.avion)} transform="translate(640 1150)">
        <path d="M -200 0 L 200 0 L 220 -20 L -180 -20 Z" fill="#8A9AB8" />
        <path d="M -40 -20 L 40 -20 L 100 -120 L 60 -120 Z" fill="#6A7A98" />
      </g>
      <Cruz x={860} y={900} s={60} op={aparece(t, T.avion + 1)} />
      <Texto x={540} y={650} size={44} color="#1A2A3A" op={aparece(t, T.calculo)}>
        {t < T.avion ? "un cálculo de los años 30" : "alas fijas, como un avión"}
      </Texto>
    </Lienzo>
  );
};

// D. No planea: bate las alas ~200 veces/s y las gira como un remo; el giro crea un remolino con baja presión encima
export const Remolino: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.bate, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        {t < T.remolino ? (
          <Abejorro x={540} y={1100} s={1.4} t={t} />
        ) : (
          <g>
            <path d="M 200 1150 Q 540 1060 880 1150" stroke="#FFFFFF" strokeWidth={30} fill="none" strokeLinecap="round" />
            {Array.from({ length: 3 }, (_, i) => (
              <circle key={i} cx={300} cy={1080} r={40 + i * 30} fill="none" stroke={C.cyan} strokeWidth={5} strokeDasharray="20 14" transform={`rotate(${t * 200} 300 1080)`} opacity={aparece(t, T.remolino) * (1 - i * 0.25)} />
            ))}
            <Texto x={560} y={960} size={40} color={C.cyan} op={aparece(t, T.presion)}>
              baja presión
            </Texto>
            <Flecha x1={540} y1={1260} x2={540} y2={1100} color={"#3AE87A"} op={aparece(t, T.presion + 0.6)} />
          </g>
        )}
        <Texto x={540} y={650} size={44} color="#1A2A3A" op={aparece(t, T.bate)}>
          {t < T.gira ? "~200 aleteos por segundo" : t < T.remolino ? "las gira como un remo" : "un remolino sobre el ala"}
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.helicopteros)}>
          <Texto x={540} y={1466} size={40} color={C.purple}>
            como los helicópteros
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.remolino} x={300} y={1080} tam={110} color={C.cyan} />
    </>
  );
};

// E. ¿Y con frío? Tiembla: vibra sus músculos de vuelo sin mover las alas hasta ~30 °C y despega
export const Frio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const temp = Math.round(interpolate(t, [T.musculos, T.treinta], [8, 30], clamp));
  const vuela = t > T.despega;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#C8D8E8" />
        <Abejorro x={540} y={vuela ? interpolate(t, [T.despega, T.despega + 0.8], [1180, 900], clamp) : 1180} s={1.1} t={t} bate={vuela ? 1 : 0} vibra={t > T.tiembla && !vuela ? 1 : 0} />
        <rect x={-60} y={1260} width={1200} height={260} fill="#E8F0F8" />
        <Tarjeta x={760} y={800} w={280} h={110} op={aparece(t, T.musculos)}>
          <Texto x={900} y={876} size={56} color={temp > 25 ? C.orange : C.cyan}>
            {`${temp} °C`}
          </Texto>
        </Tarjeta>
        <Texto x={540} y={650} size={44} color="#1A2A3A" op={aparece(t, T.yp)}>
          {t < T.tiembla ? "¿y con frío?" : vuela ? "¡y despega!" : "tiembla para calentarse"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.despega} x={540} y={1000} r={300} color={C.orange} />
    </>
  );
};

// F. Cierre: por eso vuela este abejorro (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
