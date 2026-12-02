import { interpolate } from "remotion";
import { Destello, Onda, Particulas, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/hipo/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Pajilla de succión inspiratoria forzada (FISST): JAMA Network Open, 2021 (~92 %).
export const T = {
  hipo: 0.69, // hipo
  rapido: 1.60, // rápido
  gas: 2.98, // gas
  hip: 4.44, // hip
  final: 6.04, // final
  espasmo: 9.60, // espasmo
  diafragma: 10.18, // diafragma
  pulmones: 12.36, // pulmones
  golpe: 15.13, // golpe
  aire: 16.14, // aire
  cuerdas: 18.40, // cuerdas
  cierran: 19.27, // cierran
  sonido: 21.38, // sonido
  estomago: 23.05, // estómago
  nervios: 25.16, // nervios
  bebes: 27.42, // bebés
  truco2: 29.60, // truco
  estudio: 31.60, // estudio
  pajilla: 32.44, // pajilla
  sorber: 33.89, // sorber
  nueve: 36.58, // nueve
  eso: 38.58, // eso
  fin: 39.49, // FIN
};

const Cara: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly salto?: number }> = ({ x, y, s = 1, salto = 0 }) => (
  <g transform={`translate(${x} ${y - 30 * salto}) scale(${s})`}>
    <circle cx={0} cy={0} r={150} fill="#E8B48E" />
    <circle cx={-55} cy={-30} r={18 + 8 * salto} fill="#2A1A10" />
    <circle cx={55} cy={-30} r={18 + 8 * salto} fill="#2A1A10" />
    <ellipse cx={0} cy={60} rx={30} ry={14 + 20 * salto} fill="#7A2A30" />
  </g>
);

const pulso = (t: number, periodo = 1.3) => interpolate(t % periodo, [0, 0.08, 0.3], [0, 1, 0], clamp);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => {
  const p = pulso(t);
  return (
    <>
      <Cara x={540} y={1050} s={1.4} salto={p} />
      <Texto x={540} y={790} size={70} color={C.yellow} op={p}>
        ¡hip!
      </Texto>
      <Texto x={880} y={760} size={150} color={C.yellow} op={q}>
        ?
      </Texto>
    </>
  );
};

// A. Gancho: ¿por qué te da hipo?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.rapido], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.yellow} />
    </>
  );
};

// B. Comes rápido, tomas gas y empiezas: hip, hip, hip + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.rapido, T.espasmo], [1, 1.05])}>
      <g opacity={aparece(t, T.rapido - 0.1)} transform="translate(300 950)">
        <path d="M -120 -20 Q 0 -120 120 -20 Z" fill="#D8963A" />
        <rect x={-125} y={-20} width={250} height={30} fill="#5A9A3A" />
        <rect x={-120} y={10} width={240} height={40} rx={10} fill="#7A3A20" />
        <path d="M -120 50 L 120 50 Q 120 90 0 90 Q -120 90 -120 50 Z" fill="#D8963A" />
      </g>
      <g opacity={aparece(t, T.gas - 0.1)} transform="translate(780 950)">
        <path d="M -70 -120 L 70 -120 L 55 120 L -55 120 Z" fill="#8A3A2A" opacity={0.8} />
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} cx={-30 + i * 20} cy={100 - ((t * 120 + i * 50) % 220)} r={8} fill="#FFFFFF" opacity={0.7} />
        ))}
      </g>
      {[0, 1, 2].map((i) => (
        <Texto key={i} x={300 + i * 240} y={1300} size={60} color={C.yellow} op={aparece(t, T.hip + i * 0.3)}>
          ¡hip!
        </Texto>
      ))}
      <BucleAbierto t={t} d={T.final} hasta={T.espasmo} texto="el truco con más evidencia: al final" />
    </Lienzo>
  );
};

const Pulmones: React.FC<{ readonly baja: number; readonly op?: number }> = ({ baja, op = 1 }) => (
  <g opacity={op}>
    <path d="M 500 700 L 500 800" stroke="#E8A0B8" strokeWidth={24} />
    <path d="M 490 800 Q 330 760 300 900 Q 280 1080 360 1130 Q 450 1150 480 1080 Z" fill="#E8A0B8" />
    <path d="M 590 800 Q 750 760 780 900 Q 800 1080 720 1130 Q 630 1150 600 1080 Z" fill="#E8A0B8" />
    <path d={`M 230 ${1160 + 40 * baja} Q 540 ${1000 + 80 * baja} 850 ${1160 + 40 * baja}`} stroke={C.red} strokeWidth={22} fill="none" strokeLinecap="round" />
  </g>
);

// C. Espasmo del diafragma (bajo los pulmones): se contrae de golpe y tomas aire de repente
export const Diafragma: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = t > T.golpe ? pulso(t - T.golpe, 1.4) : 0;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.espasmo, T.cuerdas], [1, 1.05])}>
        <Pulmones baja={p} op={aparece(t, T.espasmo - 0.1)} />
        <Texto x={540} y={1290} size={40} color={C.red} op={aparece(t, T.diafragma)}>
          diafragma
        </Texto>
        <Texto x={540} y={1360} size={30} color={C.white} op={aparece(t, T.pulmones)}>
          el músculo bajo los pulmones
        </Texto>
        <Flecha x1={540} y1={600} x2={540} y2={760} color={C.cyan} op={p} />
        <Texto x={760} y={650} size={32} color={C.cyan} op={aparece(t, T.aire)}>
          ¡aire de golpe!
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.golpe} x={540} y={1120} r={260} color={C.red} />
    </>
  );
};

// D. Las cuerdas vocales se cierran de golpe: ese cierre hace el sonido
export const Cuerdas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cierre = t > T.cierran ? 1 - pulso(t - T.cierran + 1.2, 1.4) * 0 : 0;
  const abierto = t > T.cierran ? 1 - interpolate((t - T.cierran) % 1.4, [0, 0.08, 0.6, 1.4], [0, 1, 1, 0], clamp) : 1;
  const s = sacudida(t, T.sonido, 12);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cuerdas, T.estomago], [1, 1.05])} dx={s.dx} dy={s.dy}>
        <ellipse cx={540} cy={1000} rx={260} ry={200} fill="#7A2A3A" opacity={aparece(t, T.cuerdas - 0.1)} />
        <path d={`M 400 840 Q ${520 - 100 * abierto} 1000 400 1160 L 360 1160 L 360 840 Z`} fill="#F0C8C8" opacity={aparece(t, T.cuerdas - 0.1)} />
        <path d={`M 680 840 Q ${560 + 100 * abierto} 1000 680 1160 L 720 1160 L 720 840 Z`} fill="#F0C8C8" opacity={aparece(t, T.cuerdas - 0.1)} />
        <Texto x={540} y={1300} size={36} color={C.white} op={aparece(t, T.cuerdas) * (cierre > -1 ? 1 : 0)}>
          cuerdas vocales
        </Texto>
        <Texto x={540} y={760} size={70} color={C.yellow} op={aparece(t, T.sonido)}>
          ¡hip!
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.sonido} x={540} y={1000} tam={80} color={C.yellow} />
    </>
  );
};

// E. Empieza cuando el estómago lleno o el gas irritan los nervios del diafragma
export const Causa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.estomago, T.bebes], [1, 1.05])}>
        <path d="M 200 900 Q 540 800 880 900" stroke={C.red} strokeWidth={22} fill="none" strokeLinecap="round" />
        <ellipse cx={540} cy={1130} rx={240 + 10 * Math.sin(t * 4)} ry={170} fill="#E89AA0" opacity={aparece(t, T.estomago - 0.1)} />
        <Texto x={540} y={1145} size={32} color="#5A2A3A" op={aparece(t, T.estomago)}>
          estómago lleno
        </Texto>
        <path d="M 540 600 Q 520 720 560 860" stroke={C.yellow} strokeWidth={10} fill="none" opacity={aparece(t, T.nervios)} />
        <Texto x={760} y={700} size={32} color={C.yellow} op={aparece(t, T.nervios)}>
          nervios irritados
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.nervios} x={550} y={820} n={18} semilla="hp" velocidad={220} gravedad={0} vida={0.6} duracion={0.8} colores={[C.yellow, C.red]} />
    </>
  );
};

// F. Hasta los bebés tienen hipo antes de nacer
export const Bebes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = pulso(t, 1.1);
  return (
    <Lienzo zoom={interpolate(t, [T.bebes, T.truco2], [1, 1.05])}>
      <ellipse cx={540} cy={1020} rx={300} ry={330} fill="#3A2448" stroke="#E8A0B8" strokeWidth={6} opacity={aparece(t, T.bebes - 0.1)} />
      <g transform={`translate(540 ${1020 - 14 * p})`} opacity={aparece(t, T.bebes - 0.1)}>
        <circle cx={-40} cy={-90} r={90} fill="#F0C8A0" />
        <ellipse cx={30} cy={60} rx={130} ry={100} fill="#F0C8A0" />
        <path d="M -70 -100 q 12 8 24 0" stroke="#2A1A10" strokeWidth={5} fill="none" />
      </g>
      <Texto x={540} y={1420} size={36} color={C.white} op={aparece(t, T.bebes + 0.3)}>
        hipo antes de nacer
      </Texto>
    </Lienzo>
  );
};

// G. 2021: una pajilla que obliga a sorber con fuerza cortó el hipo en casi 9 de cada 10
export const Truco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.truco2, T.eso], [1, 1.06])}>
        <Cifra x={540} y={720} texto="2021" sub="estudio" op={aparece(t, T.estudio - 0.3)} w={360} />
        <g opacity={aparece(t, T.pajilla - 0.2)}>
          <rect x={500} y={880} width={36} height={360} rx={14} fill="#F4F0F8" transform="rotate(20 518 1060)" />
          <circle cx={460} cy={1250} r={30} fill={C.cyan} />
          <path d="M 400 1260 L 640 1260 L 620 1440 L 420 1440 Z" fill="#6AC8FF" opacity={0.5} />
        </g>
        <Flecha x1={520} y1={1200} x2={600} y2={900} color={C.yellow} op={aparece(t, T.sorber)} />
        <Texto x={800} y={1000} size={30} color={C.yellow} op={aparece(t, T.sorber)}>
          sorber fuerte
        </Texto>
        <Persona x={850} y={1300} s={0.6} color="#C8A040" op={aparece(t, T.nueve)} />
        <Texto x={540} y={1480} size={40} color={C.yellow} op={aparece(t, T.nueve)}>
          ¡casi 9 de cada 10!
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.nueve} x={540} y={1460} tam={70} color={C.yellow} />
    </>
  );
};

// H. Cierre: por eso te da hipo (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
