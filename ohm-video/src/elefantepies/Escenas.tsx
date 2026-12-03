import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Emoji, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/elefantepies/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). O'Connell-Rodwell (Stanford): retumbos infrasónicos (<20 Hz) que viajan por el suelo; corpúsculos
// de Pacini en las plantas de las patas y conducción ósea al oído. Relatos de elefantes que huyeron a las colinas en Tailandia (2004).
export const T = {
  elefante: 2.40, // Un
  final: 6.76, // final
  comunican: 11.71, // comunican
  graves: 13.09, // graves
  vibraciones: 15.64, // vibraciones
  sienten: 19.67, // sienten
  celulas: 21.53, // células
  huesos: 24.95, // huesos
  avisan: 26.95, // avisan
  lluvia: 30.55, // lluvia
  yp: 31.66, // ¿Y
  tailandia: 34.07, // Tailandia
  colinas: 35.56, // colinas
  eso: 37.82, // eso
  fin: 40.07, // FIN
};

const FONDO = "#2A2620";
const SUELO = "#5A4630";

// Elefante de perfil mirando a la derecha
const Elefante: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly pies?: number }> = ({ x, y, s = 1, t, pies = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-110, -40, 60, 130].map((px) => (
      <rect key={px} x={px - 26} y={40} width={52} height={150} rx={18} fill="#8A8A90" />
    ))}
    {[-110, -40, 60, 130].map((px) => (
      <ellipse key={`p${px}`} cx={px} cy={190} rx={34} ry={10} fill={C.yellow} opacity={pies * (0.6 + 0.4 * Math.sin(t * 8 + px))} />
    ))}
    <ellipse cx={0} cy={0} rx={190} ry={110} fill="#9A9AA0" />
    <circle cx={190} cy={-50} r={80} fill="#9A9AA0" />
    <ellipse cx={150} cy={-40} rx={60} ry={80} fill="#8A8A90" />
    <path d={`M 250 -30 Q 300 40 ${280 + 10 * Math.sin(t * 2)} 140`} stroke="#9A9AA0" strokeWidth={34} strokeLinecap="round" fill="none" />
    <circle cx={225} cy={-70} r={9} fill="#1A1A1A" />
    <path d="M 240 0 Q 280 20 300 0" stroke="#F0E8D0" strokeWidth={12} strokeLinecap="round" fill="none" />
  </g>
);

// Ondas que viajan por el suelo (arcos)
const OndasSuelo: React.FC<{ readonly t: number; readonly x: number; readonly y: number; readonly op: number; readonly color?: string }> = ({ t, x, y, op, color = C.yellow }) => (
  <g opacity={op}>
    {[0, 1, 2, 3].map((i) => {
      const r = ((t * 220 + i * 120) % 480) + 20;
      return <path key={i} d={`M ${x - r} ${y} A ${r} ${r * 0.3} 0 0 1 ${x + r} ${y}`} fill="none" stroke={color} strokeWidth={5} opacity={1 - r / 500} />;
    })}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <rect x={-60} y={1290} width={1200} height={230} fill={SUELO} />
    <Elefante x={440} y={1100} t={t} pies={1} />
    <Emoji x={860} y={1210} s={110} op={0.9}>
      👂
    </Emoji>
    <Texto x={860} y={780} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿los elefantes oyen con los pies?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.elefante], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Detecta una tormenta a muchísimos kilómetros + bucle abierto (el tsunami de 2004)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.elefante, T.comunican], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <rect x={-60} y={1290} width={1200} height={230} fill={SUELO} />
      <Elefante x={300} y={1100} s={0.85} t={t} />
      <Emoji x={880} y={860} s={140} op={aparece(t, T.elefante + 1.4)}>
        ⛈️
      </Emoji>
      <OndasSuelo t={t} x={880} y={1290} op={aparece(t, T.elefante + 1.8)} color={C.cyan} />
      <BucleAbierto t={t} d={T.final} hasta={T.comunican} texto="qué hicieron antes del tsunami: al final" />
    </Lienzo>
  );
};

// C. Sonidos tan graves que no los oyes; las vibraciones viajan kilómetros por el suelo
export const Graves: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.comunican, T.sienten], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <rect x={-60} y={1290} width={1200} height={230} fill={SUELO} />
        <Elefante x={260} y={1100} s={0.75} t={t} />
        <Elefante x={860} y={1130} s={-0.6} t={t + 1} />
        {t < T.vibraciones ? (
          <path d={Array.from({ length: 40 }, (_, i) => `${i === 0 ? "M" : "L"} ${420 + i * 7} ${960 + 30 * Math.sin(i * 0.35 - t * 3)}`).join(" ")} stroke={C.purple} strokeWidth={6} fill="none" opacity={aparece(t, T.comunican)} />
        ) : (
          <OndasSuelo t={t} x={260} y={1290} op={aparece(t, T.vibraciones)} />
        )}
        {t >= T.graves && t < T.vibraciones && (
          <Emoji x={540} y={800} s={90}>
            🔇
          </Emoji>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.comunican)}>
          {t < T.graves ? "se comunican con sonidos..." : t < T.vibraciones ? "...tan graves que no los oyes" : "viajan kilómetros por el suelo"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.vibraciones} x={260} y={1290} r={300} color={C.yellow} />
    </>
  );
};

// D. Las sienten con las patas: células sensibles en las plantas; el sonido sube por los huesos al oído
export const Patas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sube = interpolate(t, [T.huesos, T.huesos + 1.2], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.sienten, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <rect x={-60} y={1290} width={1200} height={230} fill={SUELO} />
        {t < T.avisan ? (
          <g>
            <Elefante x={460} y={1100} t={t} pies={aparece(t, T.celulas)} />
            <OndasSuelo t={t} x={460} y={1290} op={aparece(t, T.sienten) * 0.7} />
            {t >= T.huesos && (
              <circle cx={interpolate(sube, [0, 1], [590, 680])} cy={interpolate(sube, [0, 1], [1290, 1020])} r={18} fill={C.yellow} />
            )}
            <Flecha x1={590} y1={1270} x2={670} y2={1040} color={C.yellow} op={aparece(t, T.huesos)} />
          </g>
        ) : (
          <g>
            {[0, 1, 2].map((i) => (
              <Elefante key={i} x={200 + i * 320} y={1120} s={0.55} t={t + i} pies={1} />
            ))}
            {t >= T.lluvia && (
              <Emoji x={880} y={800} s={120}>
                🌧️
              </Emoji>
            )}
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.sienten)}>
          {t < T.celulas ? "las sienten con las patas" : t < T.huesos ? "células muy sensibles en las plantas" : t < T.avisan ? "sube por los huesos al oído" : t < T.lluvia ? "se avisan de peligros" : "y notan la lluvia lejana"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.huesos + 1.2} x={680} y={1020} tam={110} color={C.yellow} />
    </>
  );
};

// E. ¿Y el tsunami? En Tailandia huyeron a las colinas antes de que llegara la ola
export const Tsunami: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ola = interpolate(t, [T.yp, T.eso], [-300, 300], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <path d="M 500 1290 L 820 900 L 1140 1290 Z" fill="#4A6A3A" />
        <rect x={-60} y={1290} width={1200} height={230} fill={SUELO} />
        <path d={`M -60 1290 L ${ola} 1290 Q ${ola + 80} 1100 ${ola - 40} 1080 L -60 1080 Z`} fill="#3A7AB0" opacity={0.85} />
        <Elefante x={interpolate(t, [T.tailandia, T.colinas + 1], [380, 780], clamp)} y={interpolate(t, [T.tailandia, T.colinas + 1], [1110, 950], clamp)} s={0.45} t={t} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.tailandia ? "¿y el tsunami?" : t < T.colinas ? "elefantes en Tailandia..." : "...huyeron a las colinas"}
        </Texto>
        <Tarjeta x={240} y={1380} w={600} h={100} op={aparece(t, T.colinas)}>
          <Texto x={540} y={1446} size={42} color={C.yellow}>
            antes de la ola 🌊
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Particulas t={t} d={T.colinas} x={780} y={950} color={C.cyan} />
    </>
  );
};

// F. Cierre: por eso los elefantes oyen con los pies (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
