import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cruz, Persona, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/wombat/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11).
export const T = {
  cuadrada: 0.84, // cuadrada
  wombat: 2.06, // wombat
  marsupial: 2.82, // marsupial
  australia: 3.40, // Australia
  unico: 4.34, // único
  cubo: 6.90, // cubo
  y: 7.54, // Y
  final: 7.78, // final
  durante: 9.84, // Durante
  ano: 10.16, // ano
  pero: 12.58, // pero
  unos: 13.34, // Unos
  intestinos: 14.66, // intestinos
  respuesta: 16.10, // respuesta
  pared: 17.16, // pared
  contorno: 19.36, // contorno
  rigidas: 20.86, // rígidas
  elasticas: 22.04, // elásticas
  ritmo: 23.76, // ritmo
  y2: 24.42, // Y
  caras: 25.80, // caras
  esquinas: 26.70, // esquinas
  seca: 27.74, // seca
  cada: 28.00, // Cada
  cubos: 29.94, // cubos
  noche: 30.52, // noche
  y3: 31.22, // Y
  rocas: 32.76, // rocas
  troncos: 33.28, // troncos
  territorio: 34.34, // territorio
  ruedan: 36.02, // ruedan
  fin: 36.44, // FIN
};

const PELO = "#8A6A4A";
const CACA = "#6A4A2A";

const Wombat: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={90} rx={200} ry={20} fill="#000" opacity={0.25} />
    {[-130, -60, 60, 130].map((dx, i) => (
      <rect key={dx} x={dx - 22} y={30 + Math.sin(t * 6 + i) * 3} width={44} height={60} rx={18} fill="#6A5038" />
    ))}
    <ellipse cx={0} cy={0} rx={190} ry={110} fill={PELO} />
    <ellipse cx={-30} cy={-30} rx={120} ry={50} fill="#9A7A5A" opacity={0.5} />
    {/* cabeza */}
    <g transform="translate(170 -30)">
      <ellipse cx={0} cy={0} rx={90} ry={78} fill={PELO} />
      <circle cx={-40} cy={-70} r={26} fill={PELO} />
      <circle cx={-40} cy={-70} r={12} fill="#C89A7A" />
      <circle cx={20} cy={-72} r={26} fill={PELO} />
      <circle cx={20} cy={-72} r={12} fill="#C89A7A" />
      <ellipse cx={70} cy={10} rx={30} ry={24} fill="#2A2020" />
      <circle cx={20} cy={-16} r={10} fill="#1A1A1A" />
      <circle cx={17} cy={-19} r={3} fill="#FFFFFF" />
    </g>
  </g>
);

// Cubito de caca en perspectiva
const Cubo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M -40 -20 L 0 -40 L 40 -20 L 0 0 Z" fill="#8A6A44" />
    <path d="M -40 -20 L 0 0 L 0 46 L -40 26 Z" fill={CACA} />
    <path d="M 40 -20 L 0 0 L 0 46 L 40 26 Z" fill="#4A3220" />
  </g>
);

// Contorno entre círculo (n = 2) y cuadrado redondeado (n alto)
const superelipse = (cx: number, cy: number, a: number, n: number) => {
  const pts = [];
  for (let i = 0; i < 64; i++) {
    const th = (i / 64) * Math.PI * 2;
    const c = Math.cos(th);
    const s = Math.sin(th);
    pts.push(`${cx + a * Math.sign(c) * Math.abs(c) ** (2 / n)},${cy + a * Math.sign(s) * Math.abs(s) ** (2 / n)}`);
  }
  return `M ${pts.join(" L ")} Z`;
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Wombat x={420} y={1040} s={1.3} t={t} />
    {[0, 1, 2].map((i) => (
      <Cubo key={i} x={160 + i * 90} y={1220} s={1.1} />
    ))}
    <Texto x={540} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué hace caca cuadrada?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.wombat], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. El wombat, marsupial de Australia: el único animal conocido con cacas en forma de cubo
export const Presenta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.wombat, T.y], [1, 1.05])}>
        <Wombat x={480} y={1000} s={1.2} t={t} />
        <Tarjeta x={240} y={540} w={600} h={120} op={aparece(t, T.wombat - 0.1)}>
          <Texto x={540} y={618} size={60} color={C.yellow}>
            wombat
          </Texto>
        </Tarjeta>
        <Texto x={540} y={730} size={36} color={C.white} op={aparece(t, T.marsupial)}>
          marsupial de Australia
        </Texto>
        <Cubo x={540} y={1300} s={2.4} op={aparece(t, T.cubo - 0.4)} />
        <Texto x={540} y={1470} size={38} color={C.cyan} op={aparece(t, T.unico)}>
          único animal con caca en cubos
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.cubo - 0.4} x={620} y={1200} tam={90} color={C.yellow} />
    </>
  );
};

// C. Bucle abierto: para qué las apila
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.y, T.durante], [1, 1.05])}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <Cubo key={i} x={460 + (i % 3) * 80 + (i > 2 ? 40 : 0)} y={1150 - (i > 2 ? 90 : 0)} s={1.6} op={aparece(t, T.y + i * 0.12)} />
        ))}
        <Texto x={540} y={900} size={120} color={C.yellow} op={aparece(t, T.final)}>
          ?
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.durante} texto="para qué las apila: al final" />
      </Lienzo>
    </>
  );
};

// D. Se pensó que salían cuadradas por el ano, pero no
export const Mito: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.durante, T.unos], [1, 1.05])}>
        <Texto x={540} y={600} size={40} color={C.white} op={aparece(t, T.durante)}>
          durante años se pensó...
        </Texto>
        <g opacity={aparece(t, T.durante + 0.6)}>
          <rect x={390} y={820} width={300} height={300} rx={30} fill="none" stroke={C.orange} strokeWidth={30} />
          <Texto x={540} y={1220} size={40} color={C.orange}>
            ¿ano cuadrado?
          </Texto>
        </g>
        <Cruz x={540} y={970} s={170} op={aparece(t, T.pero)} />
        <Texto x={540} y={1360} size={60} color={C.red} op={aparece(t, T.pero + 0.2)}>
          NO
        </Texto>
      </Lienzo>
    </>
  );
};

// E. Unos científicos estudiaron sus intestinos
export const Estudio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.unos, T.pared], [1, 1.05])}>
        <Persona x={250} y={1250} s={1.1} color={C.purpleLight} op={aparece(t, T.unos)} />
        {/* intestino */}
        <g opacity={aparece(t, T.intestinos)}>
          <path d="M 420 760 C 900 760 900 920 560 940 C 300 960 320 1120 620 1120 C 920 1120 920 1280 600 1300" fill="none" stroke="#E88A8A" strokeWidth={70} strokeLinecap="round" />
          <path d="M 420 760 C 900 760 900 920 560 940 C 300 960 320 1120 620 1120 C 920 1120 920 1280 600 1300" fill="none" stroke="#F6B0B0" strokeWidth={30} strokeLinecap="round" strokeDasharray="40 30" strokeDashoffset={-t * 40} />
        </g>
        {/* lupa */}
        <g transform={`translate(${700 + 40 * Math.sin(t * 1.5)} 960)`} opacity={aparece(t, T.intestinos + 0.4)}>
          <circle r={110} fill="#BFE8FF" opacity={0.25} stroke="#E9EEF5" strokeWidth={14} />
          <line x1={78} y1={78} x2={170} y2={170} stroke="#E9EEF5" strokeWidth={22} strokeLinecap="round" />
        </g>
        <Texto x={540} y={600} size={40} color={C.white} op={aparece(t, T.unos)}>
          científicos estudiaron sus intestinos
        </Texto>
      </Lienzo>
    </>
  );
};

// Corte del intestino: ocho zonas alternas, rígidas y elásticas; n = forma de la caca dentro
const Corte: React.FC<{ readonly t: number; readonly marca: number; readonly n: number; readonly seca: number; readonly late: number }> = ({ t, marca, n, seca, late }) => (
  <g>
    {new Array(8).fill(0).map((_, i) => {
      const a0 = (i / 8) * Math.PI * 2 + Math.PI / 8;
      const a1 = a0 + Math.PI / 4;
      const rigida = i % 2 === 0;
      const pul = rigida ? 0 : late * 14 * Math.sin(t * 5 + i);
      const r0 = 300 + pul;
      const r1 = 370 + pul;
      const p = (a: number, r: number) => `${540 + Math.cos(a) * r},${1000 + Math.sin(a) * r}`;
      return (
        <path
          key={i}
          d={`M ${p(a0, r0)} A ${r0} ${r0} 0 0 1 ${p(a1, r0)} L ${p(a1, r1)} A ${r1} ${r1} 0 0 0 ${p(a0, r1)} Z`}
          fill={rigida ? (marca > 0 ? "#B04A5A" : "#E88A8A") : marca > 0 ? "#FFC0C8" : "#E88A8A"}
          stroke="#7A2A3A"
          strokeWidth={3}
        />
      );
    })}
    <path d={superelipse(540, 1000, 220, n)} fill={seca > 0.5 ? "#5A3A1E" : CACA} />
  </g>
);

// F. La pared del intestino no es igual: zonas rígidas y elásticas que se contraen a distinto ritmo
export const Pared: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pared, T.y2], [1, 1.05])}>
        <Corte t={t} marca={aparece(t, T.rigidas)} n={2} seca={0} late={aparece(t, T.ritmo - 0.4)} />
        <Texto x={540} y={560} size={38} color={C.white} op={aparece(t, T.contorno)}>
          la pared no es igual en todo el contorno
        </Texto>
        <Texto x={300} y={1460} size={36} color="#E06A7A" op={aparece(t, T.rigidas)}>
          rígidas
        </Texto>
        <Texto x={780} y={1460} size={36} color="#FFC0C8" op={aparece(t, T.elasticas)}>
          elásticas
        </Texto>
      </Lienzo>
    </>
  );
};

// G. Van moldeando la caca con caras planas y esquinas mientras se seca
export const Moldea: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const n = interpolate(t, [T.y2, T.esquinas + 0.6], [2, 7], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.y2, T.cada], [1, 1.05])}>
        <Corte t={t} marca={1} n={n} seca={aparece(t, T.seca)} late={1} />
        <Texto x={540} y={560} size={40} color={C.yellow} op={aparece(t, T.caras)}>
          caras planas y esquinas
        </Texto>
        <Texto x={540} y={1460} size={36} color={C.cyan} op={aparece(t, T.seca)}>
          ...mientras se seca
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.esquinas} x={540} y={1000} r={260} color={C.yellow} />
    </>
  );
};

// H. Cada wombat hace cerca de 100 cubos por noche
export const Cien: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = Math.round(interpolate(t, [T.cada + 0.3, T.noche + 0.3], [0, 100], clamp));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cada, T.y3], [1, 1.05])}>
        <circle cx={860} cy={640} r={60} fill="#F2F0E0" filter="url(#brillo)" />
        <circle cx={885} cy={625} r={52} fill="#0E0B22" />
        {new Array(Math.min(40, Math.ceil(k * 0.4))).fill(0).map((_, i) => (
          <Cubo key={i} x={140 + (i % 10) * 88} y={1400 - Math.floor(i / 10) * 70} s={0.9} />
        ))}
        <Texto x={540} y={980} size={140} color={C.yellow}>
          {`${k}`}
        </Texto>
        <Texto x={540} y={1070} size={40} color={C.white} op={aparece(t, T.cubos)}>
          cubos por noche
        </Texto>
      </Lienzo>
    </>
  );
};

// I. Los deja sobre rocas y troncos para marcar territorio: los cubos no ruedan
export const Apila: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const bola = interpolate(t, [T.ruedan - 0.4, T.ruedan + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.y3, T.fin + 0.5], [1, 1.08])}>
        {/* roca */}
        <g opacity={aparece(t, T.y3)}>
          <path d="M 120 1400 Q 140 1160 330 1130 Q 520 1120 560 1400 Z" fill="#7A7480" />
          <Cubo x={300} y={1100} s={1.3} op={aparece(t, T.rocas)} />
          <Cubo x={400} y={1110} s={1.3} op={aparece(t, T.rocas + 0.2)} />
        </g>
        <Texto x={540} y={600} size={48} color={C.yellow} op={aparece(t, T.y3) * (1 - aparece(t, T.territorio - 0.3))}>
          ¿para qué?
        </Texto>
        {/* tronco */}
        <g opacity={aparece(t, T.troncos)}>
          <rect x={600} y={1270} width={380} height={120} rx={60} fill="#7A5030" />
          <ellipse cx={960} cy={1330} rx={30} ry={60} fill="#C89A6A" />
          <Cubo x={760} y={1240} s={1.3} />
        </g>
        <Texto x={540} y={600} size={40} color={C.white} op={aparece(t, T.territorio)}>
          marcan su territorio
        </Texto>
        {/* una bola rodaría; el cubo se queda */}
        <g opacity={aparece(t, T.ruedan - 0.6)}>
          <circle cx={480 + 300 * bola} cy={1080 + 260 * bola * bola} r={36} fill={CACA} />
          <Cruz x={640} y={880} s={50} op={bola} />
          <Visto x={300} y={960} s={60} op={aparece(t, T.ruedan)} />
          <Texto x={540} y={790} size={44} color={C.yellow}>
            los cubos no ruedan
          </Texto>
        </g>
        <Particulas t={t} d={T.rocas} x={350} y={1080} n={20} semilla="ap" velocidad={200} gravedad={300} vida={0.7} duracion={0.2} tam={4} colores={["#C89A6A"]} brillo={false} />
      </Lienzo>
    </>
  );
};
