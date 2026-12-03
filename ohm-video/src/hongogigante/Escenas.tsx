import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/hongogigante/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Armillaria ostoyae del Bosque Nacional Malheur (Oregón): ~9,1-9,6 km², un solo genet
// (Ferguson et al., 2003), edad estimada de 2.000 a 8.000 años. Rizomorfos negros («cordones de zapato»).
// El micelio de Armillaria es bioluminiscente («foxfire», fuego de los zorros).
export const T = {
  ballena: 2.18, // ballena
  hongo: 3.93, // hongo
  kilometros: 5.89, // kilómetros
  final: 7.64, // final
  armillaria: 10.54, // Armillaria
  tierra: 12.73, // tierra
  setas: 14.98, // setas
  cordones: 18.04, // cordones
  cientificos: 21.93, // científicos
  individuo: 26.98, // individuo
  miles: 28.51, // miles
  yp: 29.70, // ¿Y
  brillar: 31.71, // brillar
  verdosa: 33.24, // verdosa
  zorros: 35.85, // zorros
  eso: 36.73, // eso
  fin: 38.69, // FIN
};

const CIELO = "#1A2A3A";
const TIERRA = "#3A2A1E";

const Seta: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <rect x={-8} y={-40} width={16} height={40} fill="#E8D8B0" />
    <path d="M -36 -36 Q 0 -76 36 -36 Z" fill="#C8902A" />
  </g>
);

const Arbol: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-10} y={-80} width={20} height={80} fill="#5A3A1E" />
    <path d="M -50 -60 L 0 -200 L 50 -60 Z" fill="#2A6A3A" />
  </g>
);

// Red de rizomorfos bajo tierra; `luz` 0..1 los hace brillar en verde
const Red: React.FC<{ readonly y0: number; readonly avance: number; readonly luz?: number }> = ({ y0, avance, luz = 0 }) => (
  <g>
    {Array.from({ length: 14 }, (_, i) => {
      const x = 40 + i * 76;
      const y = y0 + 40 + ((i * 53) % 160);
      const x2 = x + 76;
      const y2 = y0 + 40 + (((i + 1) * 53) % 160);
      return (
        <path key={i} d={`M ${x} ${y} Q ${(x + x2) / 2} ${y + 60} ${x2} ${y2} M ${x} ${y} L ${x + 20} ${y0}`} stroke={luz > 0 ? "#8AFF7A" : "#141414"} strokeWidth={luz > 0 ? 6 : 8} fill="none" opacity={(i / 14 < avance ? 1 : 0) * (luz > 0 ? 0.5 + 0.5 * luz : 1)} />
      );
    })}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
    <rect x={-60} y={1000} width={1200} height={520} fill={TIERRA} />
    {[120, 360, 640, 900].map((x) => (
      <Arbol key={x} x={x} y={1000} />
    ))}
    <Red y0={1000} avance={1} luz={0.6 + 0.4 * Math.sin(t * 2)} />
    {[240, 520, 780].map((x) => (
      <Seta key={x} x={x} y={1000} />
    ))}
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿el ser vivo más grande?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.ballena], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. No es una ballena ni un árbol: un hongo de Oregón de casi 10 km² + bucle abierto (qué hace de noche)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ballena, T.armillaria], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        {t < T.hongo ? (
          <g>
            <Emoji x={340} y={1060} s={170}>
              🐋
            </Emoji>
            <Emoji x={740} y={1060} s={170} op={aparece(t, T.ballena + 0.5)}>
              🌳
            </Emoji>
            <Cruz x={340} y={1060} s={1.4} op={aparece(t, T.ballena + 0.3)} />
            <Cruz x={740} y={1060} s={1.4} op={aparece(t, T.ballena + 0.8)} />
          </g>
        ) : (
          <g>
            <Seta x={540} y={1160} s={3.5} />
            <Texto x={540} y={1340} size={70} color={C.yellow} op={aparece(t, T.kilometros - 0.3)}>
              ≈ 10 km²
            </Texto>
          </g>
        )}
        <BucleAbierto t={t} d={T.final} hasta={T.armillaria} texto="qué hace este hongo de noche: al final" />
      </Lienzo>
      <Destello t={t} d={T.hongo} x={540} y={1060} tam={160} color={C.yellow} />
    </>
  );
};

// Cruz roja sencilla (local para no depender de Piezas)
const Cruz: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M -60 -60 L 60 60 M 60 -60 L -60 60" stroke={C.red} strokeWidth={16} strokeLinecap="round" />
  </g>
);

// C. Armillaria: casi todo bajo tierra; en la superficie solo setas; debajo, red de filamentos y cordones negros conectados
export const Subsuelo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const baja = interpolate(t, [T.tierra - 0.5, T.tierra + 1], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.armillaria, T.cientificos], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <g transform={`translate(0 ${-260 * baja})`}>
          <rect x={-60} y={1000} width={1200} height={900} fill={TIERRA} />
          {[150, 450, 800].map((x) => (
            <Arbol key={x} x={x} y={1000} />
          ))}
          {[300, 620, 950].map((x) => (
            <Seta key={x} x={x} y={1000} s={1.2} op={aparece(t, T.setas - 0.6)} />
          ))}
          <Red y0={1060} avance={interpolate(t, [T.setas + 0.6, T.cordones + 1.5], [0, 1], clamp)} />
          <Red y0={1260} avance={interpolate(t, [T.cordones, T.cordones + 2.5], [0, 1], clamp)} />
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.armillaria)}>
          {t < T.tierra ? "se llama Armillaria" : t < T.setas ? "casi todo está bajo tierra" : t < T.cordones ? "arriba solo ves setas" : "abajo, cordones negros conectados"}
        </Texto>
        {t >= T.cordones + 1 && (
          <Emoji x={900} y={760} s={90}>
            👟
          </Emoji>
        )}
      </Lienzo>
      <Onda t={t} d={T.cordones} x={540} y={1100} r={320} color={C.orange} />
    </>
  );
};

// D. Muestras de muchos puntos del bosque: todas el mismo individuo. Podría tener miles de años
export const Individuo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const puntos = [
    [220, 900], [460, 980], [760, 880], [880, 1140], [600, 1220], [300, 1200], [520, 1080],
  ];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cientificos, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#22402A" />
        {puntos.map(([x, y], i) => (
          <g key={i} opacity={aparece(t, T.cientificos + 0.6 + i * 0.35)}>
            <circle cx={x} cy={y} r={30} fill={t >= T.individuo ? C.yellow : C.white} />
            {t >= T.individuo && (
              <Texto x={x} y={y + 12} size={34} color="#1A1A1A">
                =
              </Texto>
            )}
          </g>
        ))}
        {t >= T.individuo && <path d={`M ${puntos.map(([x, y]) => `${x} ${y}`).join(" L ")}`} stroke={C.yellow} strokeWidth={4} fill="none" opacity={0.6} />}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.cientificos)}>
          {t < T.individuo ? "muestras de todo el bosque" : t < T.miles ? "¡todas el mismo individuo!" : "podría tener miles de años"}
        </Texto>
        <Tarjeta x={290} y={1380} w={500} h={100} op={aparece(t, T.miles)}>
          <Texto x={540} y={1446} size={44} color={C.yellow}>
            ⏳ hasta 8.000 años
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.individuo} x={520} y={1080} tam={200} color={C.yellow} />
    </>
  );
};

// E. ¿Y de noche? Sus filamentos brillan en la oscuridad con luz verdosa: el «fuego de los zorros»
export const Noche: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const luz = aparece(t, T.brillar);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#05080E" />
        <rect x={-60} y={1000} width={1200} height={520} fill="#120E0A" />
        {[150, 450, 800].map((x) => (
          <g key={x} opacity={0.4}>
            <Arbol x={x} y={1000} />
          </g>
        ))}
        <Red y0={1000} avance={1} luz={luz * (0.7 + 0.3 * Math.sin(t * 3))} />
        <Red y0={1180} avance={1} luz={luz * (0.7 + 0.3 * Math.sin(t * 3 + 1))} />
        {t >= T.zorros - 0.4 && (
          <Emoji x={860} y={930} s={110}>
            🦊
          </Emoji>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.brillar ? "¿y de noche?" : t < T.verdosa ? "brilla en la oscuridad" : t < T.zorros ? "con una luz verdosa" : "el «fuego de los zorros»"}
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.brillar} x={540} y={1100} color="#8AFF7A" />
    </>
  );
};

// F. Cierre: por eso es el ser vivo más grande (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
