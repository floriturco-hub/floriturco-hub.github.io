import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/diasperdidos/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Bula Inter gravissimas (Gregorio XIII, 1582): jueves 4 → viernes 15 de octubre. El año
// juliano (365,25 d) excede al trópico en ~11 min. Rusia adoptó el gregoriano en febrero de 1918: el 25 de octubre de 1917
// juliano fue el 7 de noviembre gregoriano.
export const T = {
  quinientos: 2.40, // quinientos
  final: 8.22, // final
  calendario: 11.93, // calendario
  once: 13.82, // once
  solar: 15.56, // solar
  siglos: 16.51, // siglos
  error: 18.69, // error
  gregorio: 19.82, // Gregorio
  plumazo: 22.18, // plumazo
  bisiestos: 24.14, // bisiestos
  yp: 25.11, // ¿Y
  rusia: 26.36, // Rusia
  dieciocho: 29.31, // dieciocho
  noviembre: 32.07, // noviembre
  eso: 34.04, // eso
  fin: 35.93, // FIN
};

const FONDO = "#2A2238";

// Hoja de calendario
const Hoja: React.FC<{ readonly x: number; readonly y: number; readonly dia: string; readonly mes: string; readonly s?: number; readonly op?: number; readonly col?: string }> = ({ x, y, dia, mes, s = 1, op = 1, col = C.red }) => (
  <g opacity={op} transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-120} y={-150} width={240} height={300} rx={14} fill="#F8F4EC" />
    <rect x={-120} y={-150} width={240} height={70} rx={14} fill={col} />
    <Texto x={0} y={-100} size={34} color="#FFFFFF">
      {mes}
    </Texto>
    <Texto x={0} y={70} size={130} color="#2A2A3A">
      {dia}
    </Texto>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Hoja x={320} y={1060} dia="4" mes="OCT" s={1.2} />
    <Hoja x={760} y={1060} dia="15" mes="OCT" s={1.2} />
    <Texto x={540} y={1080} size={70} color={C.yellow} op={0.6 + 0.4 * Math.sin(t * 3)}>
      →
    </Texto>
    <Texto x={540} y={1400} size={60} color={C.yellow} op={q}>
      ¿5... 14?
    </Texto>
  </>
);

// A. Gancho: ¿dónde quedaron estos diez días?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.quinientos], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. 1582, España: al jueves 4 le siguió el viernes 15 + bucle abierto (una revolución de octubre en noviembre)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.quinientos, T.calendario], [1, 1.05])}>
      <Inicio t={t} q={0} />
      <Tarjeta x={290} y={620} w={500} h={110} op={aparece(t, T.quinientos)}>
        <Texto x={540} y={694} size={56} color={C.yellow}>
          1582
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.calendario} texto="una revolución de octubre... en noviembre" />
    </Lienzo>
  );
};

// C. El calendario de entonces: años 11 minutos más largos; en siglos, 10 días de error
export const Error: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const desfase = interpolate(t, [T.siglos, T.error], [0.05, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.calendario, T.gregorio], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <circle cx={540} cy={1060} r={300} fill="none" stroke="#4A4A6A" strokeWidth={6} />
        <circle cx={540} cy={1060} r={50} fill={C.yellow} />
        <circle cx={540 + 300 * Math.cos(-Math.PI / 2)} cy={1060 + 300 * Math.sin(-Math.PI / 2)} r={30} fill={C.cyan} opacity={aparece(t, T.solar - 0.6)} />
        <circle cx={540 + 300 * Math.cos(-Math.PI / 2 + desfase * 0.6)} cy={1060 + 300 * Math.sin(-Math.PI / 2 + desfase * 0.6)} r={30} fill={C.red} opacity={aparece(t, T.calendario)} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.calendario)}>
          {t < T.once ? "el calendario de entonces" : t < T.siglos ? "cada año: 11 minutos de más" : "en siglos se acumuló"}
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.error - 0.4)}>
          <Texto x={540} y={1466} size={44} color={C.red}>
            10 días de error
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.error} x={720} y={820} tam={110} color={C.red} />
    </>
  );
};

// D. El papa Gregorio borró los 10 días de un plumazo y cambió la regla de los bisiestos
export const Gregorio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.gregorio, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Persona x={200} y={1300} s={1.4} color="#C8C8C0" />
        <path d="M 160 1000 L 200 920 L 240 1000 Z" fill="#E8E8E0" />
        <g transform="translate(380 820)">
          {Array.from({ length: 10 }, (_, i) => (
            <g key={i} transform={`translate(${(i % 5) * 120} ${Math.floor(i / 5) * 150})`}>
              <rect x={0} y={0} width={100} height={130} rx={8} fill="#F8F4EC" opacity={1 - 0.6 * aparece(t, T.plumazo + i * 0.05)} />
              <Texto x={50} y={90} size={50} color="#2A2A3A">
                {String(5 + i)}
              </Texto>
              <path d="M 6 6 L 94 124" stroke={C.red} strokeWidth={10} opacity={aparece(t, T.plumazo - 0.4 + i * 0.05)} />
            </g>
          ))}
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.gregorio)}>
          {t < T.plumazo - 0.4 ? "el papa Gregorio decidió..." : t < T.bisiestos - 0.4 ? "borrar 10 días de un plumazo" : "y cambiar los bisiestos"}
        </Texto>
        <Tarjeta x={290} y={1380} w={500} h={100} op={aparece(t, T.bisiestos - 0.4)}>
          <Texto x={540} y={1446} size={40} color={C.yellow}>
            nueva regla bisiesta
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.plumazo} x={680} y={960} tam={120} color={C.red} />
    </>
  );
};

// E. ¿Y la revolución? Rusia mantuvo el calendario viejo hasta 1918: su Revolución de Octubre fue en noviembre
export const Revolucion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#3A1A1A" />
        <Hoja x={320} y={1080} dia="25" mes="OCT" s={1.1} op={aparece(t, T.rusia)} />
        <Hoja x={760} y={1080} dia="7" mes="NOV" s={1.1} col={C.purple} op={aparece(t, T.noviembre - 0.4)} />
        <Texto x={320} y={1320} size={34} color={C.grey} op={aparece(t, T.rusia)}>
          en Rusia
        </Texto>
        <Texto x={760} y={1320} size={34} color={C.grey} op={aparece(t, T.noviembre - 0.4)}>
          en el resto del mundo
        </Texto>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.rusia ? "¿y la revolución?" : t < T.noviembre - 0.4 ? "Rusia: calendario viejo hasta 1918" : "Octubre... en noviembre"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.noviembre} x={760} y={1080} r={260} color={C.purple} />
    </>
  );
};

// F. Cierre: por eso desaparecieron estos diez días (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
