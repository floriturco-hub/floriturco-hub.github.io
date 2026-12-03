import { interpolate } from "remotion";
import { Destello, Onda, Rayos } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/eiffelcrece/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Dilatación térmica de la torre Eiffel: ~15 cm en verano y la punta se aleja del sol; 312 m → 330 m con antenas.
export const T = {
  hierro: 2.44, // hierro
  mide: 3.64, // mide
  final: 4.95, // final
  dilata: 8.85, // dilata
  atomos: 10.26, // átomos
  viga: 12.95, // viga
  miles: 14.84, // miles
  quince: 17.96, // quince
  sol: 20.00, // sol
  inclina: 23.86, // inclina
  yp: 26.69, // ¿Y
  antenas: 28.80, // antenas
  trescientos: 30.04, // trescientos
  treinta: 31.86, // treinta
  eso: 33.20, // eso
  fin: 35.27, // FIN
};

const CIELO = "#9AC4E8";
const HIERRO = "#7A5A3A";

// Torre Eiffel simplificada; `esc` estira en vertical, `inc` grados de inclinación, `ant` altura de antena
const Torre: React.FC<{ readonly x: number; readonly base: number; readonly h: number; readonly esc?: number; readonly inc?: number; readonly ant?: number; readonly color?: string }> = ({ x, base, h, esc = 1, inc = 0, ant = 0, color = HIERRO }) => {
  const H = h * esc;
  const w = h * 0.38;
  return (
    <g transform={`rotate(${inc} ${x} ${base})`}>
      <path d={`M ${x - w} ${base} Q ${x - w * 0.25} ${base - H * 0.45} ${x - 8} ${base - H} L ${x + 8} ${base - H} Q ${x + w * 0.25} ${base - H * 0.45} ${x + w} ${base} L ${x + w * 0.55} ${base} Q ${x} ${base - H * 0.18} ${x - w * 0.55} ${base} Z`} fill={color} />
      <rect x={x - w * 0.62} y={base - H * 0.27} width={w * 1.24} height={14} fill={color} />
      <rect x={x - w * 0.32} y={base - H * 0.55} width={w * 0.64} height={12} fill={color} />
      <rect x={x - 3} y={base - H - ant} width={6} height={ant} fill="#C8C8D0" />
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
    <rect x={-60} y={1400} width={1200} height={120} fill="#6AA84A" />
    <Torre x={540} base={1400} h={760} esc={1 + 0.01 * Math.sin(t * 2)} />
    <Texto x={820} y={820} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿la torre Eiffel crece en verano?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.hierro], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#FFD84A" />
    </>
  );
};

// B. Es de hierro y no siempre mide lo mismo + bucle abierto (cuánto ha crecido de verdad)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.hierro, T.dilata], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
      <rect x={-60} y={1400} width={1200} height={120} fill="#6AA84A" />
      <Torre x={540} base={1400} h={760} esc={1 + 0.03 * Math.sin(t * 3) * aparece(t, T.mide)} />
      <Texto x={540} y={1470} size={36} color={C.white} op={aparece(t, T.hierro)}>
        hierro
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.dilata} texto="cuánto ha crecido de verdad: al final" />
    </Lienzo>
  );
};

// C. El hierro se dilata con el calor: los átomos vibran y se separan; cada viga crece un poquito, pero hay miles
export const Atomos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sep = interpolate(t, [T.atomos, T.atomos + 1.2], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.dilata, T.quince], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#2A1A14" />
        <g opacity={1 - aparece(t, T.viga)}>
          {Array.from({ length: 20 }, (_, i) => {
            const c = i % 5;
            const f = Math.floor(i / 5);
            const d = 110 + 30 * sep;
            const v = 4 + 10 * sep;
            return <circle key={i} cx={540 + (c - 2) * d + v * Math.sin(t * 25 + i)} cy={1040 + (f - 1.5) * d + v * Math.cos(t * 23 + i)} r={36} fill="#FF8A3A" opacity={0.6 + 0.4 * sep} />;
          })}
        </g>
        <g opacity={aparece(t, T.viga)}>
          {Array.from({ length: 6 }, (_, i) => (
            <rect key={i} x={260 + (i % 3) * 200} y={880 + Math.floor(i / 3) * 200} width={160 + 12 * aparece(t, T.viga + 0.5)} height={24} fill={HIERRO} />
          ))}
          <Texto x={540} y={1360} size={44} color={C.yellow} op={aparece(t, T.miles)}>
            × miles de vigas
          </Texto>
        </g>
        <Texto x={540} y={650} size={42} color="#FF8A3A" op={aparece(t, T.dilata)}>
          el calor dilata el hierro
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.miles} x={540} y={1340} tam={70} color={C.yellow} />
    </>
  );
};

// D. En verano gana unos 15 cm; el sol calienta un lado: la punta se inclina alejándose del sol
export const Verano: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const crece = interpolate(t, [T.quince, T.quince + 1], [1, 1.04], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.quince, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <rect x={-60} y={1400} width={1200} height={120} fill="#6AA84A" />
        <circle cx={140} cy={700} r={80} fill="#FFD84A" opacity={aparece(t, T.sol)} />
        <Rayos x={140} y={700} t={t} n={10} largo={50} color="#FFD84A" id="solE" />
        <Torre x={540} base={1400} h={700} esc={crece} inc={2.5 * aparece(t, T.inclina)} />
        <line x1={300} y1={1400 - 700} x2={780} y2={1400 - 700} stroke={C.white} strokeWidth={3} strokeDasharray="10 8" opacity={aparece(t, T.quince)} />
        <g opacity={aparece(t, T.quince)}>
          <Cifra x={880} y={680} texto="+15 cm" color={C.yellow} />
        </g>
        <g opacity={aparece(t, T.inclina)}>
          <Flecha x1={620} y1={760} x2={760} y2={760} color="#FF6A5A" />
          <Texto x={760} y={1300} size={34} color={C.white}>
            se aleja del sol
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.quince} x={880} y={660} tam={80} color={C.yellow} />
    </>
  );
};

// E. ¿Y de verdad? Con las antenas ha pasado de 312 a 330 m
export const Antenas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ant = interpolate(t, [T.antenas, T.treinta + 0.5], [0, 60], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <rect x={-60} y={1400} width={1200} height={120} fill="#6AA84A" />
        <Torre x={420} base={1400} h={640} ant={ant} />
        <Texto x={540} y={650} size={44} color={C.yellow} op={aparece(t, T.yp)}>
          ¿y de verdad?
        </Texto>
        <Tarjeta x={620} y={900} w={400} h={110} op={aparece(t, T.trescientos)}>
          <Texto x={820} y={972} size={46} color={C.white}>
            312 m
          </Texto>
        </Tarjeta>
        <Tarjeta x={620} y={1060} w={400} h={110} op={aparece(t, T.treinta)}>
          <Texto x={820} y={1132} size={46} color={C.yellow}>
            330 m
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.treinta} x={420} y={760 - 60} r={140} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso la torre Eiffel crece en verano (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
