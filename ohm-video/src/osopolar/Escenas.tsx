import { interpolate } from "remotion";
import { Destello, Onda, Rayos } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/osopolar/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Pelo transparente y hueco (dispersión → blanco); piel negra; osos verdes por algas (zoológico de San Diego, 1979).
export const T = {
  blanco: 0.98, // blanco
  artico: 3.42, // Ártico
  pelo: 4.44, // pelo
  final: 6.69, // final
  transparente: 10.11, // transparente
  hueco: 11.05, // hueco
  luz: 12.58, // luz
  rebota: 13.64, // rebota
  mezclada: 17.45, // mezclada
  blanca: 19.71, // blanca
  nieve: 21.31, // nieve
  verde: 26.25, // verde
  algas: 27.31, // algas
  grasa: 30.55, // grasa
  diez: 31.27, // diez
  piel2: 34.18, // piel
  negra: 36.58, // negra
  sol: 38.47, // sol
  oso2: 39.20, // oso
  fin: 40.87, // FIN
};

const BLANCO = "#F4F4F8";

const Oso: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly color?: string; readonly op?: number }> = ({ x, y, s = 1, color = BLANCO, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    {[-130, -60, 80, 150].map((lx) => (
      <rect key={lx} x={lx - 28} y={20} width={56} height={130} rx={24} fill={color} />
    ))}
    <ellipse cx={20} cy={0} rx={200} ry={110} fill={color} />
    <ellipse cx={-200} cy={-40} rx={80} ry={60} fill={color} />
    <circle cx={-170} cy={-90} r={22} fill={color} />
    <circle cx={-240} cy={-50} r={9} fill="#1A1A1A" />
    <ellipse cx={-280} cy={-30} rx={14} ry={10} fill="#1A1A1A" />
  </g>
);

const Pelo: React.FC<{ readonly x: number; readonly y: number; readonly w?: number; readonly verde?: number; readonly op?: number }> = ({ x, y, w = 700, verde = 0, op = 1 }) => (
  <g opacity={op}>
    <rect x={x - w / 2} y={y - 70} width={w} height={140} rx={70} fill="#E8F4FF" opacity={0.25} stroke="#BFE8FF" strokeWidth={6} />
    <rect x={x - w / 2 + 30} y={y - 30} width={w - 60} height={60} rx={30} fill="#0B091D" stroke="#BFE8FF" strokeWidth={3} opacity={0.8} />
    <rect x={x - w / 2 + 30} y={y - 30} width={w - 60} height={60} rx={30} fill="#5AAA4A" opacity={verde * 0.8} />
  </g>
);

const Inicio: React.FC<{ readonly q: number }> = ({ q }) => (
  <>
    <rect x={-60} y={1250} width={1200} height={270} fill="#D8F0FF" />
    <Oso x={580} y={1100} s={1.4} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿el oso polar es blanco?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.artico], [1.12, 1])}>
        <Inicio q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={BLANCO} />
    </>
  );
};

// B. Parece el más blanco del Ártico, pero su pelo no tiene nada de blanco + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.artico, T.transparente], [1, 1.05])}>
      <rect x={-60} y={1250} width={1200} height={270} fill="#D8F0FF" />
      <Oso x={580} y={1100} s={1.2} />
      <g opacity={aparece(t, T.pelo)} transform="translate(800 820)">
        <circle cx={0} cy={0} r={110} fill="none" stroke={C.white} strokeWidth={10} />
        <line x1={78} y1={78} x2={150} y2={150} stroke={C.white} strokeWidth={14} />
        <line x1={-60} y1={40} x2={60} y2={-40} stroke="#E8F4FF" strokeWidth={10} opacity={0.4} />
      </g>
      <BucleAbierto t={t} d={T.final} hasta={T.transparente} texto="de qué color es su piel: al final" />
    </Lienzo>
  );
};

// C. Cada pelo es transparente y hueco por dentro
export const PeloHueco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.transparente, T.luz], [1, 1.05])}>
        <Pelo x={540} y={1000} op={aparece(t, T.transparente - 0.1)} />
        <Texto x={540} y={820} size={38} color="#BFE8FF" op={aparece(t, T.transparente)}>
          transparente
        </Texto>
        <Texto x={540} y={1200} size={38} color={C.white} op={aparece(t, T.hueco)}>
          y hueco por dentro
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.hueco} x={540} y={1000} tam={70} color="#BFE8FF" />
    </>
  );
};

// D. La luz rebota en todas direcciones dentro y fuera del pelo y sale mezclada: se ve blanca
export const Luz: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cols = ["#FF4A4A", "#FFD040", "#4AE060", "#4A8AFF"];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.luz, T.nieve], [1, 1.05])}>
        <Pelo x={540} y={1000} />
        {cols.map((c, i) => (
          <polyline key={i} points={`${150 + i * 40},700 ${300 + i * 60},${970 + i * 10} ${420 + i * 40},${1030 - i * 10} ${560 + i * 30},${975 + i * 12} ${700 + i * 20},${1025 - i * 8}`} fill="none" stroke={c} strokeWidth={6} opacity={aparece(t, T.rebota + i * 0.1)} />
        ))}
        <Flecha x1={760} y1={960} x2={940} y2={760} color="#FFFFFF" grosor={12} op={aparece(t, T.mezclada)} />
        <Texto x={540} y={700} size={34} color={C.white} op={aparece(t, T.luz)}>
          la luz entra y rebota
        </Texto>
        <Texto x={540} y={1300} size={40} color="#FFFFFF" op={aparece(t, T.blanca)}>
          luz mezclada = blanca
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.blanca} x={860} y={850} r={140} color="#FFFFFF" />
    </>
  );
};

// E. Igual que la nieve, que es hielo transparente
export const Nieve: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.nieve, T.verde], [1, 1.05])}>
      <g opacity={aparece(t, T.nieve)} transform={`translate(540 980) rotate(${t * 10})`}>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`rotate(${i * 60})`}>
            <line x1={-200} y1={0} x2={200} y2={0} stroke="#BFE8FF" strokeWidth={14} strokeLinecap="round" />
            <path d="M 120 0 l 40 -40 M 120 0 l 40 40 M -120 0 l -40 -40 M -120 0 l -40 40" stroke="#BFE8FF" strokeWidth={10} strokeLinecap="round" />
          </g>
        ))}
      </g>
      <Texto x={540} y={1320} size={34} color={C.white} op={aparece(t, T.nieve)}>
        la nieve: hielo transparente… y se ve blanca
      </Texto>
    </Lienzo>
  );
};

// F. En algunos zoológicos un oso se puso verde: crecieron algas en sus pelos huecos
export const Verde: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.verde, T.grasa], [1, 1.05])}>
        <Oso x={580} y={900} s={1} color={aparece(t, T.verde) > 0.5 ? "#C8E0A8" : BLANCO} />
        <Pelo x={540} y={1260} w={600} verde={aparece(t, T.algas)} />
        <Texto x={540} y={1400} size={32} color="#8ACA6A" op={aparece(t, T.algas)}>
          algas dentro del pelo hueco
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.algas} x={540} y={1260} tam={60} color="#8ACA6A" />
    </>
  );
};

// G. Tiene una capa de grasa de hasta diez centímetros que lo abriga en el agua helada
export const Grasa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.grasa, T.piel2], [1, 1.05])}>
      <rect x={-60} y={1150} width={1200} height={370} fill="#2A5A8A" opacity={0.7} />
      <rect x={140} y={700} width={800} height={120} fill={BLANCO} opacity={0.6} />
      <rect x={140} y={820} width={800} height={40} fill="#1A1A1A" />
      <rect x={140} y={860} width={800} height={220 * aparece(t, T.grasa)} fill="#F8E0A0" />
      <Cifra x={540} y={1300} texto="10 cm" sub="de grasa" op={aparece(t, T.diez - 0.2)} w={320} />
    </Lienzo>
  );
};

// H. Debajo del pelo, su piel es negra y absorbe mejor el calor del sol
export const Piel: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.piel2, T.oso2], [1, 1.06])}>
        <g opacity={aparece(t, T.sol - 0.2)}>
          <circle cx={820} cy={720} r={70} fill={C.yellow} />
          <Rayos x={820} y={720} t={t} n={10} largo={90} color={C.yellow} id="op" op={0.6} />
        </g>
        <Oso x={540} y={1100} s={1.2} color={aparece(t, T.negra) > 0.5 ? "#1A1A1A" : BLANCO} />
        <Texto x={540} y={1360} size={38} color={C.white} op={aparece(t, T.negra)}>
          ¡su piel es negra!
        </Texto>
        <Flecha x1={760} y1={790} x2={600} y2={980} color={C.yellow} op={aparece(t, T.sol)} />
      </Lienzo>
      <Onda t={t} d={T.negra} x={540} y={1100} r={300} color={C.white} />
    </>
  );
};

// I. Cierre: el oso polar no es blanco (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.oso2, T.fin + 0.5], [1, 1.12])}>
      <Inicio q={0} />
    </Lienzo>
  );
};
