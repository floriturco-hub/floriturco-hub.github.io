import { interpolate, random } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/salidaverde/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Pictograma de salida de Yukio Ota (1979, Japón; ISO 7010); visión escotópica más sensible al verdeazulado.
export const T = {
  verde: 0.94, // verde
  mundo: 2.47, // mundo
  hombrecito: 4.40, // hombrecito
  puerta: 6.11, // puerta
  final: 7.20, // final
  letras: 11.64, // letras
  idioma: 13.38, // idioma
  humo: 14.26, // humo
  casualidad: 15.86, // casualidad
  seguro: 17.31, // seguro
  semaforo: 19.05, // semáforo
  luz: 20.80, // luz
  sensibles: 22.00, // sensibles
  oscuridad: 25.75, // oscuridad
  brillan: 28.51, // brillan
  diseno2: 30.84, // diseñó
  yukio: 32.36, // Yukio
  setenta: 33.74, // setenta
  incendios: 35.20, // incendios
  encontraba: 37.09, // encontraba
  eso: 38.47, // eso
  fin: 39.93, // FIN
};

const VERDE = "#1AAA5A";

const Senal: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly brillo?: number; readonly op?: number }> = ({ x, y, s = 1, t, brillo = 0, op = 1 }) => {
  const a = Math.sin(t * 8) * 0.4;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      <rect x={-260} y={-140} width={520} height={280} rx={20} fill={VERDE} filter={brillo > 0.5 ? "url(#brillo)" : undefined} />
      <rect x={90} y={-100} width={120} height={200} fill="#FFFFFF" />
      <rect x={110} y={-80} width={80} height={180} fill={VERDE} />
      <g stroke="#FFFFFF" strokeWidth={22} strokeLinecap="round" fill="none">
        <circle cx={-40} cy={-80} r={22} fill="#FFFFFF" stroke="none" />
        <path d="M -50 -50 L -70 20" />
        <path d={`M -60 -30 L ${-10 + 20 * a} ${-10}`} />
        <path d={`M -60 -30 L ${-110 - 20 * a} ${-20}`} />
        <path d={`M -70 20 L ${-30 + 30 * a} 60 L ${-10 + 30 * a} 100`} />
        <path d={`M -70 20 L ${-110 - 30 * a} 70 L ${-150 - 30 * a} 80`} />
      </g>
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Senal x={540} y={1030} s={1.3} t={t} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué la salida es verde?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.mundo], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={VERDE} />
    </>
  );
};

// B. En casi todo el mundo: un hombrecito verde corriendo hacia una puerta + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.mundo, T.letras], [1, 1.05])}>
      <g opacity={aparece(t, T.mundo)}>
        <circle cx={540} cy={780} r={120} fill="#2A6AC8" />
        <path d="M 470 720 Q 520 690 560 740 Q 600 790 560 830 Q 500 820 470 720 Z" fill="#3DD68C" />
      </g>
      <Senal x={540} y={1150} s={1} t={t} op={aparece(t, T.hombrecito - 0.3)} />
      <BucleAbierto t={t} d={T.final} hasta={T.letras} texto="quién lo diseñó: al final" />
    </Lienzo>
  );
};

// C. Antes decían «salida» con letras: no sirven si no lees el idioma o si hay humo
export const Letras: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.letras, T.casualidad], [1, 1.05])}>
      <g opacity={aparece(t, T.letras)}>
        <rect x={260} y={760} width={560} height={180} rx={16} fill={C.red} />
        <Texto x={540} y={880} size={80} color="#FFFFFF">
          SALIDA
        </Texto>
      </g>
      <g opacity={aparece(t, T.idioma)}>
        <Persona x={300} y={1300} s={0.8} />
        <Texto x={300} y={1080} size={60} color={C.yellow}>
          ?
        </Texto>
      </g>
      <g opacity={aparece(t, T.humo)}>
        {new Array(8).fill(0).map((_, i) => (
          <circle key={i} cx={360 + random(`h${i}`) * 400 + 20 * Math.sin(t + i)} cy={820 + random(`hy${i}`) * 120} r={70} fill="#8C88A8" opacity={0.7} />
        ))}
        <Texto x={760} y={1250} size={32} color={C.white}>
          con humo no se ve
        </Texto>
      </g>
    </Lienzo>
  );
};

// D. El verde no es casualidad: es el color de seguro y de avanzar, como en el semáforo
export const Verde: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.casualidad, T.luz], [1, 1.05])}>
        <g opacity={aparece(t, T.semaforo - 0.2)} transform="translate(540 1030)">
          <rect x={-90} y={-260} width={180} height={520} rx={30} fill="#2A2A34" />
          <circle cx={0} cy={-160} r={60} fill={C.red} opacity={0.3} />
          <circle cx={0} cy={0} r={60} fill={C.yellow} opacity={0.3} />
          <circle cx={0} cy={160} r={60} fill={VERDE} filter="url(#brillo)" />
        </g>
        <Texto x={540} y={680} size={38} color={VERDE} op={aparece(t, T.seguro)}>
          verde = seguro, avanzar
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.semaforo} x={540} y={1190} tam={80} color={VERDE} />
    </>
  );
};

// E. Con poca luz los ojos son más sensibles a verdes y verdeazulados: se ve mejor en la oscuridad y el humo; muchas brillan solas
export const Ojos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const pts = new Array(60).fill(0).map((_, i) => {
    const u = i / 59;
    const v = Math.exp(-((u - 0.42) ** 2) / 0.03);
    return `${180 + 720 * u},${1380 - 220 * v}`;
  });
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.luz, T.diseno2], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#05050F" opacity={aparece(t, T.oscuridad)} />
        {new Array(8).fill(0).map((_, i) => (
          <circle key={i} cx={240 + random(`o${i}`) * 600} cy={760 + random(`oy${i}`) * 260} r={80} fill="#5A5678" opacity={0.3 * aparece(t, T.oscuridad)} />
        ))}
        <Senal x={540} y={880} s={0.8} t={t} brillo={aparece(t, T.brillan)} />
        {["#8A40FF", "#3050FF", "#30B0FF", "#40E060", "#FFE030", "#FF8A20", "#FF3030"].map((c, i) => (
          <rect key={i} x={180 + i * 103} y={1390} width={103} height={24} fill={c} opacity={aparece(t, T.sensibles)} />
        ))}
        <polyline points={pts.join(" ")} fill="none" stroke={C.white} strokeWidth={6} opacity={aparece(t, T.sensibles)} />
        <Texto x={540} y={1110} size={30} color="#6AE8B0" op={aparece(t, T.sensibles)}>
          con poca luz: ves mejor el verde
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.brillan} x={540} y={880} r={260} color={VERDE} />
    </>
  );
};

// F. Lo diseñó el japonés Yukio Ota en los años setenta, tras incendios donde la gente no encontraba la salida
export const Ota: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.diseno2, T.eso], [1, 1.06])}>
        <Persona x={280} y={1100} s={1.1} op={aparece(t, T.yukio - 0.2)} />
        <Tarjeta x={440} y={700} w={500} h={110} op={aparece(t, T.yukio - 0.1)}>
          <Texto x={690} y={770} size={46} color={C.yellow}>
            Yukio Ota
          </Texto>
        </Tarjeta>
        <Cifra x={690} y={980} texto="años 70" sub="Japón" op={aparece(t, T.setenta - 0.2)} w={380} />
        <g opacity={aparece(t, T.incendios)}>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${400 + i * 140} 1340 Q ${420 + i * 140} ${1240 - 30 * Math.abs(Math.sin(t * 5 + i))} ${440 + i * 140} 1340 Z`} fill={C.orange} />
          ))}
        </g>
        <Texto x={540} y={1440} size={30} color={C.white} op={aparece(t, T.encontraba)}>
          la gente no encontraba la salida
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.yukio} x={690} y={760} tam={70} color={C.yellow} />
    </>
  );
};

// G. Cierre: por eso la salida es verde (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
