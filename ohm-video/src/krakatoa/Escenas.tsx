import { interpolate } from "remotion";
import { Destello, Onda, Particulas, sacudida } from "../components/Efectos";
import { BucleAbierto, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/krakatoa/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Krakatoa, 27 ago 1883: la explosión se oyó en la isla Rodrigues (~4800 km), «como cañones».
// La onda de presión dio ~3-4 vueltas al planeta (barógrafos). Atardeceres rojos durante meses; hipótesis sobre «El grito» (Munch, 1893).
export const T = {
  ochocientos: 2.84, // ochocientos
  cinco: 5.75, // cinco
  final: 8.29, // final
  krakatoa: 11.93, // Krakatoa
  estallo: 14.80, // estalló
  indico: 16.73, // Índico
  disparos: 20.36, // disparos
  onda: 21.82, // onda
  barometros: 24.80, // barómetros
  yp: 27.34, // ¿Y
  rojo: 29.31, // rojo
  creen: 33.02, // creen
  eso: 36.80, // eso
  fin: 39.49, // FIN
};

const FONDO = "#1A2030";

const Isla: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly humo?: number }> = ({ x, y, s = 1, t, humo = 0.5 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 5 }, (_, i) => (
      <circle key={i} cx={10 * Math.sin(t + i)} cy={-260 - i * 60 - ((t * 30) % 60)} r={40 + i * 10} fill="#7A7A7A" opacity={humo * (1 - i * 0.15)} />
    ))}
    <path d="M -300 0 L -60 -240 L 60 -240 L 300 0 Z" fill="#4A4038" />
    <path d="M -60 -240 L 60 -240 L 30 -210 L -30 -210 Z" fill="#E05A2A" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <rect x={-60} y={1300} width={1200} height={220} fill="#2A5A80" />
    <Isla x={460} y={1300} t={t} s={0.95} />
    <Emoji x={860} y={1080} s={150}>
      👂
    </Emoji>
    <Texto x={860} y={800} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿el sonido más fuerte jamás oído?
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

// B. 1883: una explosión se oyó a casi 5000 km + bucle abierto (qué cuadro famoso pudo inspirar)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.ochocientos, T.krakatoa], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Texto x={540} y={650} size={56} color={C.white} op={aparece(t, T.ochocientos)}>
        1883
      </Texto>
      {[0, 1, 2, 3].map((i) => {
        const r = ((t - T.ochocientos) * 200 + i * 150) % 600;
        return <circle key={i} cx={180} cy={1080} r={r} fill="none" stroke={C.orange} strokeWidth={6} opacity={(1 - r / 600) * aparece(t, T.ochocientos + 1.4)} />;
      })}
      <Emoji x={180} y={1080} s={90} op={aparece(t, T.ochocientos + 1.4)}>
        💥
      </Emoji>
      <Texto x={760} y={1340} size={60} color={C.yellow} op={aparece(t, T.cinco)}>
        ~5000 km
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.krakatoa} texto="qué cuadro famoso pudo inspirar: al final" />
    </Lienzo>
  );
};

// C. El Krakatoa, Indonesia: la isla entera estalló; a 4800 km creyeron oír disparos de cañón
export const Explosion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const dx = sacudida(t, T.estallo, 24, 0.9).dx;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.krakatoa, T.onda], [1, 1.05])}>
        <g transform={`translate(${dx} 0)`}>
          <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
          <rect x={-60} y={1300} width={1200} height={220} fill="#2A5A80" />
          {t < T.indico ? (
            <Isla x={540} y={1300} t={t} humo={t < T.estallo ? 0.5 : 0} />
          ) : (
            <g>
              <ellipse cx={540} cy={1300} rx={260} ry={60} fill="#C8B080" />
              <Emoji x={460} y={1200} s={110}>
                🏝️
              </Emoji>
              <Emoji x={680} y={1180} s={100} op={aparece(t, T.disparos)}>
                💣
              </Emoji>
              <Texto x={540} y={900} size={50} color={C.yellow} op={aparece(t, T.indico + 0.8)}>
                4800 km
              </Texto>
            </g>
          )}
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.krakatoa)}>
          {t < T.estallo ? "el Krakatoa, en Indonesia" : t < T.indico ? "¡la isla entera estalló!" : t < T.disparos ? "en una isla del Índico..." : "...creyeron oír cañonazos"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.estallo} x={540} y={1100} tam={300} color={C.orange} />
      <Particulas t={t} d={T.estallo} x={540} y={1100} colores={[C.orange, C.red, C.yellow]} />
    </>
  );
};

// D. La onda de presión dio varias vueltas al mundo; los barómetros la registraron durante días
export const Vueltas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ang = (t - T.onda) * 2.4;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.onda, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.barometros ? (
          <g>
            <circle cx={540} cy={1060} r={280} fill="#2A6AA0" />
            <path d="M 400 900 Q 480 860 560 940 Q 620 1000 560 1080 Q 480 1100 420 1020 Z" fill="#4A8A4A" />
            <path d="M 620 1100 Q 700 1080 720 1180 Q 680 1240 620 1200 Z" fill="#4A8A4A" />
            <circle cx={540} cy={1060} r={300} fill="none" stroke={C.orange} strokeWidth={10} strokeDasharray={`${(ang % (2 * Math.PI)) * 300} 3000`} transform="rotate(-90 540 1060)" />
          </g>
        ) : (
          <g>
            <rect x={200} y={880} width={680} height={400} rx={14} fill="#E8E0D0" />
            <path d={Array.from({ length: 60 }, (_, i) => `${i === 0 ? "M" : "L"} ${220 + i * 11} ${1080 + (i % 15 === 3 ? -120 : i % 15 === 4 ? 90 : 0) * Math.exp(-i / 40)}`).join(" ")} stroke={C.red} strokeWidth={6} fill="none" opacity={aparece(t, T.barometros)} />
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.onda)}>
          {t < T.barometros ? "la onda dio varias vueltas al mundo" : "los barómetros la registraron días"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.onda} x={540} y={1060} r={320} color={C.orange} />
    </>
  );
};

// E. ¿Y el cuadro? La ceniza tiñó de rojo los atardeceres durante meses; quizá inspiró el cielo rojo de El grito (Munch)
export const Grito: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const rojo = aparece(t, T.rojo);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <rect x={-60} y={560} width={1200} height={500} fill="#E04A2A" opacity={rojo * 0.85} />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M -60 ${700 + i * 90} Q 300 ${660 + i * 90 + 30 * Math.sin(t + i)} 540 ${700 + i * 90} T 1140 ${700 + i * 90}`} stroke={["#F0A030", "#D8302A", "#F08040"][i]} strokeWidth={30} fill="none" opacity={rojo} />
        ))}
        <rect x={-60} y={1060} width={1200} height={460} fill="#2A3A5A" />
        {t >= T.creen && (
          <g>
            <ellipse cx={540} cy={1200} rx={70} ry={100} fill="#E8D8A8" />
            <ellipse cx={515} cy={1180} rx={14} ry={20} fill="#2A2A2A" />
            <ellipse cx={565} cy={1180} rx={14} ry={20} fill="#2A2A2A" />
            <ellipse cx={540} cy={1250} rx={16} ry={26} fill="#2A2A2A" />
            <path d="M 470 1200 Q 450 1300 470 1380 M 610 1200 Q 630 1300 610 1380" stroke="#E8D8A8" strokeWidth={22} strokeLinecap="round" fill="none" />
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.rojo ? "¿y el cuadro?" : t < T.creen ? "atardeceres rojos durante meses" : "¿el cielo de «El grito»?"}
        </Texto>
        <Tarjeta x={240} y={1400} w={600} h={90} op={aparece(t, T.creen + 1.5)}>
          <Texto x={540} y={1458} size={40} color={C.yellow}>
            Edvard Munch, 1893
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.creen} x={540} y={1200} tam={140} color={C.orange} />
    </>
  );
};

// F. Cierre: por eso fue el sonido más fuerte jamás oído (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
