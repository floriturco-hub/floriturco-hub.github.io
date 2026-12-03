import { interpolate } from "remotion";
import { Destello, Onda, Particulas, sacudida } from "../components/Efectos";
import { BucleAbierto, Emoji, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/guerracorta/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Guerra anglo-zanzibariana, 27 ago 1896: Khalid bin Barghash tomó el poder tras la muerte de
// Hamad bin Thuwaini; ultimátum a las 9:00; bombardeo de 9:02 a ~9:40-9:45. Khalid se refugió en el consulado alemán.
export const T = {
  ochocientos: 2.47, // ochocientos
  zanzibar: 5.46, // Zanzíbar
  final: 8.58, // final
  morir: 11.05, // morir
  primo: 13.89, // primo
  ultimatum: 17.60, // ultimátum
  nueve: 19.93, // nueve
  fue: 21.45, // fue
  barcos: 23.86, // barcos
  cuarenta: 27.09, // cuarenta
  bandera: 28.62, // bandera
  yp: 31.49, // ¿Y
  consulado: 32.87, // consulado
  escondido: 35.64, // escondido
  eso: 37.24, // eso
  fin: 39.34, // FIN
};

const FONDO = "#24303A";
const MAR = "#2A5A80";

const Palacio: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly bandera?: number; readonly dano?: number }> = ({ x, y, s = 1, t, bandera = 1, dano = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-200} y={-200} width={400} height={200} fill="#E8E0D0" />
    <rect x={-60} y={-300} width={120} height={100} fill="#E8E0D0" />
    {[-150, -80, 80, 150].map((px) => (
      <rect key={px} x={px - 20} y={-160} width={40} height={60} fill="#5A6A7A" />
    ))}
    <line x1={0} y1={-300} x2={0} y2={-420} stroke="#5A5A5A" strokeWidth={8} />
    <rect x={0} y={-420 + (1 - bandera) * 110} width={90} height={56} fill={C.red} transform={`skewY(${4 * Math.sin(t * 4)})`} />
    {dano > 0 &&
      [[-120, -60], [100, -120], [-20, -240], [160, -40]].map(([dx, dy], i) => (
        <circle key={i} cx={dx} cy={dy} r={30} fill="#3A3A3A" opacity={Math.min(1, dano * 4 - i)} />
      ))}
  </g>
);

const Barco: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y + 6 * Math.sin(t * 2)}) scale(${s})`}>
    <path d="M -160 0 L 160 0 L 120 60 L -130 60 Z" fill="#4A4A55" />
    <rect x={-80} y={-50} width={120} height={50} fill="#5A5A65" />
    <rect x={-30} y={-110} width={30} height={60} fill="#3A3A45" />
    <line x1={40} y1={-30} x2={-150} y2={-60} stroke="#3A3A45" strokeWidth={14} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <rect x={-60} y={1300} width={1200} height={220} fill={MAR} />
    <Palacio x={400} y={1300} t={t} s={0.9} />
    <Reloj x={850} y={900} r={110} frac={0.03} color={C.yellow} />
    <Texto x={850} y={1110} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cuánto duró la guerra más corta?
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

// B. 1896, Reino Unido contra Zanzíbar: menos que un partido de fútbol + bucle abierto (cómo escapó el sultán)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.ochocientos, T.morir], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Texto x={540} y={650} size={56} color={C.white} op={aparece(t, T.ochocientos)}>
        1896
      </Texto>
      <Emoji x={300} y={960} s={170} op={aparece(t, T.ochocientos + 1.5)}>
        🇬🇧
      </Emoji>
      <Texto x={540} y={960} size={70} color={C.grey} op={aparece(t, T.zanzibar - 0.4)}>
        vs
      </Texto>
      <Emoji x={780} y={960} s={170} op={aparece(t, T.zanzibar)}>
        🏝️
      </Emoji>
      <Emoji x={540} y={1220} s={120} op={aparece(t, T.zanzibar + 1.2)}>
        ⚽
      </Emoji>
      <BucleAbierto t={t} d={T.final} hasta={T.morir} texto="cómo escapó el sultán: al final" />
    </Lienzo>
  );
};

// C. Muere el sultán; su primo toma el poder sin permiso británico; ultimátum: irse antes de las 9 de la mañana. No se fue
export const Ultimatum: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.morir, T.barcos], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <rect x={-60} y={1300} width={1200} height={220} fill={MAR} />
        <Palacio x={540} y={1300} t={t} s={0.8} />
        {t < T.ultimatum ? (
          <Emoji x={540} y={880} s={120} op={aparece(t, T.morir)}>
            {t < T.primo ? "👑" : "🤴"}
          </Emoji>
        ) : (
          <Reloj x={860} y={880} r={100} frac={interpolate(t, [T.ultimatum, T.fue], [0.9, 1], clamp) % 1} color={C.red} />
        )}
        {t >= T.fue && (
          <Emoji x={300} y={880} s={110}>
            🙅
          </Emoji>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.morir)}>
          {t < T.primo ? "muere el sultán de Zanzíbar" : t < T.ultimatum ? "su primo toma el poder" : t < T.nueve ? "ultimátum británico:" : t < T.fue ? "irse antes de las 9:00" : "no se fue"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.ultimatum} x={860} y={880} tam={110} color={C.red} />
    </>
  );
};

// D. A las 9:02 los barcos disparan contra el palacio; unos 40 minutos después cae la bandera y termina el bombardeo
export const Bombardeo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const golpe = Math.floor((t - T.barcos) * 2.5);
  const dx = t >= T.barcos && t < T.bandera ? sacudida(t, T.barcos + golpe / 2.5, 12, 0.3).dx : 0;
  const dano = interpolate(t, [T.barcos + 1, T.bandera], [0, 1], clamp);
  const minutos = Math.round(interpolate(t, [T.barcos, T.bandera + 1], [2, 40], clamp));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.barcos, T.yp], [1, 1.05])}>
        <g transform={`translate(${dx} 0)`}>
          <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
          <rect x={-60} y={1260} width={1200} height={260} fill={MAR} />
          <Palacio x={300} y={1260} t={t} s={0.7} dano={dano} bandera={1 - interpolate(t, [T.bandera, T.bandera + 1], [0, 1], clamp)} />
          <Barco x={820} y={1300} t={t} s={0.9} />
          {t >= T.barcos && t < T.bandera + 1 && (
            <circle cx={interpolate((t - T.barcos) * 2.5 % 1, [0, 1], [680, 340])} cy={interpolate((t - T.barcos) * 2.5 % 1, [0, 0.5, 1], [1240, 1080, 1160])} r={12} fill={C.orange} />
          )}
        </g>
        <Texto x={540} y={820} size={80} color={C.yellow} op={aparece(t, T.barcos)}>
          {`9:${String(minutos).padStart(2, "0")}`}
        </Texto>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.barcos)}>
          {t < T.cuarenta ? "9:02: los barcos disparan" : t < T.bandera ? "unos 40 minutos después..." : "cae la bandera: fin"}
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.barcos + 0.4} x={340} y={1160} colores={[C.orange, C.yellow]} />
      <Destello t={t} d={T.bandera} x={300} y={1000} tam={140} color={C.white} />
    </>
  );
};

// E. ¿Y el sultán? Huyó al consulado alemán y lo sacaron de la isla escondido en un barco
export const Sultan: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const bx = interpolate(t, [T.escondido, T.eso], [420, 1000], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <rect x={-60} y={1260} width={1200} height={260} fill={MAR} />
        {t < T.escondido ? (
          <g>
            <rect x={340} y={940} width={400} height={320} fill="#D8D0C0" />
            <path d="M 320 940 L 540 820 L 760 940 Z" fill="#8A6A5A" />
            <Emoji x={540} y={1060} s={90} op={aparece(t, T.consulado)}>
              🇩🇪
            </Emoji>
            <Emoji x={interpolate(t, [T.yp, T.consulado], [100, 540], clamp)} y={1190} s={100}>
              🏃
            </Emoji>
          </g>
        ) : (
          <g>
            <Barco x={bx} y={1290} t={t} s={0.8} />
            <Emoji x={bx - 30} y={1250} s={60}>
              📦
            </Emoji>
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.consulado ? "¿y el sultán?" : t < T.escondido ? "huyó al consulado alemán" : "escondido en un barco"}
        </Texto>
        <Tarjeta x={240} y={1390} w={600} h={100} op={aparece(t, T.consulado + 1)}>
          <Texto x={540} y={1456} size={42} color={C.yellow}>
            ⏱️ ~40 minutos de guerra
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.consulado} x={540} y={1060} r={220} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso esta fue la guerra más corta (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
