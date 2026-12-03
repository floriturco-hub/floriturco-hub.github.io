import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cruz, Emoji, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/piernadormida/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Parestesia transitoria por compresión: la presión sobre un nervio (p. ej. el peroneo) y sus
// vasos (vasa nervorum) bloquea la conducción; al liberar, las fibras se descargan de forma desordenada (hormigueo).
export const T = {
  sientas: 1.82, // sientas
  final: 5.60, // final
  realidad: 9.53, // realidad
  aplastas: 13.93, // aplastas
  vasos: 15.35, // vasos
  sensibilidad: 20.87, // sensibilidad
  vuelve: 23.64, // vuelve
  desordenadas: 26.76, // desordenadas
  hormigueo: 28.41, // hormigueo
  minutos: 31.34, // minutos
  yp: 33.38, // ¿Y
  pie: 36.15, // pie
  tobillo: 38.11, // tobillo
  eso: 39.60, // eso
  fin: 40.95, // FIN
};

const FONDO = "#1E2830";

// Pierna con nervio: `presion` 0..1 aplasta, `senal` muestra pulsos, `caos` los desordena
const Pierna: React.FC<{ readonly t: number; readonly presion?: number; readonly senal?: number; readonly caos?: number; readonly sangre?: number }> = ({ t, presion = 0, senal = 0, caos = 0, sangre = 1 }) => (
  <g>
    <path d="M 120 900 L 860 900 Q 960 900 960 1000 L 960 1140 Q 960 1180 920 1180 L 120 1180 Z" fill="#E0B090" />
    <path d="M 120 1010 L 900 1010" stroke={`rgba(200,48,58,${0.25 + 0.6 * sangre})`} strokeWidth={22} />
    <path d="M 120 1060 L 900 1060" stroke={C.yellow} strokeWidth={10} opacity={0.8} />
    {senal > 0 &&
      Array.from({ length: 5 }, (_, i) => {
        const k = (t * 0.8 + i / 5) % 1;
        return <circle key={i} cx={900 - k * 780} cy={1060 + caos * 30 * Math.sin(t * 25 + i * 7)} r={14} fill={C.white} opacity={senal * (caos > 0 ? (Math.sin(t * 30 + i * 3) > 0 ? 1 : 0.2) : 1)} />;
      })}
    <rect x={420} y={760 + 120 * presion - 100} width={260} height={140} rx={30} fill="#5A4A7A" opacity={presion > 0 ? 1 : 0} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Persona x={420} y={1280} s={2} color="#5A6A8A" />
    {[0, 1, 2, 3, 4].map((i) => (
      <circle key={i} cx={360 + ((i * 47) % 120)} cy={1200 + ((i * 31) % 70)} r={8} fill={C.yellow} opacity={0.5 + 0.5 * Math.sin(t * 12 + i * 2)} />
    ))}
    <Emoji x={760} y={980} s={150}>
      🦵
    </Emoji>
    <Texto x={840} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué se te duerme la pierna?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.sientas], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Piernas cruzadas, al levantarte no la sientes + bucle abierto (por qué es peligroso caminar)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.sientas, T.realidad], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <rect x={300} y={1140} width={360} height={40} rx={10} fill="#6A4A3A" />
      <rect x={320} y={1180} width={30} height={200} fill="#6A4A3A" />
      <rect x={610} y={1180} width={30} height={200} fill="#6A4A3A" />
      <Persona x={480} y={1150} s={1.6} color="#5A6A8A" />
      <path d="M 420 1140 Q 560 1080 700 1180" stroke="#3A4A6A" strokeWidth={44} fill="none" strokeLinecap="round" />
      <Texto x={540} y={1440} size={44} color={C.yellow} op={aparece(t, T.sientas + 2.4)}>
        ¿y mi pierna?
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.realidad} texto="por qué es peligroso caminar: al final" />
    </Lienzo>
  );
};

// C. No se duerme: aplastas un nervio y sus vasos; sin sangre, deja de mandar señales y pierdes la sensibilidad
export const Nervio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const presion = aparece(t, T.aplastas);
  const sangre = interpolate(t, [T.vasos, T.vasos + 1.5], [1, 0.1], clamp);
  const senal = t < T.sensibilidad - 1.5 ? 1 : interpolate(t, [T.sensibilidad - 1.5, T.sensibilidad], [1, 0], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.realidad, T.vuelve], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Pierna t={t} presion={presion} senal={senal} sangre={sangre} />
        <Texto x={160} y={1250} size={34} color={C.yellow} anchor="start" op={aparece(t, T.aplastas)}>
          nervio
        </Texto>
        <Texto x={160} y={980} size={34} color={C.red} anchor="start" op={aparece(t, T.vasos)}>
          vasos
        </Texto>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.realidad)}>
          {t < T.aplastas ? "en realidad, no se duerme" : t < T.vasos ? "aplastas un nervio..." : t < T.sensibilidad ? "...y los vasos que lo alimentan" : "pierdes la sensibilidad"}
        </Texto>
        <Cruz x={540} y={1340} s={60} op={aparece(t, T.sensibilidad)} />
      </Lienzo>
      <Onda t={t} d={T.aplastas} x={550} y={1000} r={260} color={C.orange} />
    </>
  );
};

// D. Cambias de postura, vuelve la sangre y el nervio se despierta disparando señales desordenadas: hormigueo
export const Hormigueo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.vuelve, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Pierna t={t} senal={1} caos={t < T.minutos ? aparece(t, T.desordenadas - 0.5) : 0} sangre={aparece(t, T.vuelve)} />
        {t >= T.hormigueo &&
          t < T.minutos &&
          Array.from({ length: 14 }, (_, i) => (
            <line key={i} x1={160 + ((i * 61) % 720)} y1={900 + ((i * 37) % 60)} x2={160 + ((i * 61) % 720)} y2={860 + ((i * 37) % 60)} stroke={C.white} strokeWidth={4} opacity={Math.sin(t * 20 + i * 2) > 0 ? 1 : 0} />
          ))}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.vuelve)}>
          {t < T.desordenadas ? "vuelve la sangre" : t < T.hormigueo ? "señales desordenadas" : t < T.minutos ? "el hormigueo: mil agujas" : "en minutos, todo normal"}
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.hormigueo} x={540} y={1040} color={C.white} />
      <Destello t={t} d={T.vuelve} x={300} y={1010} tam={110} color={C.red} />
    </>
  );
};

// E. ¿Y por qué es peligroso caminar? No sientes bien el pie: fácil torcerte el tobillo o caerte
export const Peligro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const giro = interpolate(t, [T.tobillo - 0.3, T.tobillo + 0.4], [0, 35], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <rect x={500} y={780} width={80} height={420} rx={30} fill="#3A4A6A" />
        <g transform={`rotate(${giro} 540 1200)`}>
          <path d="M 500 1180 L 580 1180 L 700 1260 Q 720 1300 680 1300 L 500 1300 Z" fill="#E0B090" />
        </g>
        <rect x={160} y={1300} width={760} height={20} fill="#5A5A6A" />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.pie ? "¿y por qué es peligroso?" : "no sientes bien el pie"}
        </Texto>
        <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.tobillo)}>
          <Texto x={540} y={1446} size={42} color={C.yellow}>
            ⚠️ te tuerces el tobillo
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.tobillo} x={560} y={1220} tam={120} color={C.red} />
    </>
  );
};

// F. Cierre: por eso se te duerme la pierna (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
