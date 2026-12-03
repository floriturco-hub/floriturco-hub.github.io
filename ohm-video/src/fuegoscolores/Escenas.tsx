import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/fuegoscolores/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Emisión atómica: Sr rojo, Na amarillo, Ba verde, Cu azul (CuCl, que se descompone por
// encima de ~1.200 °C: por eso el azul es el más difícil).
export const T = {
  fuegos: 1.89, // fuegos
  final: 5.96, // final
  metal: 9.53, // metal
  explosion: 11.93, // explosión
  electrones: 14.80, // electrones
  sueltan: 18.62, // sueltan
  estroncio: 22.04, // estroncio
  sodio: 23.49, // sodio
  bario: 25.02, // bario
  cobre: 26.33, // cobre
  huella: 28.14, // huella
  yp: 29.91, // ¿Y
  compuesto: 32.00, // compuesto
  blanco: 36.26, // blanco
  eso: 37.13, // eso
  fin: 38.33, // FIN
};

const CIELO = "#070A1E";
const METALES: [string, string][] = [["estroncio", "#FF3A3A"], ["sodio", "#FFC83A"], ["bario", "#3AE87A"], ["cobre", "#3A8AFF"]];

// Palmera de fuego artificial: `p` 0..1 expansión
const Palmera: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly p: number; readonly color: string }> = ({ x, y, r, p, color }) => (
  <g opacity={p > 0 ? Math.max(0, 1 - Math.max(0, p - 0.7) / 0.3) : 0}>
    {Array.from({ length: 18 }, (_, i) => {
      const a = (i / 18) * Math.PI * 2;
      const d = r * Math.min(1, p * 1.3);
      return (
        <g key={i}>
          <line x1={x + Math.cos(a) * d * 0.6} y1={y + Math.sin(a) * d * 0.6 + p * 30} x2={x + Math.cos(a) * d} y2={y + Math.sin(a) * d + p * 40} stroke={color} strokeWidth={5} strokeLinecap="round" />
          <circle cx={x + Math.cos(a) * d} cy={y + Math.sin(a) * d + p * 40} r={7} fill="#FFFFFF" />
        </g>
      );
    })}
  </g>
);

const Cielo: React.FC<{ readonly t: number; readonly colores?: string[] }> = ({ t, colores = ["#FF3A3A", "#3AE87A", "#FFC83A"] }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
    {colores.map((c, i) => (
      <Palmera key={i} x={260 + i * 280} y={860 + (i % 2) * 120} r={200} p={((t * 0.45 + i * 0.33) % 1)} color={c} />
    ))}
    <path d="M -60 1440 L 160 1380 L 300 1420 L 480 1350 L 700 1410 L 900 1360 L 1140 1420 L 1140 1520 L -60 1520 Z" fill="#05050C" />
  </>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Cielo t={t} />
    <Texto x={540} y={720} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿de dónde sale este color?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.fuegos], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Los fuegos artificiales pintan el cielo de rojo, verde y dorado + bucle abierto (el color más difícil)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.fuegos, T.metal], [1, 1.05])}>
        <Cielo t={t} />
        <BucleAbierto t={t} d={T.final} hasta={T.metal} texto="el color más difícil: al final" />
      </Lienzo>
      <Particulas t={t} d={T.fuegos + 0.5} x={540} y={900} n={24} semilla="fc" velocidad={260} gravedad={120} vida={1.2} duracion={0.3} colores={["#FF3A3A", "#3AE87A", "#FFC83A"]} />
    </>
  );
};

// C. Cada color sale de un metal; con la explosión los electrones saltan y al volver sueltan luz de un color fijo
export const Atomo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const salto = interpolate(t, [T.electrones, T.electrones + 0.6], [0, 1], clamp) * (1 - interpolate(t, [T.sueltan - 0.2, T.sueltan + 0.4], [0, 1], clamp));
  const r = 160 + 120 * salto;
  const a = t * 3;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.metal, T.estroncio], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <circle cx={540} cy={1080} r={60} fill={C.orange} opacity={aparece(t, T.metal)} />
        {[160, 280].map((rr) => (
          <circle key={rr} cx={540} cy={1080} r={rr} fill="none" stroke="#5A6AA8" strokeWidth={3} strokeDasharray="10 10" opacity={aparece(t, T.metal)} />
        ))}
        <circle cx={540 + Math.cos(a) * r} cy={1080 + Math.sin(a) * r} r={18} fill={C.cyan} opacity={aparece(t, T.metal)} />
        {t > T.sueltan &&
          Array.from({ length: 3 }, (_, i) => {
            const p = ((t - T.sueltan) * 0.8 + i / 3) % 1;
            return <path key={i} d={`M ${540 + 180 + p * 340} 1080 ${Array.from({ length: 8 }, (_, k) => `q 10 ${k % 2 ? 20 : -20} 20 0`).join(" ")}`} stroke="#FF3A3A" strokeWidth={5} fill="none" opacity={1 - p} />;
          })}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.metal)}>
          {t < T.explosion ? "un metal en la pólvora" : t < T.sueltan ? "el electrón salta" : "vuelve y suelta luz"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.explosion} x={540} y={1080} tam={140} color={C.orange} />
    </>
  );
};

// D. Estroncio rojo, sodio amarillo, bario verde, cobre azul: la huella digital de cada metal
export const Metales: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ds = [T.estroncio, T.sodio, T.bario, T.cobre];
  return (
    <Lienzo zoom={interpolate(t, [T.estroncio, T.yp], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
      {METALES.map(([n, c], i) => (
        <g key={n} opacity={aparece(t, ds[i])}>
          <Palmera x={180 + i * 240} y={900} r={110} p={Math.min(0.7, (t - ds[i]) * 0.6)} color={c} />
          <Texto x={180 + i * 240} y={1120} size={34} color={c}>
            {n}
          </Texto>
          {Array.from({ length: 3 }, (_, k) => (
            <rect key={k} x={140 + i * 240 + k * 26} y={1180} width={8} height={160} fill={c} opacity={0.9} />
          ))}
        </g>
      ))}
      <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.huella)}>
        <Texto x={540} y={1446} size={40} color={C.yellow}>
          la huella digital de cada metal
        </Texto>
      </Tarjeta>
    </Lienzo>
  );
};

// E. ¿Y el más difícil? El azul: el compuesto de cobre se destruye si el fuego se calienta demasiado y queda blanco
export const Azul: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const calor = interpolate(t, [T.compuesto + 0.6, T.blanco], [0, 1], clamp);
  const col = calor < 0.5 ? "#3A8AFF" : calor < 0.9 ? "#A8C8FF" : "#FFFFFF";
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <Palmera x={540} y={1000} r={260} p={0.55 + 0.1 * Math.sin(t * 2)} color={col} />
        <rect x={160} y={1380} width={760} height={30} rx={15} fill="#2A2A3A" />
        <rect x={160} y={1380} width={760 * calor} height={30} rx={15} fill={C.red} />
        <Texto x={540} y={1460} size={34} color={C.white}>
          temperatura
        </Texto>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          ¿y el más difícil?
        </Texto>
        <Tarjeta x={290} y={740} w={500} h={100} op={aparece(t, T.yp + 1.2)}>
          <Texto x={540} y={806} size={46} color="#3A8AFF">
            el azul
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.blanco} x={540} y={1000} r={320} color={C.white} />
    </>
  );
};

// F. Cierre: por eso sale este color (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
