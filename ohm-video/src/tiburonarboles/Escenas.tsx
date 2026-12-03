import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/tiburonarboles/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Escamas de condrictios del Ordovícico (~450 Ma); primeros árboles (Wattieza/Archaeopteris,
// ~385 Ma, Devónico medio). Los tiburones sobrevivieron a cuatro de las cinco grandes extinciones (incluida la del K-Pg).
export const T = {
  nadaban: 3.13, // nadaban
  final: 6.84, // final
  escamas: 9.89, // escamas
  cuatrocientos: 12.07, // cuatrocientos
  primeros: 14.84, // primeros
  trescientos: 16.80, // trescientos
  sesenta: 21.34, // sesenta
  dinosaurios: 25.45, // dinosaurios
  mamiferos: 26.69, // mamíferos
  yp: 27.66, // ¿Y
  cuatro: 30.33, // cuatro
  grandes: 31.27, // grandes
  acabo: 33.38, // acabó
  eso: 35.05, // eso
  fin: 37.67, // FIN
};

const MAR = "#0E3048";

// Tiburón de perfil mirando a la derecha
const Tiburon: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly op?: number }> = ({ x, y, s = 1, t, op = 1 }) => (
  <g transform={`translate(${x} ${y + 10 * Math.sin(t * 1.6)}) scale(${s})`} opacity={op}>
    <path d={`M -260 0 L -340 ${-80 + 10 * Math.sin(t * 5)} L -320 0 L -340 ${70 + 10 * Math.sin(t * 5)} Z`} fill="#6A7A8A" />
    <path d="M -260 0 Q -120 -90 120 -60 Q 230 -40 280 10 Q 200 60 0 60 Q -150 50 -260 0 Z" fill="#7A8A9A" />
    <path d="M -260 0 Q -120 40 0 60 Q 200 60 280 10 Q 200 30 0 30 Z" fill="#D8E0E8" />
    <path d="M -40 -70 L 20 -170 L 60 -60 Z" fill="#6A7A8A" />
    <path d="M 20 40 L -40 120 L 80 50 Z" fill="#6A7A8A" />
    <circle cx={200} cy={-20} r={9} fill="#111" />
    {[0, 1, 2].map((i) => (
      <line key={i} x1={120 - i * 18} y1={-20} x2={110 - i * 18} y2={20} stroke="#5A6A7A" strokeWidth={4} />
    ))}
  </g>
);

// Barra de tiempo vertical (millones de años): 0 arriba de la tarjeta, 460 abajo
const Y = (ma: number) => 760 + (ma / 460) * 620;

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={MAR} />
    <Tiburon x={420} y={1180} t={t} s={1.05} />
    <Emoji x={820} y={880} s={200}>
      🌳
    </Emoji>
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿tiburones más viejos que los árboles?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.nadaban], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Nadaban antes de que existiera el primer árbol + bucle abierto (cuántas extinciones han sobrevivido)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.nadaban, T.escamas], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={MAR} />
      <rect x={-60} y={1380} width={1200} height={140} fill="#5A4A3A" />
      <Tiburon x={interpolate(t, [T.nadaban, T.escamas], [200, 700], clamp)} y={1060} t={t} s={0.9} />
      <Emoji x={860} y={1320} s={90} op={aparece(t, T.nadaban + 2.3) * 0.4}>
        🌱
      </Emoji>
      <BucleAbierto t={t} d={T.final} hasta={T.escamas} texto="cuántas extinciones sobrevivieron: al final" />
    </Lienzo>
  );
};

// C. Escamas de tiburón de 450 millones de años; primeros árboles: 385 millones
export const Cifras: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.escamas, T.sesenta], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={MAR} />
        <line x1={300} y1={Y(0)} x2={300} y2={Y(460)} stroke={C.grey} strokeWidth={8} />
        <Texto x={200} y={Y(0) + 10} size={32} color={C.grey}>
          hoy
        </Texto>
        <g opacity={aparece(t, T.cuatrocientos)}>
          <circle cx={300} cy={Y(450)} r={16} fill={C.cyan} />
          <Emoji x={420} y={Y(450) - 10} s={80}>
            🦈
          </Emoji>
          <Texto x={680} y={Y(450)} size={46} color={C.cyan}>
            450 millones
          </Texto>
        </g>
        <g opacity={aparece(t, T.trescientos)}>
          <circle cx={300} cy={Y(385)} r={16} fill={C.yellow} />
          <Emoji x={420} y={Y(385) - 20} s={80}>
            🌳
          </Emoji>
          <Texto x={680} y={Y(385)} size={46} color={C.yellow}>
            385 millones
          </Texto>
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.escamas)}>
          {t < T.primeros ? "las escamas de tiburón más antiguas" : "los primeros árboles"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.cuatrocientos} x={300} y={Y(450)} tam={100} color={C.cyan} />
    </>
  );
};

// D. Más de 60 millones de años antes que los árboles; también antes que los dinosaurios y los mamíferos
export const Antes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const hitos = [
    { ma: 450, e: "🦈", c: C.cyan, d: T.sesenta - 1 },
    { ma: 385, e: "🌳", c: C.yellow, d: T.sesenta - 1 },
    { ma: 230, e: "🦕", c: C.orange, d: T.dinosaurios },
    { ma: 200, e: "🐭", c: C.purple, d: T.mamiferos },
  ];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.sesenta, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={MAR} />
        <line x1={300} y1={Y(0)} x2={300} y2={Y(460)} stroke={C.grey} strokeWidth={8} />
        <line x1={340} y1={Y(450)} x2={340} y2={Y(385)} stroke={C.cyan} strokeWidth={16} opacity={aparece(t, T.sesenta)} />
        {hitos.map((h) => (
          <g key={h.e} opacity={aparece(t, h.d)}>
            <circle cx={300} cy={Y(h.ma)} r={16} fill={h.c} />
            <Emoji x={470} y={Y(h.ma) - 10} s={80}>
              {h.e}
            </Emoji>
            <Texto x={700} y={Y(h.ma)} size={40} color={h.c}>
              {`${h.ma} M`}
            </Texto>
          </g>
        ))}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.sesenta)}>
          {t < T.dinosaurios ? "+60 millones de años antes" : t < T.mamiferos ? "antes que los dinosaurios" : "y que los mamíferos"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.sesenta} x={340} y={Y(418)} r={160} color={C.cyan} />
    </>
  );
};

// E. ¿Y las extinciones? Sobrevivieron a cuatro de las cinco grandes, incluida la que acabó con los dinosaurios
export const Extinciones: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={MAR} />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} opacity={aparece(t, T.cuatro + i * 0.2)}>
            <circle cx={160 + i * 190} cy={980} r={70} fill={i === 0 ? "#3A4A5A" : "#2A5A4A"} stroke={i === 4 && t >= T.acabo ? C.orange : C.grey} strokeWidth={6} />
            <Texto x={160 + i * 190} y={990} size={70} color={C.white}>
              {i === 0 ? "?" : "✓"}
            </Texto>
          </g>
        ))}
        {t >= T.acabo && (
          <Emoji x={920} y={830} s={90}>
            ☄️
          </Emoji>
        )}
        <Tiburon x={540} y={1220} t={t} s={0.8} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.cuatro ? "¿y las extinciones?" : t < T.acabo ? "sobrevivieron a 4 de las 5 grandes" : "incluida la de los dinosaurios"}
        </Texto>
        <Tarjeta x={290} y={1390} w={500} h={100} op={aparece(t, T.grandes)}>
          <Texto x={540} y={1456} size={46} color={C.yellow}>
            4 de 5 🦈
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Particulas t={t} d={T.acabo} x={920} y={830} colores={[C.orange, C.red, C.yellow]} />
    </>
  );
};

// F. Cierre: por eso los tiburones son más viejos que los árboles (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
