import { interpolate } from "remotion";
import { Destello, Onda, Particulas, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/ballenaexplota/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Florence, Oregón, 12 nov 1970: cachalote de ~14 m y ~8 t; la División de Carreteras usó
// media tonelada de dinamita. Trozos de grasa cayeron a cientos de metros; uno aplastó el techo de un Oldsmobile recién comprado.
export const T = {
  novecientos: 2.22, // novecientos
  oregon: 4.07, // Oregón
  final: 8.14, // final
  catorce: 11.13, // catorce
  enterrarla: 13.96, // Enterrarla
  ingenieros: 17.67, // ingenieros
  gaviotas: 22.04, // gaviotas
  explosion: 23.78, // explosión
  grasa: 25.75, // grasa
  gente: 28.29, // gente
  asustaron: 30.25, // asustaron
  yp: 32.07, // ¿Y
  cayo: 33.96, // cayó
  aplasto: 36.15, // aplastó
  eso: 37.64, // eso
  fin: 39.27, // FIN
};

const CIELO = "#5A7A9A";
const ARENA = "#D8C08A";

// Ballena varada de perfil
const Ballena: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M -320 0 Q -300 -130 -60 -140 Q 220 -140 300 -40 L 330 0 Z" fill="#4A5A6A" />
    <path d="M -320 0 L -400 -70 L -380 0 L -400 60 Z" fill="#3A4A5A" />
    <circle cx={230} cy={-50} r={8} fill="#111" />
    <path d="M -320 0 L 330 0" stroke="#3A4A5A" strokeWidth={6} />
  </g>
);

const Playa: React.FC = () => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
    <rect x={-60} y={1000} width={1200} height={80} fill="#3A6A8A" />
    <rect x={-60} y={1080} width={1200} height={440} fill={ARENA} />
  </>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Playa />
    <Ballena x={520} y={1260} s={1.1} />
    <Emoji x={860} y={1300} s={90} rot={10 * Math.sin(t * 4)}>
      🧨
    </Emoji>
    <Texto x={860} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué explotaron una ballena?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.novecientos], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. 1970, playa de Oregón: deshacerse de una ballena muerta con dinamita + bucle abierto (qué le pasó a un auto)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.novecientos, T.catorce], [1, 1.05])}>
      <Playa />
      <Ballena x={520} y={1260} s={1.1} />
      <Emoji x={860} y={1300} s={90} op={aparece(t, T.oregon + 2.6)}>
        🧨
      </Emoji>
      <Texto x={540} y={650} size={56} color={C.white} op={aparece(t, T.novecientos)}>
        {t < T.oregon ? "1970" : "Oregón, 1970"}
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.catorce} texto="qué le pasó a un auto: al final" />
    </Lienzo>
  );
};

// C. 14 metros, 8 toneladas; enterrarla era difícil; los ingenieros: media tonelada de dinamita y que se la coman las gaviotas
export const Plan: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.catorce, T.explosion], [1, 1.05])}>
        <Playa />
        <Ballena x={520} y={1260} s={1.1} />
        {t < T.enterrarla ? (
          <Cifra x={540} y={860} texto="14 m · 8 t" op={aparece(t, T.catorce)} />
        ) : t < T.ingenieros ? (
          <Emoji x={540} y={860} s={130}>
            🪏
          </Emoji>
        ) : (
          <g>
            {[0, 1, 2, 3, 4].map((i) => (
              <Emoji key={i} x={280 + i * 120} y={1170} s={70} op={aparece(t, T.ingenieros + 0.8 + i * 0.2)}>
                🧨
              </Emoji>
            ))}
            {[0, 1, 2].map((i) => (
              <Emoji key={`g${i}`} x={300 + i * 230} y={820 + 20 * Math.sin(t * 3 + i)} s={80} op={aparece(t, T.gaviotas)}>
                🕊️
              </Emoji>
            ))}
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.catorce)}>
          {t < T.enterrarla ? "14 metros y 8 toneladas" : t < T.ingenieros ? "enterrarla era difícil" : t < T.gaviotas ? "media tonelada de dinamita" : "«las gaviotas se la comerán»"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.ingenieros + 0.8} x={520} y={1170} tam={110} color={C.orange} />
    </>
  );
};

// D. La explosión lanzó trozos de grasa a cientos de metros, sobre la gente; las gaviotas huyeron
export const Explosion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const dx = sacudida(t, T.explosion, 22, 0.8).dx;
  const k = Math.max(0, t - T.explosion);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.explosion, T.yp], [1, 1.05])}>
        <g transform={`translate(${dx} 0)`}>
          <Playa />
          <Ballena x={520} y={1260} s={1.1} op={t < T.explosion ? 1 : 0.25} />
          {t >= T.explosion &&
            Array.from({ length: 10 }, (_, i) => {
              const vx = (i - 4.5) * 70;
              const vy = -700 - (i % 3) * 120;
              const x = 520 + vx * k;
              const y = 1200 + vy * k + 450 * k * k;
              return y < 1500 ? <ellipse key={i} cx={x} cy={y} rx={26} ry={18} fill="#E8D0B0" stroke="#8A6A4A" strokeWidth={4} /> : null;
            })}
          {t >= T.gente &&
            [0, 1, 2, 3].map((i) => (
              <Emoji key={i} x={150 + i * 260} y={1420} s={80}>
                {i % 2 ? "😱" : "🏃"}
              </Emoji>
            ))}
          {t >= T.asustaron && (
            <Emoji x={interpolate(t, [T.asustaron, T.yp], [600, 1100], clamp)} y={760} s={90}>
              🕊️
            </Emoji>
          )}
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.explosion)}>
          {t < T.grasa ? "pero la explosión..." : t < T.gente ? "lanzó trozos de grasa por el aire" : t < T.asustaron ? "sobre la gente que miraba" : "y las gaviotas no volvieron"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.explosion} x={520} y={1200} tam={260} color={C.orange} />
      <Particulas t={t} d={T.explosion} x={520} y={1200} colores={[C.orange, C.yellow, C.red]} />
    </>
  );
};

// E. ¿Y el auto? Un trozo cayó sobre un auto recién comprado y le aplastó el techo
export const Auto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cae = interpolate(t, [T.cayo, T.aplasto], [700, 1080], clamp);
  const aplastado = t >= T.aplasto;
  const dx = sacudida(t, T.aplasto, 16, 0.5).dx;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <g transform={`translate(${dx} 0)`}>
          <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
          <rect x={-60} y={1260} width={1200} height={260} fill="#5A5A5A" />
          <g transform={`translate(540 1200) scale(1 ${aplastado ? 0.65 : 1})`}>
            <rect x={-260} y={-60} width={520} height={120} rx={30} fill="#3A6AB0" />
            <path d="M -170 -60 L -110 -150 L 120 -150 L 180 -60 Z" fill="#3A6AB0" />
            <path d="M -150 -66 L -100 -136 L 0 -136 L 0 -66 Z" fill="#A8D0F0" />
            <circle cx={-160} cy={60} r={44} fill="#222" />
            <circle cx={160} cy={60} r={44} fill="#222" />
          </g>
          {t >= T.cayo && <ellipse cx={540} cy={aplastado ? 1080 : cae} rx={110} ry={60} fill="#E8D0B0" stroke="#8A6A4A" strokeWidth={6} />}
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.cayo ? "¿y el auto?" : t < T.aplasto ? "un auto recién comprado" : "¡le aplastó el techo!"}
        </Texto>
        <Tarjeta x={240} y={1390} w={600} h={100} op={aparece(t, T.aplasto)}>
          <Texto x={540} y={1456} size={42} color={C.yellow}>
            🐋 + 🚗 = 💥
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.aplasto} x={540} y={1100} tam={180} color={C.white} />
      <Onda t={t} d={T.aplasto} x={540} y={1100} r={300} color={C.orange} />
    </>
  );
};

// F. Cierre: por eso explotaron una ballena (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
