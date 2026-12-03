import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/oxfordaztecas/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Enseñanza en Oxford documentada desde 1096; Tenochtitlan, fundada en 1325; Triple Alianza
// (Imperio azteca) hacia 1428-1430. Kongō Gumi (Osaka), fundada en 578; absorbida por Takamatsu en 2006.
export const T = {
  universidad: 2.91, // Universidad
  final: 7.31, // final
  ensenaba: 11.38, // enseñaba
  tenochtitlan: 14.40, // Tenochtitlan
  despues: 18.36, // después
  formo: 20.40, // formó
  treinta: 22.91, // treinta
  yp: 23.73, // ¿Y
  kongo: 24.73, // Kongō
  templos: 26.47, // templos
  quinientos: 28.36, // quinientos
  cuatrocientos: 31.05, // cuatrocientos
  eso: 32.69, // eso
  fin: 35.27, // FIN
};

const FONDO = "#22283A";

// Línea de tiempo de 1000 a 1550
const X = (a: number) => 100 + ((a - 1000) / 550) * 880;

const Hito: React.FC<{ readonly a: number; readonly emoji: string; readonly texto: string; readonly color: string; readonly op: number; readonly arriba?: boolean }> = ({ a, emoji, texto, color, op, arriba = true }) => (
  <g opacity={op}>
    <line x1={X(a)} y1={1080} x2={X(a)} y2={arriba ? 980 : 1180} stroke={color} strokeWidth={6} />
    <circle cx={X(a)} cy={1080} r={14} fill={color} />
    <text x={X(a)} y={arriba ? 900 : 1270} fontSize={100} textAnchor="middle" dominantBaseline="central">
      {emoji}
    </text>
    <Texto x={X(a)} y={arriba ? 820 : 1360} size={36} color={color}>
      {texto}
    </Texto>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Emoji x={300} y={1100} s={240} rot={2 * Math.sin(t * 2)}>
      🏰
    </Emoji>
    <Emoji x={780} y={1100} s={240}>
      🛕
    </Emoji>
    <Texto x={540} y={1100} size={90} color={C.white}>
      vs
    </Texto>
    <Texto x={540} y={780} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿Oxford, más antigua que los aztecas?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.universidad], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Oxford ya daba clases antes de que existiera el Imperio azteca + bucle abierto (empresa de 14 siglos)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.universidad, T.ensenaba], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Emoji x={300} y={1080} s={220} op={aparece(t, T.universidad)}>
        🎓
      </Emoji>
      <Emoji x={780} y={1080} s={220} op={aparece(t, T.universidad + 2.4) * 0.35}>
        🛕
      </Emoji>
      <Texto x={540} y={1340} size={46} color={C.yellow} op={aparece(t, T.universidad + 1)}>
        primero Oxford
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.ensenaba} texto="la empresa de 14 siglos: al final" />
    </Lienzo>
  );
};

// C. Oxford enseñaba desde 1096; Tenochtitlan se fundó en 1325, dos siglos después
export const Fechas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const barra = interpolate(t, [T.tenochtitlan + 1, T.despues], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ensenaba, T.formo], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <line x1={100} y1={1080} x2={980} y2={1080} stroke={C.grey} strokeWidth={8} />
        <line x1={X(1096)} y1={1080} x2={X(1096) + (X(1325) - X(1096)) * barra} y2={1080} stroke={C.orange} strokeWidth={16} />
        <Hito a={1096} emoji="🎓" texto="1096" color={C.cyan} op={aparece(t, T.ensenaba)} />
        <Hito a={1325} emoji="🏝️" texto="1325" color={C.orange} op={aparece(t, T.tenochtitlan)} arriba={false} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.ensenaba)}>
          {t < T.tenochtitlan ? "Oxford enseñaba desde 1096" : t < T.despues ? "Tenochtitlan se fundó en 1325" : "más de dos siglos después"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.tenochtitlan} x={X(1325)} y={1080} tam={110} color={C.orange} />
    </>
  );
};

// D. El imperio se formó todavía más tarde, hacia 1430
export const Imperio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.formo, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <line x1={100} y1={1080} x2={980} y2={1080} stroke={C.grey} strokeWidth={8} />
        <line x1={X(1096)} y1={1080} x2={X(1430)} y2={1080} stroke={C.orange} strokeWidth={16} />
        <Hito a={1096} emoji="🎓" texto="1096" color={C.cyan} op={1} />
        <Hito a={1325} emoji="🏝️" texto="1325" color={C.orange} op={0.5} arriba={false} />
        <Hito a={1430} emoji="🛕" texto="~1430" color={C.red} op={aparece(t, T.formo)} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.formo)}>
          {t < T.treinta ? "y el imperio, todavía más tarde" : "hacia 1430"}
        </Texto>
        <Tarjeta x={240} y={1390} w={600} h={100} op={aparece(t, T.treinta)}>
          <Texto x={540} y={1456} size={42} color={C.yellow}>
            Oxford: 334 años antes
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.formo} x={X(1430)} y={1080} r={200} color={C.red} />
    </>
  );
};

// E. ¿Y la empresa? Kongō Gumi, constructora japonesa de templos, fundada en 578, funcionó más de 1400 años
export const Empresa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const anio = Math.round(interpolate(t, [T.cuatrocientos - 1, T.eso], [578, 2006], clamp));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Emoji x={540} y={1000} s={240} op={aparece(t, T.templos)}>
          ⛩️
        </Emoji>
        <Emoji x={820} y={1180} s={110} op={aparece(t, T.kongo)}>
          🔨
        </Emoji>
        <Texto x={540} y={1300} size={70} color={C.yellow} op={aparece(t, T.quinientos)}>
          {t < T.cuatrocientos - 1 ? "578" : `578 → ${anio}`}
        </Texto>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.kongo ? "¿y la empresa?" : t < T.quinientos ? "Kongō Gumi: templos japoneses" : t < T.cuatrocientos ? "fundada en el año 578" : "más de 1400 años"}
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.cuatrocientos} x={540} y={1300} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso Oxford es más antigua que los aztecas (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
