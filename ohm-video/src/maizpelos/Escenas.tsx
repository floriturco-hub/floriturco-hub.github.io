import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/maizpelos/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Los «pelos» del maíz son estilos/estigmas: uno por óvulo (grano). El polen de la panoja
// germina en el estigma y el tubo polínico baja hasta el óvulo. Las espiguillas femeninas van en pares: filas pares.
export const T = {
  mazorca: 2.35, // mazorca
  final: 5.96, // final
  grano: 10.98, // grano
  tubos: 11.86, // tubos
  polen: 12.80, // polen
  arriba: 14.18, // arriba
  baja: 15.93, // baja
  fecunda: 18.58, // fecunda
  recibe: 20.00, // recibe
  huecos: 23.27, // huecos
  seiscientos: 25.38, // seiscientos
  yp: 28.73, // ¿Y
  parejas: 31.53, // parejas
  catorce: 34.29, // catorce
  eso: 36.66, // eso
  fin: 38.26, // FIN
};

const FONDO = "#2A3A1E";
const GRANO = "#F0C83A";
const PELO = "#E8C8A0";

// Mazorca vertical con granos; `faltan(i,j)` true si el grano no creció
const Mazorca: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly faltan?: (i: number, j: number) => boolean; readonly pelos?: number; readonly t?: number }> = ({ x, y, s = 1, faltan = () => false, pelos = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 12 }, (_, i) => (
      <path key={i} d={`M 0 -280 Q ${(i - 5.5) * 30 + 10 * Math.sin(t * 2 + i)} -380 ${(i - 5.5) * 50} -440`} stroke={PELO} strokeWidth={3} fill="none" opacity={pelos} />
    ))}
    <ellipse cx={0} cy={0} rx={110} ry={300} fill="#E8D8A0" />
    {Array.from({ length: 14 }, (_, j) =>
      Array.from({ length: 6 }, (_, i) =>
        faltan(i, j) ? null : <rect key={`${i}-${j}`} x={-90 + i * 30} y={-260 + j * 37} width={26} height={32} rx={8} fill={GRANO} />,
      ),
    )}
    <path d="M -120 300 Q -160 0 -60 -260 L -100 -100 Q -130 100 -40 300 Z" fill="#6A9A3A" />
    <path d="M 120 300 Q 160 0 60 -260 L 100 -100 Q 130 100 40 300 Z" fill="#5A8A2A" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Mazorca x={540} y={1180} s={1} t={t} />
    <circle cx={540} cy={790} r={130} fill="none" stroke={C.yellow} strokeWidth={6} opacity={q} />
    <Texto x={820} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿para qué son estos pelos?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.mazorca], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Al pelar una mazorca aparecen esos pelos que se pegan a todo + bucle abierto (por qué las filas son pares)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.mazorca, T.grano], [1, 1.05])}>
      <Inicio t={t} q={0} />
      <BucleAbierto t={t} d={T.final} hasta={T.grano} texto="por qué las filas son pares: al final" />
    </Lienzo>
  );
};

// C. Cada pelo va a un grano: son tubos que atrapan el polen de la flor de arriba; el polen baja y fecunda el grano
export const Polen: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = interpolate(t, [T.baja, T.fecunda], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.grano, T.recibe], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <g opacity={aparece(t, T.arriba - 0.4)}>
          {Array.from({ length: 7 }, (_, i) => (
            <line key={i} x1={540} y1={720} x2={460 + i * 27} y2={600} stroke="#C8A85A" strokeWidth={6} />
          ))}
          {Array.from({ length: 8 }, (_, i) => {
            const q = ((t - T.arriba) * 0.5 + i / 8) % 1;
            return <circle key={i} cx={480 + i * 20 + 30 * Math.sin(q * 6)} cy={640 + q * 400} r={6} fill={C.yellow} opacity={t > T.arriba ? 1 - q * 0.5 : 0} />;
          })}
        </g>
        <path d="M 540 1040 Q 640 1150 700 1340" stroke={PELO} strokeWidth={14} fill="none" opacity={aparece(t, T.grano)} />
        <rect x={660} y={1330} width={90} height={110} rx={26} fill={GRANO} opacity={aparece(t, T.grano)} />
        {t > T.baja && <circle cx={interpolate(p, [0, 1], [540, 700])} cy={interpolate(p, [0, 1], [1040, 1340])} r={12} fill={C.yellow} stroke="#FFFFFF" strokeWidth={3} />}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.grano) * (1 - aparece(t, T.arriba - 0.4))}>
          {t < T.tubos ? "un pelo, un grano" : "tubos que atrapan polen"}
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.fecunda)}>
          <Texto x={540} y={1466} size={42} color={C.yellow}>
            el polen baja y lo fecunda
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.fecunda} x={705} y={1385} tam={110} color={C.yellow} />
    </>
  );
};

// D. Si un pelo no recibe polen, su grano no crece y quedan huecos; 600 granos = 600 pelos
export const Huecos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const hueco = (i: number, j: number) => t > T.huecos - 0.6 && t < T.seiscientos && (i * 7 + j * 3) % 5 === 0;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.recibe, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Mazorca x={540} y={1180} s={1} faltan={hueco} pelos={0.6} t={t} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.recibe)}>
          {t < T.seiscientos ? "sin polen: hueco" : "600 granos = 600 pelos"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.seiscientos} x={540} y={1100} tam={140} color={C.yellow} />
    </>
  );
};

// E. ¿Y las filas pares? Las flores nacen en parejas: 14, 16 o 18 filas
export const Pares: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <circle cx={540} cy={1080} r={260} fill="#E8D8A0" />
        {Array.from({ length: 16 }, (_, i) => {
          const a = (i / 16) * Math.PI * 2;
          const par = Math.floor(i / 2) % 2 === 0;
          return (
            <rect key={i} x={-26} y={-300} width={52} height={80} rx={14} fill={GRANO} stroke={t > T.parejas && par ? C.orange : "none"} strokeWidth={5} transform={`translate(540 1080) rotate(${(a * 180) / Math.PI}) translate(0 70)`} opacity={aparece(t, T.yp + i * 0.05)} />
          );
        })}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.parejas ? "¿y las filas pares?" : "las flores nacen en parejas"}
        </Texto>
        <Tarjeta x={240} y={1400} w={600} h={100} op={aparece(t, T.catorce)}>
          <Texto x={540} y={1466} size={48} color={C.yellow}>
            14 · 16 · 18
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.parejas} x={540} y={1080} r={300} color={C.orange} />
    </>
  );
};

// F. Cierre: por eso existen estos pelos (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
