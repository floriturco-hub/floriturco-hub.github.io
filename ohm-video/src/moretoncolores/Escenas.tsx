import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Emoji, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/moretoncolores/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Hematoma: la hemo-oxigenasa de los macrófagos degrada el hemo a biliverdina (verde), que la
// biliverdina reductasa pasa a bilirrubina (amarilla); queda hemosiderina (marrón). Con la edad, la piel adelgaza y los capilares se vuelven frágiles.
export const T = {
  golpeas: 2.15, // golpeas
  final: 6.62, // final
  golpe: 10.18, // golpe
  sangre: 13.31, // sangre
  roja: 15.49, // roja
  hemoglobina: 17.24, // hemoglobina
  defensas: 18.91, // defensas
  biliverdina: 23.71, // biliverdina
  bilirrubina: 26.04, // bilirrubina
  yp: 28.22, // ¿Y
  edad: 30.40, // edad
  fragiles: 32.95, // frágiles
  eso: 35.56, // eso
  fin: 37.31, // FIN
};

const FONDO = "#24222E";
const PIEL = "#E8C0A0";

// Mancha en la piel con color interpolado (rgb)
const Mancha: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly color: string; readonly op?: number }> = ({ x, y, r, color, op = 1 }) => (
  <g opacity={op}>
    <ellipse cx={x} cy={y} rx={r * 1.2} ry={r} fill={color} opacity={0.35} />
    <ellipse cx={x} cy={y} rx={r * 0.9} ry={r * 0.75} fill={color} opacity={0.75} />
  </g>
);

// Colores del moretón según la etapa 0..3 (rojo, morado, verde, amarillo)
const etapa = (k: number) => {
  const cs = [
    [200, 40, 50],
    [110, 40, 120],
    [90, 140, 70],
    [210, 190, 70],
  ];
  const i = Math.min(2, Math.floor(k));
  const f = Math.min(1, k - i);
  const c = cs[i].map((v, j) => Math.round(v + (cs[i + 1][j] - v) * f));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <rect x={160} y={820} width={760} height={480} rx={200} fill={PIEL} />
    <Mancha x={540} y={1060} r={150} color={etapa((t * 0.6) % 3)} />
    <Texto x={880} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué un moretón cambia de color?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.golpeas], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Te golpeas: morado, verde, amarillo + bucle abierto (a quién le salen más)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.golpeas + 1.4, T.golpeas + 3.8], [1, 3], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.golpeas, T.golpe], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <rect x={160} y={820} width={760} height={480} rx={200} fill={PIEL} />
        <Mancha x={540} y={1060} r={150} color={etapa(k)} op={aparece(t, T.golpeas + 0.3)} />
        <BucleAbierto t={t} d={T.final} hasta={T.golpe} texto="a quién le salen más: al final" />
      </Lienzo>
      <Destello t={t} d={T.golpeas + 0.2} x={540} y={1060} tam={140} color={C.white} />
    </>
  );
};

// C. El golpe rompe vasos diminutos y la sangre se escapa: roja y luego morada, por la hemoglobina
export const Vasos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.roja, T.hemoglobina], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.golpe, T.defensas], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <rect x={-60} y={800} width={1200} height={120} fill={PIEL} />
        <rect x={-60} y={920} width={1200} height={500} fill="#D8A088" />
        <path d="M -60 1120 C 300 1080 700 1160 1140 1110" stroke="#B03040" strokeWidth={30} fill="none" />
        {t >= T.golpe + 0.6 && <circle cx={540} cy={1120} r={30} fill={FONDO} />}
        <Mancha x={540} y={1060} r={interpolate(t, [T.sangre, T.sangre + 1.5], [20, 170], clamp)} color={etapa(k)} op={aparece(t, T.sangre)} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.golpe)}>
          {t < T.sangre ? "el golpe rompe vasos diminutos" : t < T.roja ? "la sangre se escapa" : t < T.hemoglobina ? "roja y luego morada" : "por la hemoglobina"}
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.golpe + 0.6} x={540} y={1120} color={C.red} />
    </>
  );
};

// D. Las defensas la desmontan paso a paso: hemoglobina -> biliverdina (verde) -> bilirrubina (amarilla)
export const Etapas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const pasos: readonly [string, number, number][] = [
    ["hemoglobina", 1, T.defensas],
    ["biliverdina", 2, T.biliverdina],
    ["bilirrubina", 3, T.bilirrubina],
  ];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.defensas, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {pasos.map(([n, k, d], i) => (
          <g key={n} opacity={aparece(t, d)}>
            <Mancha x={220 + i * 320} y={1020} r={110} color={etapa(k)} />
            <Texto x={220 + i * 320} y={1220} size={34} color={C.white}>
              {n}
            </Texto>
            {i < 2 && (
              <path d={`M ${320 + i * 320} 1020 l 40 0 m -16 -16 l 16 16 l -16 16`} stroke={C.grey} strokeWidth={6} fill="none" opacity={aparece(t, pasos[i + 1][2])} />
            )}
          </g>
        ))}
        <Emoji x={540} y={1360} s={100} op={aparece(t, T.defensas + 0.6)}>
          🦠
        </Emoji>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.defensas)}>
          {t < T.biliverdina ? "tus defensas la desmontan" : t < T.bilirrubina ? "biliverdina: verde" : "bilirrubina: amarilla"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.biliverdina} x={540} y={1020} tam={110} color={C.white} />
      <Destello t={t} d={T.bilirrubina} x={860} y={1020} tam={110} color={C.yellow} />
    </>
  );
};

// E. ¿Y por qué a algunos les salen más? Con la edad la piel adelgaza y los vasos se vuelven frágiles
export const Edad: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const grosor = interpolate(t, [T.edad, T.edad + 1.5], [120, 40], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Persona x={260} y={1260} s={1.7} color="#8A7A9A" op={aparece(t, T.edad)} />
        <rect x={460} y={900} width={500} height={grosor} fill={PIEL} />
        <rect x={460} y={900 + grosor} width={500} height={300} fill="#D8A088" />
        <path d={`M 460 ${1050 + grosor / 2} L 960 ${1050 + grosor / 2}`} stroke="#B03040" strokeWidth={20} strokeDasharray={t > T.fragiles ? "30 16" : "0"} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.edad ? "¿y por qué a algunos más?" : t < T.fragiles ? "la piel se adelgaza" : "los vasos se vuelven frágiles"}
        </Texto>
        <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.fragiles + 0.6)}>
          <Texto x={540} y={1446} size={42} color={C.yellow}>
            se rompen con menos
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.fragiles} x={710} y={1080} r={240} color={C.red} />
    </>
  );
};

// F. Cierre: por eso un moretón cambia de color (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
