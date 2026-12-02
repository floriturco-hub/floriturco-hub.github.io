import { interpolate, random } from "remotion";
import { Destello, Particulas } from "../components/Efectos";
import { BucleAbierto, Cruz, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/balasto/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Balasto: reparto de cargas, estabilidad lateral y drenaje; vía en placa en alta velocidad.
export const T = {
  piedras: 1.13, // piedras
  rieles: 2.69, // rieles
  sueltas: 5.24, // sueltas
  final: 6.33, // final
  balasto: 9.82, // balasto
  trabajos: 11.31, // trabajos
  primero: 12.18, // Primero
  peso: 13.74, // peso
  superficie: 14.91, // superficie
  hunda: 17.02, // hunda
  segundo: 17.75, // Segundo
  afilados: 19.20, // afilados
  traban: 20.07, // traban
  durmientes: 21.67, // durmientes
  lado: 23.75, // lado
  tercero: 24.40, // Tercero
  agua: 25.93, // agua
  ablandar: 28.02, // ablandar
  sin: 29.96, // sin
  velocidad: 32.07, // velocidad
  saltar: 33.82, // saltar
  concreto: 35.27, // concreto
  eso: 36.26, // eso
  fin: 37.89, // FIN
};

const PIEDRA = "#9A96A8";
const TIERRA = "#6A4A30";

// Corte de la vía: balasto, durmiente y rieles
const Via: React.FC<{ readonly y: number; readonly op?: number; readonly piedras?: number; readonly losa?: number }> = ({ y, op = 1, piedras = 1, losa = 0 }) => (
  <g opacity={op}>
    <rect x={-60} y={y + 120} width={1200} height={400} fill={TIERRA} />
    <path d={`M 80 ${y + 120} L 260 ${y - 40} L 820 ${y - 40} L 1000 ${y + 120} Z`} fill="#5A5668" opacity={piedras * (1 - losa)} />
    {new Array(60).fill(0).map((_, i) => {
      const px = 120 + random(`px${i}`) * 840;
      const py = y - 30 + random(`py${i}`) * 140;
      const dentro = py > y - 40 + Math.max(0, (260 - px) * 0.9, (px - 820) * 0.9);
      if (!dentro) return null;
      const r = 16 + random(`pr${i}`) * 12;
      return <polygon key={i} points={`${px - r},${py} ${px - r * 0.3},${py - r} ${px + r},${py - r * 0.4} ${px + r * 0.6},${py + r * 0.8}`} fill={PIEDRA} stroke="#6A667A" strokeWidth={2} opacity={piedras * (1 - losa)} />;
    })}
    <rect x={200} y={y + 20} width={680} height={100} fill="#B8B8C8" opacity={losa} />
    <rect x={230} y={y - 70} width={620} height={50} rx={8} fill="#7A5A3A" />
    <rect x={320} y={y - 120} width={40} height={50} fill="#C8C8D8" />
    <rect x={720} y={y - 120} width={40} height={50} fill="#C8C8D8" />
  </g>
);

const Tren: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly bala?: boolean }> = ({ x, y, s = 1, bala = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={bala ? "M -400 -150 L 200 -150 Q 400 -140 420 0 L -400 0 Z" : "M -400 -200 L 300 -200 L 300 0 L -400 0 Z"} fill={bala ? "#E8E8F0" : C.red} />
    <rect x={-360} y={-140} width={500} height={50} rx={8} fill="#2A2448" />
    {[-300, -100, 100].map((cx) => (
      <circle key={cx} cx={cx} cy={10} r={30} fill="#3A3A44" />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly q: number }> = ({ q }) => (
  <>
    <Via y={1080} />
    <Texto x={880} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué las vías tienen piedras?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.rieles], [1.12, 1])}>
        <Inicio q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={PIEDRA} />
    </>
  );
};

// B. Debajo de los rieles siempre hay piedras sueltas + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.rieles, T.balasto], [1, 1.05])}>
      <Via y={1120} />
      <g opacity={aparece(t, T.rieles)}>
        <Tren x={interpolate(t, [T.rieles, T.balasto], [300, 900], clamp)} y={990} s={0.7} />
      </g>
      <Texto x={540} y={1420} size={36} color={C.white} op={aparece(t, T.sueltas)}>
        piedras sueltas
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.balasto} texto="las vías que no las llevan: al final" />
    </Lienzo>
  );
};

// C. Se llaman balasto y hacen varios trabajos
export const Nombre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.balasto, T.primero], [1, 1.05])}>
        <Via y={1150} />
        <Tarjeta x={290} y={640} w={500} h={120} op={aparece(t, T.balasto - 0.1)}>
          <Texto x={540} y={718} size={56} color={C.yellow}>
            balasto
          </Texto>
        </Tarjeta>
        <Texto x={540} y={880} size={36} color={C.white} op={aparece(t, T.trabajos)}>
          varios trabajos
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.balasto} x={540} y={700} tam={80} color={C.yellow} />
    </>
  );
};

// D. Primero: reparte el peso del tren sobre una superficie grande, para que no se hunda
export const Peso: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const reparte = aparece(t, T.superficie);
  return (
    <Lienzo zoom={interpolate(t, [T.primero, T.segundo], [1, 1.05])}>
      <Via y={1000} />
      <Texto x={540} y={660} size={40} color={C.yellow} op={aparece(t, T.primero)}>
        1. reparte el peso
      </Texto>
      <Flecha x1={540} y1={720} x2={540} y2={880} color={C.red} grosor={12} op={aparece(t, T.peso)} />
      <path d="M 500 1000 L 200 1220 L 880 1220 L 580 1000 Z" fill={C.red} opacity={0.3 * reparte} />
      {[220, 380, 540, 700, 860].map((x) => (
        <Flecha key={x} x1={x} y1={1180} x2={x} y2={1260} color={C.red} grosor={5} op={reparte} />
      ))}
      <Texto x={540} y={1400} size={34} color={C.white} op={aparece(t, T.hunda)}>
        así el suelo no se hunde
      </Texto>
    </Lienzo>
  );
};

// E. Segundo: sus bordes afilados se traban y sujetan los durmientes; la vía no se mueve de lado
export const Traba: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.segundo, T.tercero], [1, 1.05])}>
        <Texto x={540} y={660} size={40} color={C.yellow} op={aparece(t, T.segundo)}>
          2. sujetan la vía
        </Texto>
        {new Array(14).fill(0).map((_, i) => {
          const x = 220 + (i % 7) * 105;
          const y = 900 + Math.floor(i / 7) * 120;
          return <polygon key={i} points={`${x - 50},${y} ${x - 10},${y - 50} ${x + 50},${y - 20} ${x + 30},${y + 40} ${x - 30},${y + 45}`} fill={PIEDRA} stroke={aparece(t, T.traban) > 0.5 ? C.yellow : "#6A667A"} strokeWidth={4} opacity={aparece(t, T.afilados)} />;
        })}
        <rect x={300} y={1100} width={480} height={70} rx={10} fill="#7A5A3A" opacity={aparece(t, T.durmientes)} />
        <Flecha x1={540} y1={1250} x2={760} y2={1250} color={C.red} op={aparece(t, T.lado)} />
        <Cruz x={800} y={1250} s={36} op={aparece(t, T.lado + 0.4)} />
        <Texto x={540} y={1380} size={32} color={C.white} op={aparece(t, T.lado)}>
          no se mueve de lado
        </Texto>
      </Lienzo>
    </>
  );
};

// F. Tercero: dejan pasar el agua de la lluvia en vez de ablandar la tierra
export const AguaLluvia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.tercero, T.sin], [1, 1.05])}>
      <Via y={1040} />
      <Texto x={540} y={660} size={40} color={C.yellow} op={aparece(t, T.tercero)}>
        3. dejan pasar el agua
      </Texto>
      {new Array(18).fill(0).map((_, i) => {
        const u = (t * 0.9 + random(`ll${i}`)) % 1;
        return <line key={i} x1={160 + random(`lx${i}`) * 760} y1={720 + u * 560} x2={150 + random(`lx${i}`) * 760} y2={750 + u * 560} stroke="#6AC8FF" strokeWidth={5} opacity={aparece(t, T.agua)} />;
      })}
      <Texto x={540} y={1440} size={32} color="#6AC8FF" op={aparece(t, T.ablandar)}>
        se escurre: la tierra no se ablanda
      </Texto>
    </Lienzo>
  );
};

// G. En alta velocidad, las piedras podrían saltar: usan losas de concreto
export const Losa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const x = interpolate(t, [T.velocidad, T.eso], [200, 1100], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.sin, T.eso], [1, 1.06])}>
        <Via y={1100} losa={aparece(t, T.concreto)} />
        <Tren x={x} y={970} s={0.7} bala />
        <Texto x={540} y={700} size={38} color={C.white} op={aparece(t, T.velocidad)}>
          alta velocidad
        </Texto>
        <Texto x={540} y={780} size={34} color={C.red} op={aparece(t, T.saltar) * (1 - aparece(t, T.concreto))}>
          las piedras podrían saltar
        </Texto>
        <Texto x={540} y={1430} size={36} color="#D8D8E8" op={aparece(t, T.concreto)}>
          losas de concreto
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.saltar} x={540} y={1060} n={14} semilla="bl" velocidad={300} gravedad={600} vida={0.8} duracion={0.4} colores={[PIEDRA]} />
    </>
  );
};

// H. Cierre: por eso las vías tienen piedras (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio q={0} />
    </Lienzo>
  );
};
