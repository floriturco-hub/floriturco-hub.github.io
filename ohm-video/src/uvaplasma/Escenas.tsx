import { interpolate } from "remotion";
import { Destello, Onda, Particulas, Rayo } from "../components/Efectos";
import { BucleAbierto, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/uvaplasma/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Khattak, Bianucci y Slepkov (PNAS, 2019): las uvas actúan como resonadores de microondas
// (la longitud de onda se reduce ~10 veces en el agua); un «punto caliente» en el contacto entre mitades ioniza sales (Na, K) y forma plasma.
export const T = {
  metes: 2.18, // metes
  microondas: 3.56, // microondas
  chispas: 5.46, // chispas
  final: 7.78, // final
  diecinueve: 10.98, // diecinueve
  termicas: 13.60, // térmicas
  encogen: 16.84, // encogen
  mitad: 20.40, // mitad
  tocan: 24.00, // tocan
  electrones: 27.05, // electrones
  rayo: 30.55, // rayo
  yp: 31.27, // ¿Y
  danar: 33.67, // dañar
  quemar: 34.91, // quemar
  eso: 36.36, // eso
  fin: 38.04, // FIN
};

const FONDO = "#1E1E26";

// Dos mitades de uva que se tocan en (x, y)
const Uvas: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly calor?: number }> = ({ x, y, s = 1, calor = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-1, 1].map((l) => (
      <g key={l}>
        <ellipse cx={l * 80} cy={0} rx={82} ry={70} fill="#7A3A8A" />
        <ellipse cx={l * 80} cy={-6} rx={64} ry={52} fill="#B8D88A" opacity={0.9} />
        <ellipse cx={l * 80 - 10} cy={-20} rx={18} ry={12} fill="#FFFFFF" opacity={0.4} />
      </g>
    ))}
    {calor > 0 && <circle cx={0} cy={0} r={30 + 20 * calor} fill="#FFE070" opacity={0.7 * calor} />}
  </g>
);

const Microondas: React.FC<{ readonly t: number; readonly luz?: number; readonly children?: React.ReactNode }> = ({ t, luz = 1, children }) => (
  <g>
    <rect x={120} y={820} width={840} height={540} rx={30} fill="#D8D8DC" />
    <rect x={160} y={860} width={600} height={460} rx={16} fill={`rgba(255,220,140,${0.25 * luz + 0.03 * Math.sin(t * 20)})`} stroke="#5A5A60" strokeWidth={8} />
    <rect x={790} y={880} width={140} height={200} rx={10} fill="#3A3A40" />
    <circle cx={860} cy={1180} r={40} fill="#8A8A90" />
    {children}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Microondas t={t}>
      <Uvas x={460} y={1180} s={0.9} calor={0.6 + 0.4 * Math.sin(t * 8)} />
    </Microondas>
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo hace fuego una uva?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.metes], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Uva cortada en el microondas: en segundos chispas y una bola de plasma + bucle abierto (por qué no probarlo)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const plasma = aparece(t, T.chispas + 0.6);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.metes, T.diecinueve], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Microondas t={t} luz={aparece(t, T.microondas)}>
          <Uvas x={460} y={1200} s={0.9} />
          {t >= T.chispas + 0.6 && <circle cx={460} cy={1100 - 40 * plasma} r={50 + 10 * Math.sin(t * 20)} fill="#C8A0FF" opacity={0.8} />}
        </Microondas>
        <BucleAbierto t={t} d={T.final} hasta={T.diecinueve} texto="por qué no debes probarlo: al final" />
      </Lienzo>
      {t >= T.chispas && <Rayo t={t} d={T.chispas} x1={460} y1={1180} x2={560} y2={1040} semilla="uva" color={C.purple} />}
      <Particulas t={t} d={T.chispas} x={460} y={1180} colores={[C.yellow, C.purple, C.white]} />
    </>
  );
};

// C. 2019: científicos con cámaras térmicas; dentro del agua de la uva las microondas se encogen hasta el tamaño de la uva
export const Estudio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const lam = interpolate(t, [T.encogen, T.encogen + 1.5], [120, 24], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.diecinueve, T.mitad], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.encogen ? (
          <g>
            <Emoji x={360} y={1060} s={170} op={aparece(t, T.diecinueve)}>
              🔬
            </Emoji>
            <rect x={540} y={940} width={300} height={240} rx={16} fill="#1A1A2A" stroke={C.grey} strokeWidth={6} opacity={aparece(t, T.termicas)} />
            <circle cx={690} cy={1060} r={70} fill="url(#termica)" opacity={aparece(t, T.termicas)} />
            <defs>
              <radialGradient id="termica">
                <stop offset="0" stopColor="#FFFFFF" />
                <stop offset="0.3" stopColor="#FFD03A" />
                <stop offset="0.7" stopColor="#FF3A3A" />
                <stop offset="1" stopColor="#3A3AF0" />
              </radialGradient>
            </defs>
          </g>
        ) : (
          <g>
            <path d={Array.from({ length: 80 }, (_, i) => `${i === 0 ? "M" : "L"} ${100 + i * 11} ${1080 + 60 * Math.sin((i * 11 * 2 * Math.PI) / (i * 11 < 420 ? 240 : lam * 2))}`).join(" ")} stroke={C.cyan} strokeWidth={6} fill="none" />
            <Uvas x={760} y={1080} s={0.8} />
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.diecinueve)}>
          {t < T.termicas ? "2019: lo estudiaron unos científicos" : t < T.encogen ? "con cámaras térmicas" : "dentro del agua, las ondas se encogen"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.encogen} x={760} y={1080} r={220} color={C.cyan} />
    </>
  );
};

// D. Cada mitad atrapa la energía y se concentra donde se tocan; se calienta tanto que arranca electrones a las sales: plasma, un pequeño rayo
export const Plasma: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const calor = interpolate(t, [T.tocan - 0.5, T.electrones], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mitad, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Uvas x={540} y={1100} s={1.6} calor={calor} />
        {t < T.tocan &&
          [-1, 1].map((l) =>
            [0, 1, 2].map((i) => {
              const k = ((t * 0.8 + i * 0.33) % 1);
              return <circle key={`${l}${i}`} cx={540 + l * (230 - 200 * k)} cy={1100 + 60 * Math.sin(i * 2)} r={10} fill={C.cyan} opacity={aparece(t, T.mitad)} />;
            }),
          )}
        {t >= T.electrones &&
          Array.from({ length: 8 }, (_, i) => {
            const a = i * 0.785 + t * 2;
            const r = 60 + ((t * 120 + i * 20) % 120);
            return <circle key={i} cx={540 + r * Math.cos(a)} cy={1100 + r * Math.sin(a)} r={7} fill={C.yellow} />;
          })}
        {t >= T.electrones + 1.2 && <circle cx={540} cy={1020} r={70 + 8 * Math.sin(t * 25)} fill="#C8A0FF" opacity={0.75} />}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.mitad)}>
          {t < T.tocan ? "cada mitad atrapa la energía" : t < T.electrones ? "se concentra donde se tocan" : t < T.rayo ? "arranca electrones: plasma" : "como un pequeño rayo"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.electrones + 1.2} x={540} y={1020} tam={200} color={C.purple} />
      {t >= T.rayo && <Rayo t={t} d={T.rayo} x1={540} y1={1060} x2={600} y2={820} semilla="plasma" color={C.white} />}
    </>
  );
};

// E. ¿Y por qué no probarlo? El plasma puede dañar el microondas y quemar su interior
export const Peligro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Microondas t={t}>
          {t >= T.quemar && (
            <g>
              <circle cx={340} cy={920} r={50} fill="#3A2A20" opacity={0.8} />
              <circle cx={560} cy={900} r={36} fill="#3A2A20" opacity={0.8} />
            </g>
          )}
          <Uvas x={460} y={1200} s={0.9} calor={1} />
        </Microondas>
        {t >= T.danar && (
          <Emoji x={860} y={820} s={110}>
            ⚠️
          </Emoji>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.danar ? "¿y por qué no probarlo?" : t < T.quemar ? "puede dañar el microondas" : "y quemar su interior"}
        </Texto>
        <Tarjeta x={240} y={1400} w={600} h={90} op={aparece(t, T.quemar)}>
          <Texto x={540} y={1458} size={40} color={C.red}>
            🚫 no lo hagas en casa
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Particulas t={t} d={T.quemar} x={450} y={910} color={C.orange} />
    </>
  );
};

// F. Cierre: por eso una uva hace fuego (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
