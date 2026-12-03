import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/orejascrecen/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Heathcote (BMJ, 1995): la oreja se alarga ~0,22 mm/año en adultos. Se atribuye a la pérdida
// de colágeno y elastina y a la gravedad, sobre todo en el lóbulo; la punta de la nariz también desciende con la edad.
export const T = {
  mayores: 2.91, // mayores
  final: 5.78, // final
  estudio: 8.36, // estudio
  milimetros: 12.65, // milímetros
  cartilago: 15.64, // cartílago
  colageno: 17.93, // colágeno
  gravedad: 19.42, // gravedad
  lobulo: 22.18, // lóbulo
  aretes: 26.33, // aretes
  yp: 28.73, // ¿Y
  nariz: 30.18, // nariz
  alarga: 31.96, // alarga
  anos: 34.55, // años
  eso: 35.27, // eso
  fin: 37.31, // FIN
};

const FONDO = "#2A2238";
const PIEL = "#F0C8A0";

// Oreja: `l` alargamiento extra del lóbulo (px)
const Oreja: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly l?: number; readonly arete?: number }> = ({ x, y, s = 1, l = 0, arete = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M 0 -200 C 140 -200 170 -60 130 20 C 100 80 80 ${120 + l} 40 ${170 + l} C 10 ${200 + l} -40 ${190 + l} -40 ${140 + l} L -40 -140 C -40 -180 -20 -200 0 -200 Z`} fill={PIEL} stroke="#C89A70" strokeWidth={6} />
    <path d="M 10 -150 C 90 -150 110 -60 80 0 C 60 40 30 40 20 0" stroke="#C89A70" strokeWidth={10} fill="none" />
    {arete > 0 && (
      <g opacity={arete}>
        <circle cx={10} cy={170 + l} r={8} fill={C.yellow} />
        <path d={`M 10 ${178 + l} L 10 ${230 + l}`} stroke={C.yellow} strokeWidth={6} />
        <circle cx={10} cy={250 + l} r={24} fill={C.yellow} />
      </g>
    )}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Oreja x={540} y={1040} s={1.5} l={30 + 30 * Math.sin(t * 1.5)} />
    <Texto x={840} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿tus orejas siguen creciendo?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.mayores], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Las personas mayores suelen tener orejas grandes + bucle abierto (qué otra parte de la cara cambia)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.mayores, T.estudio], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Oreja x={300} y={1060} s={0.9} />
      <Oreja x={780} y={1060} s={0.9} l={interpolate(t, [T.mayores, T.mayores + 2], [0, 70], clamp)} />
      <Texto x={300} y={1420} size={36} color={C.cyan}>
        20 años
      </Texto>
      <Texto x={780} y={1420} size={36} color={C.orange}>
        80 años
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.estudio} texto="qué más cambia en tu cara: al final" />
    </Lienzo>
  );
};

// C. Un estudio midió cientos de orejas: se alargan ~2 mm cada 10 años; pero no crece nuevo cartílago
export const Estudio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.estudio, T.colageno], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Oreja x={460} y={1060} s={1.2} l={interpolate(t, [T.milimetros - 1, T.milimetros + 1], [0, 40], clamp)} />
        <g opacity={aparece(t, T.estudio)}>
          <rect x={760} y={780} width={30} height={560} fill={C.yellow} />
          {Array.from({ length: 12 }, (_, i) => (
            <line key={i} x1={760} y1={800 + i * 46} x2={i % 2 ? 780 : 800} y2={800 + i * 46} stroke="#3A2A1A" strokeWidth={4} />
          ))}
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.estudio)}>
          {t < T.cartilago ? "un estudio midió sus orejas" : "no crece cartílago nuevo"}
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.milimetros - 0.6)}>
          <Texto x={540} y={1466} size={44} color={C.yellow}>
            ~2 mm cada 10 años
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.milimetros} x={775} y={1060} tam={110} color={C.yellow} />
    </>
  );
};

// D. La piel pierde colágeno y la gravedad tira hacia abajo, sobre todo del lóbulo; los aretes pesados aceleran el estiramiento
export const Gravedad: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const l = interpolate(t, [T.gravedad, T.aretes + 1], [10, 70], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.colageno, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.gravedad ? (
          <g>
            {Array.from({ length: 6 }, (_, i) => (
              <path key={i} d={`M 200 ${860 + i * 90} q 170 ${-50 * (1 - aparece(t, T.colageno + 0.6))} 340 0 t 340 0`} stroke="#E8A8B8" strokeWidth={10} fill="none" />
            ))}
          </g>
        ) : (
          <g>
            <Oreja x={480} y={1000} s={1.2} l={l} arete={aparece(t, T.aretes)} />
            <Flecha x1={820} y1={900} x2={820} y2={1260} color={C.orange} op={aparece(t, T.gravedad)} />
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.colageno)}>
          {t < T.gravedad ? "la piel pierde colágeno" : t < T.lobulo ? "la gravedad tira hacia abajo" : t < T.aretes ? "sobre todo del lóbulo" : "los aretes pesados aceleran"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.lobulo} x={500} y={1200} tam={110} color={C.orange} />
    </>
  );
};

// E. ¿Y qué más cambia? La nariz: la punta cae y se alarga, por eso parece más grande con los años
export const Nariz: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cae = interpolate(t, [T.alarga - 0.6, T.alarga + 1], [0, 40], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <g transform="translate(540 1060)">
          <path d={`M -60 -260 C -60 -100 -40 0 ${-120 - cae * 0.5} ${80 + cae} C ${-100} ${130 + cae} -30 ${130 + cae} 0 ${100 + cae * 0.5}`} stroke="#C89A70" strokeWidth={10} fill="none" />
          <path d="M 0 100 C 60 100 120 40 160 -40" stroke="#C89A70" strokeWidth={6} fill="none" opacity={0.4} />
          <circle cx={40} cy={-200} r={16} fill="#1A1A1A" />
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.nariz ? "¿y qué más cambia?" : "la nariz"}
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.alarga)}>
          <Texto x={540} y={1466} size={42} color={C.yellow}>
            la punta cae y se alarga
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.nariz} x={420} y={1140} r={260} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso tus orejas siguen creciendo (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
