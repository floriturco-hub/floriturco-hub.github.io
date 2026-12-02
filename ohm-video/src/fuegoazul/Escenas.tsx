import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/fuegoazul/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Cráter del Kawah Ijen de noche.
export const T = {
  azul: 1.34, // azul
  en: 2.20, // En
  indonesia: 2.38, // Indonesia
  crater: 3.60, // cráter
  kawah: 4.08, // Kawah
  noche: 5.18, // noche
  llamas: 5.82, // llamas
  rios: 6.48, // ríos
  electrico: 7.50, // eléctrico
  y: 8.36, // Y
  final: 8.70, // final
  mineros: 9.62, // mineros
  no: 11.14, // No
  roja: 13.26, // roja
  volcan: 14.20, // volcán
  lo: 15.02, // Lo
  azufre: 15.94, // azufre
  por: 17.02, // Por
  grietas: 17.18, // grietas
  gases: 18.44, // gases
  aire: 21.10, // aire
  encienden: 21.72, // encienden
  llama: 22.94, // llama
  parte: 24.00, // Parte
  condensa: 24.92, // condensa
  liquido: 25.48, // líquido
  baja: 26.96, // baja
  rio: 28.54, // río
  y2: 28.78, // Y
  mineros2: 29.50, // mineros
  cientos: 30.40, // Cientos
  toxicos: 32.54, // tóxicos
  espalda: 33.84, // espalda
  cestas: 34.24, // cestas
  kilos: 35.70, // kilos
  asi: 36.92, // Así
  fin: 38.54, // FIN
};

const AZUL = "#3FA8FF";
const AZUFRE = "#F2D23A";

// Llama azul que parpadea
const Llama: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly semilla?: number; readonly roja?: boolean }> = ({ x, y, s = 1, t, semilla = 0, roja = false }) => {
  const f = 1 + 0.18 * Math.sin(t * 11 + semilla * 2.3) + 0.1 * Math.sin(t * 17 + semilla);
  const ext = roja ? "#FF5A2A" : AZUL;
  const int = roja ? "#FFD27A" : "#BFF0FF";
  return (
    <g transform={`translate(${x} ${y}) scale(${s} ${s * f})`} filter="url(#brillo)">
      <path d={`M 0 0 C -50 -30 -40 -90 ${-6 + 8 * Math.sin(t * 7 + semilla)} -170 C 30 -110 60 -50 0 0 Z`} fill={ext} opacity={0.85} />
      <path d={`M 0 -4 C -24 -24 -20 -60 ${-2 + 4 * Math.sin(t * 9 + semilla)} -110 C 16 -70 30 -30 0 -4 Z`} fill={int} opacity={0.9} />
    </g>
  );
};

// Paredes del cráter
const Crater: React.FC<{ readonly roja?: number }> = ({ roja = 0 }) => (
  <g>
    <path d="M -60 760 L 120 640 L 240 700 L 360 600 L 420 900 L 200 1100 L -60 1200 Z" fill="#2A2238" />
    <path d="M 1140 740 L 980 620 L 860 690 L 720 600 L 660 880 L 900 1100 L 1140 1180 Z" fill="#2A2238" />
    <path d="M -60 1200 L 200 1100 L 540 1150 L 900 1100 L 1140 1180 L 1140 1520 L -60 1520 Z" fill="#332B42" />
    <path d="M 200 1100 L 540 1150 L 900 1100" stroke="#2E2838" strokeWidth={6} fill="none" />
    <rect x={-60} y={1100} width={1200} height={420} fill="#FF5A2A" opacity={roja * 0.12} />
  </g>
);

const LLAMAS = [
  [260, 1180, 0.9],
  [420, 1240, 1.2],
  [620, 1210, 1],
  [800, 1260, 1.3],
  [340, 1350, 1.1],
  [700, 1380, 0.9],
] as const;

const Llamas: React.FC<{ readonly t: number; readonly op?: number; readonly roja?: boolean }> = ({ t, op = 1, roja = false }) => (
  <g opacity={op}>
    {LLAMAS.map(([x, y, s], i) => (
      <Llama key={i} x={x} y={y} s={s} t={t} semilla={i} roja={roja} />
    ))}
  </g>
);

// Río de azufre ardiendo que baja por las rocas
const RIO = "M 760 900 C 700 1000 820 1060 720 1140 C 620 1220 700 1300 560 1360 C 440 1410 420 1460 300 1500";
const Rio: React.FC<{ readonly t: number; readonly p: number }> = ({ t, p }) => (
  <g filter="url(#brillo)">
    <path d={RIO} fill="none" stroke="#1F5FB8" strokeWidth={50} strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 1`} opacity={0.8} />
    <path d={RIO} fill="none" stroke={AZUL} strokeWidth={28} strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 1`} />
    <path d={RIO} fill="none" stroke="#DFF8FF" strokeWidth={6} strokeDasharray="20 30" strokeDashoffset={-t * 120} opacity={interpolate(p, [0.9, 1], [0, 0.9], clamp)} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Crater />
    <Llamas t={t} />
    <Texto x={540} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué este volcán arde azul?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.en], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={AZUL} />
    </>
  );
};

// B. En Indonesia, en el cráter del Kawah Ijen, de noche brillan llamas y ríos de fuego azul
export const Kawah: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.en, T.y], [1, 1.06])}>
        <Crater />
        <Llamas t={t} op={aparece(t, T.llamas - 0.3)} />
        <Rio t={t} p={interpolate(t, [T.rios, T.electrico + 0.6], [0, 1], clamp)} />
        <Tarjeta x={240} y={540} w={600} h={120} op={aparece(t, T.kawah - 0.1)}>
          <Texto x={540} y={618} size={56} color={AZUL}>
            Kawah Ijen
          </Texto>
        </Tarjeta>
        <Texto x={540} y={730} size={36} color={C.white} op={aparece(t, T.indonesia)}>
          Indonesia
        </Texto>
      </Lienzo>
    </>
  );
};

// C. Bucle abierto: los mineros que trabajan ahí
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.y, T.no], [1, 1.05])}>
        <Crater />
        <Llamas t={t} />
        <Rio t={t} p={1} />
        <Persona x={200} y={1120} s={0.7} color="#6A6088" op={aparece(t, T.mineros)} />
        <BucleAbierto t={t} d={T.final} hasta={T.no} texto="los mineros que trabajan ahí: al final" />
      </Lienzo>
    </>
  );
};

// D. No es lava azul: la lava es roja, como en cualquier volcán
export const Lava: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const roja = aparece(t, T.roja - 0.3);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.no, T.lo], [1, 1.05])}>
        {/* volcán genérico */}
        <path d="M 120 1450 L 420 820 L 660 820 L 960 1450 Z" fill="#2A2232" />
        <path d="M 420 820 L 660 820 L 620 870 L 460 870 Z" fill={roja > 0.5 ? "#FF5A2A" : AZUL} filter="url(#brillo)" />
        <path d="M 520 860 C 500 1000 560 1100 480 1250 C 440 1330 470 1400 440 1450" stroke={roja > 0.5 ? "#FF5A2A" : AZUL} strokeWidth={36} fill="none" strokeLinecap="round" filter="url(#brillo)" />
        <Particulas t={t} d={T.roja - 0.2} x={540} y={820} n={40} semilla="lav" angulo={-90} apertura={70} velocidad={480} gravedad={600} vida={1} duracion={2} colores={["#FF5A2A", "#FFD27A"]} />
        <Texto x={540} y={620} size={44} color={AZUL} op={aparece(t, T.no) * (1 - roja)}>
          ¿lava azul?
        </Texto>
        <Cruz x={540} y={600} s={80} op={aparece(t, T.no + 0.5) * (1 - roja)} />
        <Texto x={540} y={620} size={44} color="#FF7A4A" op={roja}>
          la lava es roja
        </Texto>
        <Texto x={540} y={700} size={34} color={C.white} op={aparece(t, T.volcan)}>
          como en cualquier volcán
        </Texto>
      </Lienzo>
    </>
  );
};

// E. Lo que arde es azufre
export const Azufre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.lo, T.por], [1, 1.06])}>
        <g opacity={aparece(t, T.azufre - 0.3)}>
          <rect x={360} y={760} width={360} height={400} rx={30} fill={C.card} stroke={AZUFRE} strokeWidth={6} />
          <Texto x={400} y={830} size={40} color={C.grey} anchor="start">
            16
          </Texto>
          <Texto x={540} y={1050} size={200} color={AZUFRE}>
            S
          </Texto>
          <Texto x={540} y={1120} size={36} color={C.white}>
            azufre
          </Texto>
        </g>
        {[0, 1, 2].map((i) => (
          <Llama key={i} x={300 + i * 240} y={1420} s={0.8} t={t} semilla={i + 3} />
        ))}
        <Texto x={540} y={640} size={44} color={C.white} op={aparece(t, T.lo)}>
          lo que arde es...
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.azufre} x={700} y={780} tam={110} color={AZUFRE} />
    </>
  );
};

// F. Por grietas salen gases calientes con azufre que, al tocar el aire, arden con llama azul
export const Gases: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const fuego = aparece(t, T.encienden);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.por, T.parte], [1, 1.05])}>
        <rect x={-60} y={1150} width={1200} height={370} fill="#1E1A28" />
        {/* grietas */}
        <g opacity={aparece(t, T.grietas)}>
          {[300, 540, 780].map((x) => (
            <path key={x} d={`M ${x - 40} 1150 L ${x - 10} 1220 L ${x - 30} 1300 L ${x} 1400`} stroke="#FF8A3A" strokeWidth={10} fill="none" opacity={0.7} />
          ))}
        </g>
        {/* gases amarillentos */}
        {[300, 540, 780].map((x, j) =>
          new Array(10).fill(0).map((_, i) => {
            const u = ((t * 0.5 + i / 10 + j * 0.13) % 1);
            const vis = aparece(t, T.gases);
            return <circle key={`${j}${i}`} cx={x - 30 + 40 * Math.sin(u * 6 + i)} cy={1150 - u * 420} r={20 + u * 40} fill="#E8D88A" opacity={vis * (1 - u) * 0.35 * (1 - fuego * 0.6)} />;
          }),
        )}
        <g opacity={fuego}>
          {[300, 540, 780].map((x, i) => (
            <Llama key={x} x={x - 30} y={1150} s={1.5} t={t} semilla={i} />
          ))}
        </g>
        <Texto x={540} y={600} size={40} color="#E8D88A" op={aparece(t, T.gases)}>
          gases calientes con azufre
        </Texto>
        <Texto x={540} y={680} size={40} color={AZUL} op={aparece(t, T.aire)}>
          + aire = llama azul
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.encienden} x={540} y={1100} r={360} color={AZUL} />
      <Flash t={t} d={T.encienden} color={AZUL} />
    </>
  );
};

// G. Parte del azufre se condensa en líquido y sigue ardiendo mientras baja por las rocas, como un río
export const RioAzul: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.parte, T.y2], [1, 1.06])}>
        <Crater />
        <Rio t={t} p={interpolate(t, [T.liquido, T.rio + 0.2], [0.05, 1], clamp)} />
        <Llama x={760} y={900} s={1.2} t={t} semilla={7} />
        <Texto x={540} y={600} size={40} color={AZUFRE} op={aparece(t, T.condensa)}>
          azufre líquido ardiendo
        </Texto>
        <Texto x={300} y={1420} size={40} color={AZUL} op={aparece(t, T.rio)} anchor="start">
          ...como un río
        </Texto>
      </Lienzo>
    </>
  );
};

// Minero cargando dos cestas de azufre
const Minero: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly fase?: number }> = ({ x, y, s = 1, t, fase = 0 }) => {
  const paso = Math.sin(t * 4 + fase) * 6;
  return (
    <g transform={`translate(${x} ${y + Math.abs(paso)}) scale(${s})`}>
      <Persona x={0} y={0} s={1} color="#8A80A8" />
      <line x1={-150} y1={-110} x2={150} y2={-110} stroke="#8A6A4A" strokeWidth={10} strokeLinecap="round" />
      {[-150, 150].map((dx) => (
        <g key={dx}>
          <line x1={dx} y1={-110} x2={dx - 40} y2={-30} stroke="#8A6A4A" strokeWidth={4} />
          <line x1={dx} y1={-110} x2={dx + 40} y2={-30} stroke="#8A6A4A" strokeWidth={4} />
          <path d={`M ${dx - 50} -30 L ${dx + 50} -30 L ${dx + 40} 30 L ${dx - 40} 30 Z`} fill="#6A5038" />
          {[0, 1, 2].map((k) => (
            <rect key={k} x={dx - 40 + k * 26} y={-58 - (k % 2) * 10} width={30} height={30} rx={4} fill={AZUFRE} />
          ))}
        </g>
      ))}
    </g>
  );
};

// H. Cientos de hombres bajan al cráter entre gases tóxicos y suben cestas de 70 kg o más
export const Mineros: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.y2, T.asi], [1, 1.05])}>
        <Crater />
        {new Array(12).fill(0).map((_, i) => {
          const u = ((t * 0.04 + random(`gt${i}`)) % 1);
          return <circle key={i} cx={100 + random(`gx${i}`) * 880 + u * 80} cy={1300 - u * 700} r={60 + u * 80} fill="#C8C08A" opacity={(1 - u) * 0.18 * aparece(t, T.toxicos)} />;
        })}
        <g opacity={aparece(t, T.cientos)}>
          {[0, 1, 2, 3].map((i) => (
            <Persona key={i} x={160 + i * 70} y={1040 - i * 40} s={0.35} color="#6A6088" />
          ))}
        </g>
        <g opacity={aparece(t, T.espalda - 0.3)}>
          <Minero x={600} y={1270} s={0.95} t={t} />
        </g>
        <Texto x={540} y={600} size={40} color={C.white} op={aparece(t, T.cientos)}>
          bajan entre gases tóxicos
        </Texto>
        <Cifra x={540} y={790} texto="70+ kg" sub="a la espalda" op={aparece(t, T.kilos - 0.4)} color={AZUFRE} w={460} />
      </Lienzo>
    </>
  );
};

// I. Cierre: así arde azul este volcán (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
