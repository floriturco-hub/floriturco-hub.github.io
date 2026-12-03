import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/ojosahara/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Estructura de Richat (Mauritania), ~40 km: domo levantado por magma hace ~100 millones de
// años y erosionado en anillos; referencia visual para astronautas.
export const T = {
  mauritania: 2.87, // Mauritania
  cuarenta: 5.46, // cuarenta
  final: 7.05, // final
  richat: 10.91, // Richat
  crater: 14.98, // cráter
  impacto: 17.64, // impacto
  magma: 20.22, // magma
  cupula: 23.20, // cúpula
  viento: 24.66, // viento
  capas: 26.84, // capas
  cebolla: 32.00, // cebolla
  yp: 32.80, // ¿Y
  espacio: 34.40, // espacio
  referencia: 36.87, // referencia
  eso: 37.89, // eso
  fin: 39.34, // FIN
};

const ARENA = "#D8A868";
const ANILLOS = ["#8A5A3A", "#C89060", "#6A4A3A", "#B88050", "#5A3A2A", "#A87048", "#4A3A3A"];

// El Ojo visto desde arriba: anillos concéntricos algo irregulares
const Ojo: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly op?: number; readonly giro?: number }> = ({ x, y, r, op = 1, giro = 0 }) => (
  <g opacity={op} transform={`translate(${x} ${y}) rotate(${giro})`}>
    {ANILLOS.map((c, i) => {
      const k = 1 - i / ANILLOS.length;
      return <ellipse key={i} cx={6 * Math.sin(i)} cy={4 * Math.cos(i)} rx={r * k} ry={r * k * 0.94} fill={c} />;
    })}
    <circle cx={0} cy={0} r={r * 0.08} fill="#3A2A2A" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={ARENA} />
    <Ojo x={540} y={1060} r={360} giro={t * 3} />
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿qué es este ojo gigante?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.mauritania], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. En el desierto de Mauritania, anillos perfectos de unos 40 km + bucle abierto (los astronautas)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.mauritania, T.richat], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={ARENA} />
      <Ojo x={540} y={1060} r={300} />
      <Texto x={540} y={650} size={46} color="#3A2A1A" op={aparece(t, T.mauritania)}>
        desierto de Mauritania
      </Texto>
      <Cifra x={540} y={1450} texto="~40 km" op={aparece(t, T.cuarenta)} />
      <BucleAbierto t={t} d={T.final} hasta={T.richat} texto="por qué lo usan los astronautas: al final" />
    </Lienzo>
  );
};

// C. Estructura de Richat: ¿el cráter de un meteorito? No hay rastro de impacto
export const Crater: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cae = interpolate(t, [T.crater - 0.3, T.crater + 0.9], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.richat, T.magma], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={ARENA} />
      <Ojo x={540} y={1100} r={280} />
      <Texto x={540} y={650} size={46} color="#3A2A1A" op={aparece(t, T.richat)}>
        estructura de Richat
      </Texto>
      <g opacity={aparece(t, T.crater) * (1 - aparece(t, T.impacto + 0.8))}>
        <circle cx={interpolate(cae, [0, 1], [980, 600])} cy={interpolate(cae, [0, 1], [600, 1040])} r={36} fill="#5A4A4A" stroke={C.orange} strokeWidth={6} />
        <line x1={interpolate(cae, [0, 1], [1060, 680])} y1={interpolate(cae, [0, 1], [520, 960])} x2={interpolate(cae, [0, 1], [990, 610])} y2={interpolate(cae, [0, 1], [590, 1030])} stroke={C.orange} strokeWidth={10} opacity={0.6} />
      </g>
      <Texto x={540} y={790} size={40} color="#3A2A1A" op={aparece(t, T.crater)}>
        ¿un meteorito?
      </Texto>
      <Cruz x={540} y={1100} s={90} op={aparece(t, T.impacto)} />
    </Lienzo>
  );
};

// D. El magma levantó una cúpula; el viento y el agua la gastaron y las capas quedaron en círculos, como una cebolla
export const Cupula: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const alto = interpolate(t, [T.magma, T.cupula + 0.6], [0, 1], clamp);
  const gasta = interpolate(t, [T.viento, T.capas + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.magma, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#E8D0A8" />
        <clipPath id="ojo-corte">
          <rect x={-60} y={560 + 300 * gasta} width={1200} height={1000} />
        </clipPath>
        <g clipPath="url(#ojo-corte)">
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M -60 ${1240 - i * 60} Q 540 ${1240 - i * 60 - 320 * alto} 1140 ${1240 - i * 60} L 1140 ${1300 - i * 60} Q 540 ${1300 - i * 60 - 320 * alto} -60 ${1300 - i * 60} Z`} fill={ANILLOS[i]} />
          ))}
        </g>
        <path d={`M 440 1500 Q 540 ${1400 - 120 * alto} 640 1500 Z`} fill={C.orange} opacity={aparece(t, T.magma)} />
        <Texto x={540} y={650} size={44} color="#3A2A1A" op={aparece(t, T.magma)}>
          el magma empuja
        </Texto>
        <g opacity={aparece(t, T.viento)}>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${-40 + ((t * 300 + i * 220) % 1200)} ${760 + i * 40} q 40 -20 80 0`} stroke="#FFFFFF" strokeWidth={5} fill="none" />
          ))}
        </g>
        <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.capas)}>
          <Texto x={540} y={1446} size={40} color={C.yellow}>
            capas duras y blandas en anillos
          </Texto>
        </Tarjeta>
        <Ojo x={880} y={800} r={110} op={aparece(t, T.cebolla)} />
      </Lienzo>
      <Destello t={t} d={T.cebolla} x={880} y={800} tam={90} color={C.white} />
    </>
  );
};

// E. ¿Y los astronautas? Desde el espacio se ve tan bien que lo usan como punto de referencia
export const Espacio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#05061A" />
        {Array.from({ length: 30 }, (_, i) => (
          <circle key={i} cx={(i * 137) % 1080} cy={580 + ((i * 89) % 380)} r={2 + (i % 3)} fill="#FFFFFF" opacity={0.6} />
        ))}
        <circle cx={540} cy={1700} r={760} fill="#2A5AA8" />
        <path d="M 200 1100 Q 400 1000 640 1060 Q 760 1120 700 1260 Q 500 1320 260 1260 Z" fill={ARENA} />
        <Ojo x={430} y={1160} r={36} />
        <g transform={`translate(${760 + 30 * Math.sin(t)} 800)`}>
          <rect x={-90} y={-12} width={180} height={24} fill="#C8C8D0" />
          <rect x={-150} y={-40} width={50} height={80} fill="#3A5AA8" />
          <rect x={100} y={-40} width={50} height={80} fill="#3A5AA8" />
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          ¿y los astronautas?
        </Texto>
        <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.referencia)}>
          <Texto x={540} y={1446} size={40} color={C.yellow}>
            punto de referencia
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.referencia} x={430} y={1160} r={120} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso este ojo gigante (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
