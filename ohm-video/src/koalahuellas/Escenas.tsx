import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cruz, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/koalahuellas/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Henneberg, Lambert y Leigh (Nature, 1996): las huellas de koala son casi indistinguibles de las
// humanas incluso al microscopio electrónico; evolución convergente. Eucalipto: aceites y taninos tóxicos para casi todos los mamíferos.
export const T = {
  huellas: 2.73, // huellas
  final: 6.69, // final
  koalas: 9.82, // Koalas
  separado: 12.29, // separado
  parecidas: 14.18, // parecidas
  microscopio: 15.86, // microscopio
  razon: 18.76, // razón
  agarrar: 21.77, // agarrar
  texturas: 23.20, // texturas
  trepar: 25.38, // trepar
  eucalipto: 27.82, // eucalipto
  yp: 28.73, // ¿Y
  toxicas: 31.56, // tóxicas
  competencia: 34.84, // competencia
  eso: 35.85, // eso
  fin: 38.33, // FIN
};

const FONDO = "#1E2A26";

// Huella dactilar: crestas concéntricas; `rev` dibuja hasta esa fracción
const Huella: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly color?: string; readonly op?: number; readonly var?: number }> = ({ x, y, s = 1, color = C.white, op = 1, var: v = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <ellipse cx={0} cy={0} rx={130} ry={170} fill="#2A3A36" />
    {Array.from({ length: 8 }, (_, i) => (
      <ellipse key={i} cx={v * i * 1.5} cy={10 + i * 4} rx={16 + i * 14} ry={22 + i * 18} fill="none" stroke={color} strokeWidth={6} strokeDasharray={i % 3 === 2 ? "40 12" : undefined} />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Emoji x={320} y={1060} s={260} rot={4 * Math.sin(t * 2)}>
      🐨
    </Emoji>
    <Emoji x={760} y={1060} s={200}>
      🚓
    </Emoji>
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿un koala podría engañar a la policía?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.huellas], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Sus huellas son casi idénticas a las tuyas + bucle abierto (por qué casi solo comen una planta)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.huellas, T.koalas], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Huella x={300} y={1060} op={aparece(t, T.huellas)} />
        <Huella x={780} y={1060} op={aparece(t, T.huellas + 1.2)} var={0.5} />
        <Emoji x={300} y={820} s={90} op={aparece(t, T.huellas)}>
          🐨
        </Emoji>
        <Emoji x={780} y={820} s={90} op={aparece(t, T.huellas + 1.2)}>
          🧑
        </Emoji>
        <Texto x={540} y={1070} size={80} color={C.yellow} op={aparece(t, T.huellas + 1.8)}>
          =
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.koalas} texto="por qué solo comen una planta: al final" />
      </Lienzo>
      <Destello t={t} d={T.huellas + 1.8} x={540} y={1060} tam={110} color={C.yellow} />
    </>
  );
};

// C. Evolucionaron por separado; tan parecidas que ni al microscopio se distinguen
export const Microscopio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const lupaX = interpolate(t, [T.microscopio, T.razon], [300, 780], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.koalas, T.razon], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.parecidas ? (
          <g>
            <path d="M 540 1400 L 540 1180 L 300 900 M 540 1180 L 780 900" stroke={C.grey} strokeWidth={10} fill="none" opacity={aparece(t, T.koalas)} />
            <Emoji x={300} y={860} s={120} op={aparece(t, T.koalas + 0.3)}>
              🐨
            </Emoji>
            <Emoji x={780} y={860} s={120} op={aparece(t, T.koalas + 0.6)}>
              🧑
            </Emoji>
            <Texto x={540} y={1460} size={36} color={C.grey} op={aparece(t, T.koalas)}>
              ancestro común sin huellas
            </Texto>
          </g>
        ) : (
          <g>
            <Huella x={300} y={1080} s={0.9} />
            <Huella x={780} y={1080} s={0.9} var={0.5} />
            <g transform={`translate(${lupaX} 1080)`} opacity={aparece(t, T.microscopio)}>
              <circle r={150} fill="none" stroke={C.cyan} strokeWidth={14} />
              <line x1={105} y1={105} x2={210} y2={210} stroke={C.cyan} strokeWidth={22} strokeLinecap="round" />
            </g>
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.koalas)}>
          {t < T.separado ? "koalas y humanos..." : t < T.parecidas ? "...evolucionaron sus huellas por separado" : t < T.microscopio ? "son casi iguales" : "ni al microscopio se distinguen"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.microscopio} x={300} y={1080} r={220} color={C.cyan} />
    </>
  );
};

// D. Misma razón: agarrar y sentir texturas; el koala trepa y elige las hojas más tiernas del eucalipto
export const Agarre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.razon, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.trepar ? (
          <g>
            <Emoji x={320} y={1060} s={200} op={aparece(t, T.agarrar)}>
              ✊
            </Emoji>
            <Emoji x={760} y={1060} s={200} op={aparece(t, T.texturas)}>
              ☝️
            </Emoji>
          </g>
        ) : (
          <g>
            <rect x={480} y={700} width={90} height={820} rx={30} fill="#7A6A5A" />
            {[0, 1, 2, 3].map((i) => (
              <ellipse key={i} cx={i % 2 ? 680 : 380} cy={800 + i * 140} rx={70} ry={26} fill="#5A9A7A" transform={`rotate(${i % 2 ? -20 : 20} ${i % 2 ? 680 : 380} ${800 + i * 140})`} />
            ))}
            <Emoji x={530} y={interpolate(t, [T.trepar, T.yp], [1300, 1000], clamp)} s={170}>
              🐨
            </Emoji>
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.razon)}>
          {t < T.agarrar ? "la razón es la misma" : t < T.texturas ? "agarrar cosas" : t < T.trepar ? "y sentir texturas" : t < T.eucalipto ? "trepar..." : "...y elegir hojas de eucalipto"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.eucalipto} x={680} y={940} tam={110} color={C.yellow} />
    </>
  );
};

// E. ¿Y esa planta? El eucalipto es tóxico para casi todos: no tienen competencia
export const Planta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const animales = ["🐄", "🐐", "🦌", "🐇"];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Emoji x={540} y={900} s={180}>
          🌿
        </Emoji>
        {animales.map((a, i) => (
          <g key={a}>
            <Emoji x={180 + i * 240} y={1180} s={110} op={aparece(t, T.toxicas - 0.6)}>
              {a}
            </Emoji>
            <Cruz x={180 + i * 240} y={1180} s={70} op={aparece(t, T.toxicas + i * 0.2)} />
          </g>
        ))}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.toxicas ? "¿y por qué esa planta?" : "tóxica para casi todos"}
        </Texto>
        <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.competencia)}>
          <Texto x={540} y={1446} size={42} color={C.yellow}>
            🐨 sin competencia
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Particulas t={t} d={T.toxicas} x={540} y={900} color={C.purple} />
    </>
  );
};

// F. Cierre: por eso un koala podría engañar a la policía (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
