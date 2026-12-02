import { interpolate, random } from "remotion";
import { Destello, Onda, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/tierradetiene/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11).
export const T = {
  detiene: 0.82, // detiene
  imagina: 1.62, // Imagina
  golpe: 2.88, // golpe
  final: 3.70, // final
  viento: 4.62, // viento
  ecuador: 6.58, // ecuador
  superficie: 7.26, // superficie
  kilometros: 8.46, // 1670
  aire: 11.72, // aire
  notarlo: 13.76, // notarlo
  planeta: 14.84, // planeta
  sujeto: 17.02, // sujeto
  personas: 18.68, // personas
  este: 21.90, // este
  oceanos: 22.52, // océanos
  continentes: 24.18, // continentes
  aire2: 25.36, // aire
  huracan: 29.44, // huracán
  barreria: 30.10, // barrería
  suerte: 31.72, // suerte
  despacio: 33.32, // despacio
  milisegundos: 35.44, // milisegundos
  detiene2: 37.42, // detiene
  mejor: 38.22, // Mejor
  fin: 38.92, // FIN
};

// Tierra que gira: fase en radianes (desplaza los continentes)
const Tierra: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly fase: number; readonly ecuador?: number }> = ({ x, y, r, fase, ecuador = 0 }) => {
  const id = `tt${Math.round(r)}`;
  const conts = [0, 1.7, 3.4, 4.9];
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <circle cx={x} cy={y} r={r} />
        </clipPath>
      </defs>
      <circle cx={x} cy={y} r={r} fill="#2F7FE0" />
      <g clipPath={`url(#${id})`}>
        {conts.map((c, i) => {
          const a = ((c + fase) % (Math.PI * 2)) - Math.PI;
          const cx = x + Math.sin(a) * r;
          const vis = Math.cos(a) > -0.2;
          return vis ? (
            <ellipse key={i} cx={cx} cy={y - r * 0.2 + i * r * 0.15 - r * 0.2} rx={r * 0.32 * Math.max(0.2, Math.cos(a))} ry={r * 0.28} fill="#3DBE6A" />
          ) : null;
        })}
        <rect x={x - r} y={y - r * 0.05} width={r * 2} height={r * 0.1} fill={C.yellow} opacity={ecuador * 0.7} />
      </g>
      <circle cx={x} cy={y} r={r} fill="none" stroke="#BFE8FF" strokeWidth={4} opacity={0.5} />
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Tierra x={540} y={1000} r={300} fase={t * 0.8} />
    <Texto x={540} y={600} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿y si la Tierra se detiene?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.imagina], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Imagina que deja de girar de golpe + bucle abierto (el viento que arrasaría todo)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const tp = Math.min(t, T.golpe);
  const s = sacudida(t, T.golpe, 18, 0.5);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.imagina, T.ecuador], [1, 1.05])} dx={s.dx} dy={s.dy}>
        <Tierra x={540} y={1000} r={300} fase={tp * 0.8} />
        <Texto x={540} y={1420} size={52} color={C.red} op={aparece(t, T.golpe)}>
          ¡STOP!
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.ecuador} texto="el viento que arrasaría todo: al final" />
      </Lienzo>
      <Flash t={t} d={T.golpe} color={C.red} />
    </>
  );
};

// C. En el ecuador la superficie va a 1670 km/h; tú, el aire y el mar vas igual sin notarlo
export const Ecuador: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ecuador, T.planeta], [1, 1.05])}>
        <Tierra x={540} y={1050} r={300} fase={t * 0.8} ecuador={aparece(t, T.ecuador)} />
        <Flecha x1={300} y1={1050} x2={780} y2={1050} color={C.yellow} op={aparece(t, T.superficie)} grosor={10} />
        <Cifra x={540} y={700} texto="1670 km/h" sub="en el ecuador" op={aparece(t, T.kilometros - 0.3)} color={C.yellow} w={600} />
        <g opacity={aparece(t, T.aire)}>
          <Persona x={260} y={1450} s={0.5} color={C.purpleLight} />
          <path d="M 420 1420 q 40 -20 80 0 q 40 20 80 0" stroke="#BFE8FF" strokeWidth={8} fill="none" />
          <path d="M 680 1440 q 40 -30 80 0 q 40 30 80 0" stroke="#5FC8FF" strokeWidth={10} fill="none" />
          <Flecha x1={140} y1={1340} x2={940} y2={1340} color={C.cyan} grosor={6} op={0.7} />
        </g>
        <Texto x={540} y={1260} size={36} color={C.white} op={aparece(t, T.notarlo)}>
          ...sin notarlo
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Si frenara de golpe, lo que no está sujeto saldría hacia el este; los océanos sobre los continentes
export const Frena: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const vuela = interpolate(t, [T.personas - 0.2, T.este + 0.8], [0, 1], clamp);
  const ola = interpolate(t, [T.oceanos - 0.2, T.continentes + 0.6], [0, 1], clamp);
  const s = sacudida(t, T.planeta + 0.3, 12, 0.5);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.planeta, T.aire2], [1, 1.05])} dx={s.dx} dy={s.dy}>
        <rect x={-60} y={1200} width={1200} height={320} fill="#3A6A3A" />
        {/* edificio, auto y persona saliendo despedidos */}
        <g transform={`translate(${200 + 700 * vuela} ${-200 * Math.sin(vuela * Math.PI)}) rotate(${vuela * 40} 200 1100)`}>
          <rect x={140} y={900} width={120} height={300} fill="#5A5478" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={160} y={930 + i * 64} width={80} height={30} fill={C.yellow} opacity={0.6} />
          ))}
        </g>
        <g transform={`translate(${380 + 900 * vuela} ${1150 - 260 * Math.sin(vuela * Math.PI)}) rotate(${vuela * 300})`}>
          <rect x={-60} y={-24} width={120} height={48} rx={14} fill={C.red} />
          <circle cx={-34} cy={26} r={14} fill="#1A1A1A" />
          <circle cx={34} cy={26} r={14} fill="#1A1A1A" />
        </g>
        <g transform={`translate(${1000 * vuela} ${-300 * Math.sin(vuela * Math.PI)})`}>
          <Persona x={560} y={1200} s={0.6} color={C.purpleLight} />
        </g>
        <path d={`M -60 ${1200 - 400 * ola} Q 300 ${1100 - 500 * ola} ${-60 + 1300 * ola} 1200 L -60 1200 Z`} fill="#3A8FD8" opacity={0.9 * Math.min(1, ola * 3)} />
        <Flecha x1={700} y1={760} x2={960} y2={760} color={C.red} op={aparece(t, T.este)} grosor={10} />
        <Texto x={600} y={740} size={40} color={C.red} op={aparece(t, T.este)} anchor="end">
          hacia el este
        </Texto>
        <Texto x={540} y={620} size={40} color={C.white} op={aparece(t, T.sujeto)}>
          lo que no está sujeto sigue avanzando
        </Texto>
      </Lienzo>
    </>
  );
};

// E. El aire seguiría a esa velocidad: un viento más fuerte que cualquier huracán
export const Viento: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.aire2, T.suerte], [1, 1.05])}>
        <rect x={-60} y={1240} width={1200} height={280} fill="#3A4A3A" />
        {new Array(26).fill(0).map((_, i) => {
          const y = 640 + random(`vy${i}`) * 600;
          const x = ((t * 1400 + random(`vx${i}`) * 1400) % 1500) - 300;
          return <line key={i} x1={x} y1={y} x2={x + 220} y2={y} stroke="#DFF4FF" strokeWidth={4 + random(`vw${i}`) * 6} opacity={0.5} strokeLinecap="round" />;
        })}
        {new Array(8).fill(0).map((_, i) => {
          const x = ((t * 900 + i * 200) % 1400) - 200;
          return <rect key={i} x={x} y={900 + i * 40} width={30} height={20} fill="#8A7A6A" transform={`rotate(${t * 400 + i * 40} ${x} ${900 + i * 40})`} />;
        })}
        <Cifra x={540} y={720} texto="1670 km/h" sub="de viento" op={aparece(t, T.aire2)} color="#DFF4FF" w={600} />
        <Texto x={540} y={1380} size={40} color={C.red} op={aparece(t, T.huracan)}>
          más fuerte que cualquier huracán
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.barreria} x={540} y={1100} r={400} color="#DFF4FF" />
    </>
  );
};

// F. Por suerte frena muy despacio: el día se alarga unos 2 milisegundos por siglo
export const Despacio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.suerte, T.detiene2], [1, 1.05])}>
        <Tierra x={540} y={980} r={240} fase={t * 0.4} />
        <Texto x={540} y={620} size={44} color={C.cyan} op={aparece(t, T.suerte)}>
          por suerte, frena muy despacio
        </Texto>
        <Cifra x={540} y={1400} texto="+2 ms" sub="por siglo" op={aparece(t, T.milisegundos - 0.3)} color={C.cyan} w={420} />
      </Lienzo>
      <Destello t={t} d={T.milisegundos} x={700} y={1300} tam={80} color={C.cyan} />
    </>
  );
};

// G. Cierre: ¿y si se detiene? Mejor que no (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.detiene2, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
      <Texto x={540} y={1420} size={48} color={C.yellow} op={aparece(t, T.mejor)}>
        mejor que no
      </Texto>
    </Lienzo>
  );
};
