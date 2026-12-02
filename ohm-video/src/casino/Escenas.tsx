import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cruz, Flecha, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/casino/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Casino genérico, sin marcas.
export const T = {
  casino: 1.22, // casino
  busca: 2.02, // Busca
  vegas: 3.42, // Vegas
  final: 6.02, // final
  alfombra: 7.30, // alfombra
  tradicionales: 8.46, // tradicionales
  ventanas: 10.28, // ventanas
  noche: 13.10, // noche
  tiempo: 14.52, // tiempo
  juegas: 15.10, // juegas
  luz: 16.96, // luz
  pasillos: 19.28, // pasillos
  salida: 22.28, // salida
  alfombra2: 24.22, // alfombra
  recargada: 25.12, // recargada
  chillones: 27.54, // chillones
  arriba: 31.24, // arriba
  eso: 33.90, // eso
  fin: 35.50, // FIN
};

const ORO = "#F2C230";

// Máquina tragamonedas genérica
const Maquina: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly semilla?: number }> = ({ x, y, s = 1, t, semilla = 0 }) => {
  const sim = ["7", "◆", "★"];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-110} y={-260} width={220} height={360} rx={30} fill="#5A2A8A" stroke={ORO} strokeWidth={6} />
      <rect x={-90} y={-200} width={180} height={110} rx={12} fill="#0E0B22" />
      {[0, 1, 2].map((i) => (
        <text key={i} x={-60 + i * 60} y={-128} textAnchor="middle" fontSize={56} fontWeight={800} fill={i === 0 ? C.red : ORO} fontFamily="sans-serif">
          {sim[Math.floor(t * 6 + i * 1.7 + semilla) % 3]}
        </text>
      ))}
      <circle cx={0} cy={-232} r={14} fill={Math.sin(t * 8 + semilla) > 0 ? C.red : ORO} filter="url(#brillo)" />
      <rect x={-70} y={-50} width={140} height={60} rx={10} fill="#3A1A5A" />
      <line x1={120} y1={-150} x2={150} y2={-220} stroke="#C8CED8" strokeWidth={10} strokeLinecap="round" />
      <circle cx={150} cy={-226} r={18} fill={C.red} />
    </g>
  );
};

// Alfombra recargada
const Alfombra: React.FC<{ readonly y: number; readonly op?: number; readonly t?: number }> = ({ y, op = 1, t = 0 }) => (
  <g opacity={op}>
    <rect x={-60} y={y} width={1200} height={1520 - y} fill="#7A1A3A" />
    {new Array(40).fill(0).map((_, i) => {
      const cx = (i % 8) * 150 - 20;
      const cy = y + 40 + Math.floor(i / 8) * 110;
      return (
        <g key={i} transform={`rotate(${(i * 37 + t * 10) % 360} ${cx} ${cy})`}>
          <path d={`M ${cx} ${cy - 40} L ${cx + 40} ${cy} L ${cx} ${cy + 40} L ${cx - 40} ${cy} Z`} fill={["#F2C230", "#3DBE6A", "#5FC8FF", "#FF6A3D"][i % 4]} opacity={0.85} />
          <circle cx={cx} cy={cy} r={14} fill="#2A0A1A" />
        </g>
      );
    })}
  </g>
);

const Sala: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    <rect x={-60} y={560} width={1200} height={560} fill="#2A1A3A" />
    <Alfombra y={1120} t={t * 0} />
    {[160, 400, 680, 920].map((x, i) => (
      <Maquina key={x} x={x} y={1100} s={0.85} t={t} semilla={i} />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Sala t={t} />
    <circle cx={540} cy={700} r={90} fill="none" stroke="#5A5478" strokeWidth={8} strokeDasharray="16 14" />
    <Texto x={540} y={750} size={130} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿dónde están los relojes del casino?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.busca], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={ORO} />
    </>
  );
};

// B. Busca uno en Las Vegas y casi nunca lo encontrarás + bucle abierto (el truco de la alfombra)
export const Busca: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const lx = 300 + 480 * (0.5 + 0.5 * Math.sin((t - T.busca) * 1.6));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.busca, T.tradicionales], [1, 1.05])}>
        <Sala t={t} />
        <g transform={`translate(${lx} 720)`} opacity={aparece(t, T.busca)}>
          <circle r={90} fill="#BFE8FF" opacity={0.2} stroke="#E9EEF5" strokeWidth={12} />
          <line x1={64} y1={64} x2={140} y2={140} stroke="#E9EEF5" strokeWidth={20} strokeLinecap="round" />
        </g>
        <Texto x={540} y={620} size={44} color={ORO} op={aparece(t, T.vegas)}>
          Las Vegas
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.tradicionales} texto="el truco de la alfombra: al final" />
      </Lienzo>
    </>
  );
};

// C. Sin relojes ni ventanas pierdes la noción del tiempo y juegas más
export const SinReloj: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ciclo = (t - T.noche) * 1.4;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.tradicionales, T.luz], [1, 1.05])}>
        <g opacity={aparece(t, T.tradicionales)}>
          <Reloj x={330} y={800} r={110} frac={(t * 0.3) % 1} color={C.white} />
          <Cruz x={330} y={800} s={120} op={aparece(t, T.tradicionales + 0.5)} />
        </g>
        <g opacity={aparece(t, T.ventanas)}>
          <rect x={650} y={680} width={220} height={240} rx={10} fill="#5FC8FF" stroke="#E9EEF5" strokeWidth={10} />
          <line x1={760} y1={680} x2={760} y2={920} stroke="#E9EEF5" strokeWidth={8} />
          <Cruz x={760} y={800} s={120} op={aparece(t, T.ventanas + 0.4)} />
        </g>
        <g transform="translate(540 1150)" opacity={aparece(t, T.noche)}>
          <circle cx={Math.cos(ciclo) * 120} cy={Math.sin(ciclo) * 40} r={44} fill="#FFC23A" filter="url(#brillo)" />
          <circle cx={-Math.cos(ciclo) * 120} cy={-Math.sin(ciclo) * 40} r={40} fill="#F2F0E0" />
          <Texto x={0} y={20} size={60} color={C.yellow}>
            ?
          </Texto>
        </g>
        <Texto x={540} y={1340} size={40} color={C.white} op={aparece(t, T.tiempo)}>
          pierdes la noción del tiempo
        </Texto>
        <Texto x={540} y={1420} size={44} color={ORO} op={aparece(t, T.juegas)}>
          ...y juegas más
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Luz artificial que no cambia y pasillos que serpentean: la salida no es fácil
export const Laberinto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const camino = "M 140 1380 L 140 1180 L 460 1180 L 460 1320 L 760 1320 L 760 1040 L 300 1040 L 300 860 L 940 860";
  const p = interpolate(t, [T.pasillos, T.salida + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.luz, T.alfombra2], [1, 1.05])}>
        {[200, 420, 640, 860].map((x, i) => (
          <g key={x} opacity={aparece(t, T.luz)}>
            <circle cx={x} cy={620} r={26} fill="#FFF2C8" filter="url(#brillo)" />
            <path d={`M ${x - 26} 640 L ${x - 90} 760 L ${x + 90} 760 L ${x + 26} 640 Z`} fill="#FFF2C8" opacity={0.12} />
          </g>
        ))}
        <g opacity={aparece(t, T.pasillos - 0.2)}>
          <rect x={80} y={800} width={920} height={640} rx={20} fill="#2A1A3A" />
          {new Array(16).fill(0).map((_, i) => (
            <rect key={i} x={200 + (i % 4) * 200} y={920 + Math.floor(i / 4) * 130} width={90} height={60} rx={8} fill="#5A2A8A" />
          ))}
          <path d={camino} fill="none" stroke={C.cyan} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${p} 1`} filter="url(#brillo)" />
          <rect x={900} y={820} width={80} height={80} rx={10} fill="#3DBE6A" />
          <Texto x={940} y={790} size={30} color="#3DBE6A">
            salida
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// E. La alfombra es recargada a propósito: no invita a mirar al suelo, sino a las máquinas
export const AlfombraTruco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.alfombra2, T.eso], [1, 1.05])}>
        <Alfombra y={1000} t={t} op={aparece(t, T.alfombra2)} />
        <Texto x={540} y={940} size={44} color="#FF6A3D" op={aparece(t, T.chillones)}>
          dibujos y colores chillones
        </Texto>
        <g opacity={aparece(t, T.arriba - 0.3)}>
          <Flecha x1={540} y1={880} x2={540} y2={700} color={C.cyan} grosor={10} />
          <Maquina x={260} y={800} s={0.6} t={t} />
          <Maquina x={820} y={800} s={0.6} t={t} semilla={2} />
          <Texto x={540} y={620} size={40} color={C.cyan}>
            ¡mira hacia arriba!
          </Texto>
        </g>
        <Particulas t={t} d={T.arriba} x={540} y={720} n={30} semilla="arr" angulo={-90} apertura={60} velocidad={300} gravedad={200} vida={1} duracion={0.3} colores={[ORO, "#FFFFFF"]} />
      </Lienzo>
      <Destello t={t} d={T.recargada} x={880} y={1100} tam={90} color={ORO} />
      <Onda t={t} d={T.arriba} x={540} y={760} r={220} color={C.cyan} />
    </>
  );
};

// F. Cierre: por eso no hay relojes en el casino (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};

