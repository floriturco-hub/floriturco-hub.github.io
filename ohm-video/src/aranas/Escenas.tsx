import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/aranas/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11).
export const T = {
  dormido: 0.76, // dormido
  ocho: 3.40, // 8
  ano: 4.40, // año
  final: 5.90, // final
  arana: 8.26, // araña
  monstruo: 10.20, // monstruo
  caliente: 11.90, // caliente
  latido: 13.52, // latido
  ronca: 14.58, // ronca
  vibraciones: 16.94, // vibraciones
  huyen: 17.80, // huyen
  boca: 19.12, // boca
  evitarian: 23.20, // evitarían
  expertos: 24.30, // expertos
  imposible: 26.18, // imposible
  dato2: 27.64, // dato
  columna: 29.40, // columna
  mitos: 31.66, // mitos
  confirmar: 35.78, // confirmar
  tranquilo: 36.72, // Tranquilo
  fin: 39.02, // FIN
};

const Arana: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t?: number; readonly op?: number }> = ({ x, y, s = 1, t = 0, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    {[-1, 1].map((lado) =>
      [0, 1, 2, 3].map((i) => {
        const a = (-50 + i * 30) * (Math.PI / 180);
        const m = 6 * Math.sin(t * 14 + i + lado);
        return <path key={`${lado}${i}`} d={`M 0 0 Q ${lado * 60} ${-30 + i * 22 + m} ${lado * (80 + 10 * Math.cos(a))} ${10 + i * 22 + m}`} stroke="#2A2030" strokeWidth={6} fill="none" />;
      }),
    )}
    <ellipse cx={0} cy={14} rx={30} ry={38} fill="#3A2A40" />
    <circle cx={0} cy={-24} r={20} fill="#3A2A40" />
    <circle cx={-7} cy={-28} r={4} fill="#FFFFFF" />
    <circle cx={7} cy={-28} r={4} fill="#FFFFFF" />
  </g>
);

// Cabeza dormida de perfil, boca abierta
const Dormido: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number }> = ({ x, y, s = 1, t }) => {
  const resp = Math.sin(t * 2.4);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-320} y={60} width={640} height={120} rx={40} fill="#6A7AA8" />
      <rect x={-300} y={20} width={240} height={80} rx={30} fill="#E9EEF5" />
      <ellipse cx={-120} cy={-20} rx={150} ry={130} fill="#E8B48E" />
      <path d="M -260 -60 Q -200 -170 -60 -140 Q -150 -110 -200 -40 Z" fill="#3A2A20" />
      <path d="M -40 -70 Q -20 -60 0 -70" stroke="#2A2020" strokeWidth={6} fill="none" />
      <ellipse cx={20} cy={20} rx={22} ry={18 + 6 * resp} fill="#5A2020" />
      <path d="M 20 -40 L 40 -10 L 18 -6" stroke="#C8946E" strokeWidth={6} fill="none" />
      {[0, 1, 2].map((i) => (
        <text key={i} x={80 + i * 50} y={-120 - i * 50 - 10 * ((t * 0.8 + i * 0.3) % 1)} fontSize={50 + i * 10} fontWeight={800} fill={C.cyan} opacity={0.7} fontFamily="sans-serif">
          z
        </text>
      ))}
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Dormido x={560} y={1150} s={1.2} t={t} />
    <line x1={620} y1={560} x2={620} y2={780 + 30 * Math.sin(t * 1.5)} stroke="#E9EEF5" strokeWidth={3} />
    <Arana x={620} y={800 + 30 * Math.sin(t * 1.5)} s={0.9} t={t} />
    <Texto x={860} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿te tragas arañas dormido?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.ocho], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.purpleLight} />
    </>
  );
};

// B. Dicen que 8 arañas al año + bucle abierto (de dónde salió el dato)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ocho, T.arana], [1, 1.05])}>
        <Cifra x={540} y={760} texto="8 arañas" sub="al año, según el mito" op={aparece(t, T.ocho - 0.2)} color={C.purpleLight} w={520} />
        {new Array(8).fill(0).map((_, i) => (
          <Arana key={i} x={220 + (i % 4) * 210} y={1060 + Math.floor(i / 4) * 200} s={0.7} t={t + i} op={aparece(t, T.ocho + i * 0.12)} />
        ))}
        <BucleAbierto t={t} d={T.final} hasta={T.arana} texto="de dónde salió el dato: al final" />
      </Lienzo>
    </>
  );
};

// C. Para una araña eres un monstruo: aire caliente, latidos, ronquidos
export const Monstruo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const lat = Math.max(0, Math.sin(t * 7));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.arana, T.vibraciones], [1, 1.05])}>
        <Dormido x={500} y={1050} s={1.4} t={t} />
        <Arana x={900} y={1360} s={0.5} t={t} />
        <g opacity={aparece(t, T.caliente)}>
          {[0, 1, 2].map((i) => {
            const u = (t * 0.7 + i / 3) % 1;
            return <path key={i} d={`M ${560 + u * 200} ${1070 - 20 * i} q 30 -20 60 0 q 30 20 60 0`} stroke={C.orange} strokeWidth={8} fill="none" opacity={1 - u} />;
          })}
        </g>
        <circle cx={330} cy={1260} r={20 + 20 * lat} fill={C.red} opacity={0.6 * aparece(t, T.latido)} />
        <Texto x={540} y={660} size={48} color={C.red} op={aparece(t, T.monstruo)}>
          ¡un monstruo enorme!
        </Texto>
        <Texto x={540} y={1460} size={38} color={C.cyan} op={aparece(t, T.ronca)}>
          aire caliente, latidos, ronquidos
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Las arañas sienten las vibraciones y huyen
export const Huyen: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const corre = interpolate(t, [T.huyen - 0.2, T.huyen + 1.2], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.vibraciones, T.boca], [1, 1.05])}>
        {[0, 1, 2, 3].map((i) => {
          const u = (t * 0.8 + i / 4) % 1;
          return <circle key={i} cx={300} cy={1050} r={60 + u * 420} fill="none" stroke={C.cyan} strokeWidth={6} opacity={(1 - u) * aparece(t, T.vibraciones)} />;
        })}
        <Dormido x={300} y={1050} s={0.7} t={t} />
        <Arana x={640 + 300 * corre} y={1100 - 60 * corre} s={0.9} t={t * 3} />
        <Texto x={540} y={660} size={44} color={C.cyan} op={aparece(t, T.vibraciones)}>
          sienten las vibraciones...
        </Texto>
        <Texto x={540} y={1460} size={48} color={C.yellow} op={aparece(t, T.huyen)}>
          ...y huyen
        </Texto>
      </Lienzo>
    </>
  );
};

// E. Una boca abierta, húmeda y con aire: el lugar que evitarían. Casi imposible
export const Boca: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const resp = Math.sin(t * 2.4);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.boca, T.dato2], [1, 1.05])}>
        <ellipse cx={540} cy={1020} rx={260} ry={150 + 20 * resp} fill="#5A1A20" />
        <ellipse cx={540} cy={1020} rx={260} ry={150 + 20 * resp} fill="none" stroke="#E8788A" strokeWidth={40} />
        <ellipse cx={540} cy={1110} rx={140} ry={50} fill="#E8788A" />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M ${400 + i * 140} ${860 - 40 * ((t + i * 0.3) % 1) * resp} l 0 -80`} stroke="#BFE8FF" strokeWidth={8} opacity={0.7} />
        ))}
        <Arana x={880} y={760} s={0.7} t={t} />
        <Cruz x={880} y={760} s={70} op={aparece(t, T.evitarian)} />
        <Texto x={540} y={660} size={40} color={C.white} op={aparece(t, T.boca)}>
          abierta, húmeda y con aire
        </Texto>
        <Texto x={540} y={1400} size={48} color={C.red} op={aparece(t, T.imposible)}>
          casi imposible
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.imposible} x={540} y={1020} r={320} color={C.red} />
    </>
  );
};

// F. El dato: una columna de 1993 sobre mitos... que tampoco se ha podido confirmar
export const Dato: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.dato2, T.tranquilo], [1, 1.06])}>
        <g opacity={aparece(t, T.dato2)} transform="rotate(-4 540 1020)">
          <rect x={260} y={760} width={560} height={560} rx={10} fill="#EDE6D6" />
          <rect x={300} y={800} width={480} height={50} fill="#3A3448" />
          <text x={540} y={838} textAnchor="middle" fontSize={34} fontWeight={800} fill="#EDE6D6" fontFamily="sans-serif">
            COLUMNA · 1993
          </text>
          {new Array(9).fill(0).map((_, i) => (
            <rect key={i} x={300} y={880 + i * 44} width={i % 3 === 2 ? 300 : 480} height={16} rx={8} fill="#A89E88" />
          ))}
        </g>
        <Texto x={540} y={660} size={40} color={C.white} op={aparece(t, T.mitos)}>
          sobre mitos que nadie comprueba
        </Texto>
        <g opacity={aparece(t, T.confirmar)} transform="rotate(-12 540 1100)">
          <rect x={300} y={1040} width={480} height={120} rx={16} fill="none" stroke={C.red} strokeWidth={10} />
          <text x={540} y={1120} textAnchor="middle" fontSize={50} fontWeight={800} fill={C.red} fontFamily="sans-serif">
            SIN CONFIRMAR
          </text>
        </g>
      </Lienzo>
      <Destello t={t} d={T.confirmar} x={760} y={1040} tam={80} color={C.red} />
      <Particulas t={t} d={T.confirmar} x={540} y={1100} n={20} semilla="ar" velocidad={260} gravedad={300} vida={0.8} duracion={0.2} colores={[C.red, "#EDE6D6"]} />
    </>
  );
};

// G. Cierre: no te tragas arañas dormido (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.tranquilo, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
