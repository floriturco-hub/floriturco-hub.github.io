import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/platanoradiactivo/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). El potasio natural tiene un 0,0117 % de K-40 (radiactivo). Un plátano (~0,4 g de K) da ~0,1 µSv:
// la «dosis equivalente a un plátano» (BED). El cuerpo regula el potasio (homeostasis), no se acumula. Los portales de radiación
// de puertos y aduanas han dado falsas alarmas con cargamentos de plátanos (también arena para gatos, cerámica…).
export const T = {
  cada: 1.89, // Cada
  final: 5.46, // final
  potasio: 9.56, // potasio
  naturaleza: 11.82, // naturaleza
  cuarenta: 14.26, // cuarenta
  recibes: 16.22, // recibes
  cientificos: 20.04, // científicos
  equivalente: 22.76, // equivalente
  acumula: 24.66, // acumula
  expulsa: 25.96, // expulsa
  yp: 27.71, // ¿Y
  camiones: 28.73, // Camiones
  detectores: 31.02, // detectores
  nuclear: 33.82, // nuclear
  eso: 35.27, // eso
  fin: 37.02, // FIN
};

const FONDO = "#1E2418";

// Plátano dibujado; `brillo` 0..1 halo radiactivo verde
const Platano: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly brillo?: number; readonly rot?: number }> = ({ x, y, s = 1, brillo = 0, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {brillo > 0 && <ellipse cx={0} cy={0} rx={190} ry={110} fill="#7CFF5A" opacity={0.25 * brillo} />}
    <path d="M -150 -40 Q 0 120 150 -40 Q 0 60 -150 -40 Z" fill="#F4D23A" stroke="#C8A020" strokeWidth={5} />
    <path d="M -150 -40 L -170 -60" stroke="#6A4A20" strokeWidth={12} strokeLinecap="round" />
    <circle cx={152} cy={-40} r={7} fill="#4A3A1A" />
  </g>
);

// Símbolo de radiación (trébol)
const Radiacion: React.FC<{ readonly x: number; readonly y: number; readonly r?: number; readonly op?: number; readonly rot?: number }> = ({ x, y, r = 60, op = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={op}>
    <circle r={r} fill={C.yellow} />
    {[0, 120, 240].map((a) => (
      <path key={a} transform={`rotate(${a})`} d={`M ${r * 0.2} ${-r * 0.12} L ${r * 0.85} ${-r * 0.5} A ${r * 0.98} ${r * 0.98} 0 0 1 ${r * 0.85} ${r * 0.5} L ${r * 0.2} ${r * 0.12} Z`} fill="#1A1A1A" />
    ))}
    <circle r={r * 0.15} fill="#1A1A1A" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Platano x={540} y={1100} s={1.8} brillo={0.6 + 0.4 * Math.sin(t * 4)} rot={-8} />
    <Radiacion x={820} y={900} r={70} rot={t * 30} />
    <Texto x={240} y={820} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿el plátano es radiactivo?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.cada], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Cada plátano que te comes es un poquito radiactivo + bucle abierto (por qué ha hecho saltar alarmas en puertos)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cada, T.potasio], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Platano x={540} y={1080} s={1.5} brillo={aparece(t, T.cada + 1.5)} />
        <Emoji x={540} y={1340} s={90} op={aparece(t, T.cada + 0.6)}>
          😋
        </Emoji>
        <BucleAbierto t={t} d={T.final} hasta={T.potasio} texto="por qué hizo saltar alarmas: al final" />
      </Lienzo>
      <Particulas t={t} d={T.cada + 1.5} x={540} y={1080} color="#7CFF5A" />
    </>
  );
};

// C. Mucho potasio; una pequeña parte del potasio natural es radiactiva: el potasio 40
export const Potasio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.potasio, T.recibes], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {Array.from({ length: 48 }, (_, i) => {
          const x = 240 + (i % 8) * 86;
          const y = 860 + Math.floor(i / 8) * 86;
          const radi = i === 27 && t >= T.naturaleza;
          return (
            <g key={i} opacity={aparece(t, T.potasio + (i % 8) * 0.05)}>
              <circle cx={x} cy={y} r={34} fill={radi ? "#7CFF5A" : "#8A8AA0"} />
              <Texto x={x} y={y + 10} size={28} color={radi ? "#1A1A1A" : C.white}>
                K
              </Texto>
            </g>
          );
        })}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.potasio)}>
          {t < T.naturaleza ? "el plátano tiene mucho potasio" : t < T.cuarenta ? "una pequeña parte es radiactiva" : "el potasio 40"}
        </Texto>
        <Tarjeta x={340} y={1400} w={400} h={90} op={aparece(t, T.cuarenta)}>
          <Texto x={540} y={1458} size={44} color="#7CFF5A">
            ⁴⁰K
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.naturaleza} x={240 + 3 * 86} y={860 + 3 * 86} tam={120} color="#7CFF5A" />
    </>
  );
};

// D. Al comerlo recibes una dosis minúscula; los científicos la usan como unidad: la dosis equivalente a un plátano. No se acumula
export const Dosis: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.recibes, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.acumula ? (
          <g>
            <Platano x={540} y={980} s={1.1} brillo={0.5} />
            {t >= T.cientificos ? (
              <Texto x={540} y={1260} size={70} color={C.yellow} op={aparece(t, T.cientificos)}>
                1 🍌 = 0,1 µSv
              </Texto>
            ) : (
              <Texto x={540} y={1260} size={60} color={C.white} op={aparece(t, T.recibes)}>
                dosis minúscula
              </Texto>
            )}
          </g>
        ) : (
          <g>
            <circle cx={540} cy={1060} r={200} fill="#3A4A2A" stroke={C.grey} strokeWidth={6} />
            <Emoji x={540} y={1060} s={150}>
              🧍
            </Emoji>
            {t >= T.expulsa &&
              [0, 1, 2, 3].map((i) => {
                const k = ((t - T.expulsa) * 0.8 + i * 0.25) % 1;
                return <circle key={i} cx={540 + 200 + 260 * k} cy={1060 - 60 + i * 40} r={18} fill="#7CFF5A" opacity={1 - k} />;
              })}
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.recibes)}>
          {t < T.cientificos ? "al comerlo recibes radiación" : t < T.acumula ? "la dosis equivalente a un plátano" : t < T.expulsa ? "y no se acumula" : "tu cuerpo expulsa lo que sobra"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.equivalente} x={540} y={1240} r={300} color={C.yellow} />
    </>
  );
};

// E. ¿Y las alarmas? Camiones de plátanos activaron detectores de radiación de puertos que buscan material nuclear escondido
export const Alarmas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const xc = interpolate(t, [T.camiones, T.detectores], [-300, 380], clamp);
  const alarma = t >= T.detectores;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={alarma && Math.floor(t * 4) % 2 ? "#3A1A1A" : FONDO} />
        <rect x={-60} y={1240} width={1200} height={20} fill="#4A4A50" />
        <g transform={`translate(${xc} 0)`}>
          <rect x={0} y={960} width={340} height={270} rx={10} fill="#D8D8E0" />
          {[0, 1, 2].map((i) => (
            <Platano key={i} x={90 + i * 80} y={1080 + (i % 2) * 40} s={0.35} rot={i * 20} />
          ))}
          <rect x={340} y={1060} width={130} height={170} rx={12} fill="#3A6AC0" />
          <circle cx={80} cy={1240} r={36} fill="#1A1A1A" />
          <circle cx={400} cy={1240} r={36} fill="#1A1A1A" />
        </g>
        <rect x={700} y={880} width={40} height={360} fill="#6A6A70" />
        <rect x={980} y={880} width={40} height={360} fill="#6A6A70" />
        <rect x={700} y={860} width={320} height={40} fill="#6A6A70" />
        <circle cx={860} cy={830} r={30} fill={alarma ? C.red : "#4A2A2A"} />
        {alarma && <Radiacion x={860} y={1060} r={60} rot={t * 60} />}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.camiones ? "¿y las alarmas?" : t < T.detectores ? "camiones cargados de plátanos" : t < T.nuclear ? "¡activan los detectores!" : "buscan material nuclear"}
        </Texto>
        <Tarjeta x={240} y={1390} w={600} h={100} op={aparece(t, T.nuclear)}>
          <Texto x={540} y={1456} size={42} color={C.yellow}>
            🚨 falsa alarma bananera
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.detectores} x={860} y={830} tam={140} color={C.red} />
    </>
  );
};

// F. Cierre: por eso el plátano es radiactivo (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
