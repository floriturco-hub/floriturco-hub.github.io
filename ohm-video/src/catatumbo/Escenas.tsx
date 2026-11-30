import { interpolate, random } from "remotion";
import { Destello, Onda, parpadeoRayo, Particulas, Rayo, Rayos, sacudida } from "../components/Efectos";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/catatumbo/narracion.wav (voz x1,15), sacados con Whisper.
// Calidad alta (estilo.md §11). La franja y 230-330 queda libre para los subtítulos.
export const T = {
  caen: 0.3, // caen
  noches: 1.44, // noches
  lago: 2.48, // Lago
  maracaibo: 2.78, // Maracaibo
  venezuela: 3.62, // Venezuela
  final: 4.5, // final
  record: 5.38, // récord
  relampago: 6.76, // relámpago
  catatumbo: 7.44, // Catatumbo
  unas: 8.24, // unas
  noches2: 8.92, // noches
  hasta: 10.22, // hasta
  horas: 10.82, // horas
  hasta2: 11.8, // hasta
  rayos: 12.62, // rayos
  hora: 13.64, // hora
  porque: 14.22, // Por
  dia: 15.32, // día
  sol: 15.9, // sol
  calienta: 16.06, // calienta
  humedad: 17.82, // humedad
  noche: 18.56, // noche
  frio: 19.54, // frío
  montanas: 20.24, // montañas
  empuja: 21.52, // empuja
  arriba: 22.1, // arriba
  caliente: 23.02, // caliente
  nubes: 24.16, // nubes
  hielo: 25.34, // hielo
  choca: 25.52, // choca
  cargas: 26.4, // cargas
  salta: 27.9, // salta
  rayo: 28.32, // rayo
  ve: 28.98, // ve
  kilometros: 29.98, // kilómetros
  marineros: 30.92, // marineros
  faro: 32.18, // Faro
  recordFin: 33.66, // récord
  lugar: 34.54, // lugar
  planeta: 34.9, // planeta
  caenFin: 36.22, // caen
  unos: 36.76, // unos
  kilometro: 38.2, // kilómetro
  fin: 39.76, // FIN
};

const TAU = Math.PI * 2;
const CICLO = T.fin + 0.5;
const AZUL_RAYO = "#9FE3FF";
const NARANJA = "#FF9A3D";
const HORIZONTE = 1380;

// Intensidad de los fogonazos (para iluminar nubes, cielo y agua)
const fogonazo = (t: number, golpes: readonly number[]) => Math.max(0, ...golpes.map((d) => parpadeoRayo(t, d)));

const NUBES = new Array(16).fill(0).map((_, i) => ({
  x: -80 + i * 80 + random(`nx${i}`) * 40,
  y: 560 + random(`ny${i}`) * 260,
  r: 120 + random(`nr${i}`) * 110,
}));

// Techo de nubes de tormenta, iluminado por dentro en cada rayo
const TechoNubes: React.FC<{ readonly t: number; readonly luz: number }> = ({ t, luz }) => (
  <g>
    {NUBES.map((n, i) => (
      <circle key={i} cx={n.x + 14 * Math.sin((TAU * t) / CICLO + i)} cy={n.y} r={n.r} fill={i % 2 ? "#1C1838" : "#231E44"} />
    ))}
    <g filter="url(#neblina)" opacity={luz}>
      {NUBES.map((n, i) => (
        <circle key={i} cx={n.x + 14 * Math.sin((TAU * t) / CICLO + i)} cy={n.y + n.r * 0.35} r={n.r * 0.8} fill="#BFD4FF" opacity={0.55} />
      ))}
    </g>
  </g>
);

// Palafitos (casas sobre el agua: de ahí viene el nombre de Venezuela)
const Palafitos: React.FC = () => (
  <g fill="#0B0918">
    {[620, 720, 830, 930].map((x, i) => (
      <g key={x}>
        <rect x={x} y={HORIZONTE - 70 - (i % 2) * 10} width={70} height={40} />
        <path d={`M ${x - 8} ${HORIZONTE - 70 - (i % 2) * 10} L ${x + 35} ${HORIZONTE - 100 - (i % 2) * 10} L ${x + 78} ${HORIZONTE - 70 - (i % 2) * 10} Z`} />
        {[6, 30, 56].map((p) => (
          <rect key={p} x={x + p} y={HORIZONTE - 32 - (i % 2) * 10} width={5} height={36 + (i % 2) * 10} />
        ))}
        <rect x={x + 26} y={HORIZONTE - 58 - (i % 2) * 10} width={12} height={12} fill={C.yellow} opacity={0.7} />
      </g>
    ))}
    <rect x={600} y={HORIZONTE - 4} width={420} height={6} />
  </g>
);

// Lago de Maracaibo de noche con tormenta: rayos, cielo y agua que se iluminan
const Lago: React.FC<{ readonly t: number; readonly golpes: readonly number[]; readonly q?: number }> = ({ t, golpes, q = 0 }) => {
  const luz = fogonazo(t, golpes);
  const xs = [300, 760, 520, 180, 880];
  return (
    <>
      <rect x={-100} y={300} width={1280} height={HORIZONTE - 300} fill="#CFE0FF" opacity={0.18 * luz} />
      <TechoNubes t={t} luz={luz} />
      {golpes.map((d, i) => (
        <Rayo key={i} t={t} d={d} x1={xs[i % xs.length]} y1={820} x2={xs[i % xs.length] + 60 * Math.sin(i * 2)} y2={HORIZONTE} semilla={`lg${i}`} />
      ))}
      <path d={`M -40 ${HORIZONTE} L 120 ${HORIZONTE - 60} L 260 ${HORIZONTE - 30} L 420 ${HORIZONTE - 75} L 560 ${HORIZONTE} Z`} fill="#0E0B20" />
      <Palafitos />
      {/* agua con reflejo */}
      <rect x={-100} y={HORIZONTE} width={1280} height={700} fill="#060914" />
      <g transform={`translate(0 ${HORIZONTE * 2}) scale(1 -1)`} opacity={0.35} filter="url(#suave)">
        {golpes.map((d, i) => (
          <Rayo key={i} t={t} d={d} x1={xs[i % xs.length]} y1={820} x2={xs[i % xs.length] + 60 * Math.sin(i * 2)} y2={HORIZONTE} semilla={`lg${i}`} />
        ))}
      </g>
      <rect x={-100} y={HORIZONTE} width={1280} height={500} fill={AZUL_RAYO} opacity={0.1 * luz} />
      {new Array(14).fill(0).map((_, i) => (
        <line key={i} x1={40 + random(`ox${i}`) * 900} y1={HORIZONTE + 30 + i * 32} x2={140 + random(`ox${i}`) * 900} y2={HORIZONTE + 30 + i * 32}
          stroke="#8FA8D8" strokeWidth={3} opacity={(0.12 + 0.3 * luz) * (0.5 + 0.5 * Math.sin((TAU * t * 2) / CICLO * 6 + i))} />
      ))}
      <Texto x={880} y={640} size={150} color={C.yellow} op={q}>
        ?
      </Texto>
    </>
  );
};

const GOLPES_INICIO = [0.6, 1.5, 2.05];

// A. Gancho: ¿dónde caen rayos todas las noches?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  const s = sacudida(t, 0.6, 12);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.noches], [1.12, 1])} dx={s.dx} dy={s.dy}>
        <Lago t={t} golpes={GOLPES_INICIO} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#DDE8FF" />
    </>
  );
};

// B. Mapa: lago de Maracaibo (Venezuela) y el río Catatumbo que llega de Colombia
export const Mapa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const pin = aparece(t, T.maracaibo);
  const chispa = [T.maracaibo + 0.2, T.maracaibo + 1.1, T.venezuela + 0.5, T.final + 0.3, T.record + 0.4];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.lago, T.relampago], [1, 1.1])} cy={1000}>
        <rect x={-100} y={540} width={1280} height={1000} fill="#18143A" />
        {/* golfo de Venezuela, estrecho y lago */}
        <path d="M -100 540 L 1180 540 L 1180 640 Q 900 700 700 690 Q 620 690 600 760 Q 590 820 650 850 Q 800 900 790 1050 Q 780 1230 600 1300 Q 450 1340 370 1240 Q 300 1140 330 1000 Q 360 880 520 850 Q 560 830 550 770 Q 530 700 420 680 Q 200 650 -100 640 Z"
          fill="#1B4C8C" />
        <path d="M 330 1000 Q 360 880 520 850 Q 800 900 790 1050 Q 780 1230 600 1300 Q 450 1340 370 1240 Q 300 1140 330 1000 Z" fill="#2A6BC0" opacity={0.6} />
        {/* río Catatumbo desde Colombia */}
        <path d="M -60 1420 Q 160 1380 250 1330 Q 330 1290 390 1250" fill="none" stroke="#3F8FE8" strokeWidth={10}
          pathLength={1} strokeDasharray={`${interpolate(t, [T.lago, T.venezuela], [0, 1], clamp)} 1`} />
        {/* montañas: Perijá y Andes */}
        {[[60, 900], [130, 960], [200, 900], [880, 1300], [960, 1240], [1040, 1320]].map(([x, y], i) => (
          <path key={i} d={`M ${x - 70} ${y + 90} L ${x} ${y} L ${x + 70} ${y + 90} Z`} fill="#2A2350" />
        ))}
        <Texto x={760} y={1440} size={40} color={C.white} op={aparece(t, T.venezuela)}>
          Venezuela
        </Texto>
        <Texto x={150} y={1220} size={34} color={C.grey} op={aparece(t, T.venezuela)}>
          Colombia
        </Texto>
        <Texto x={560} y={1080} size={34} color="#CFE0FF" op={aparece(t, T.lago)}>
          lago de Maracaibo
        </Texto>
        <g opacity={pin} filter="url(#brillo)">
          <circle cx={395} cy={1250} r={16 + 5 * Math.sin(t * 8)} fill={C.yellow} />
        </g>
        {chispa.map((d, i) => (
          <Rayo key={i} t={t} d={d} x1={395 + 40 * Math.sin(i * 2)} y1={1110} x2={395 + 20 * Math.cos(i)} y2={1240} semilla={`mp${i}`} grosor={4} ramas={2} />
        ))}
        <g opacity={aparece(t, T.final)}>
          <Texto x={540} y={470} color={C.white} size={34}>
            el récord que tiene: al final
          </Texto>
          <rect x={290} y={495} width={500} height={16} rx={8} fill="#2A2440" />
          <rect x={290} y={495} width={500 * interpolate(t, [T.final, T.relampago], [0, 1], clamp)} height={16} rx={8} fill={C.yellow} />
        </g>
      </Lienzo>
    </>
  );
};

const Dato: React.FC<{ readonly t: number; readonly d: number; readonly y: number; readonly valor: number; readonly unidad: string; readonly hasta: number }> = ({
  t, d, y, valor, unidad, hasta,
}) => {
  const n = Math.round(interpolate(t, [d, hasta], [0, valor], clamp));
  return (
    <g>
      <Tarjeta x={190} y={y} w={700} h={210} op={aparece(t, d)}>
        <Texto x={540} y={y + 125} size={96} color={C.yellow}>
          {`${n}`}
        </Texto>
        <Texto x={540} y={y + 182} size={34} color={C.white}>
          {unidad}
        </Texto>
      </Tarjeta>
      <Destello t={t} d={d + 0.1} x={860} y={y + 20} tam={90} color={AZUL_RAYO} />
    </g>
  );
};

// C. El relámpago del Catatumbo en cifras, con la tormenta detrás cada vez más intensa
export const Datos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const golpes = [7.0, 7.9, 8.6, 9.5, 10.4, 11.0, 11.7, 12.1, 12.5, 12.8, 13.1, 13.4, 13.75];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.relampago, T.porque], [1, 1.06])}>
        <g opacity={0.55}>
          <Lago t={t} golpes={golpes} />
        </g>
        <Texto x={540} y={470} size={44} color={AZUL_RAYO} op={aparece(t, T.relampago)}>
          Relámpago del Catatumbo
        </Texto>
        <Dato t={t} d={T.unas} y={560} valor={150} unidad="noches al año" hasta={T.noches2 + 0.6} />
        <Dato t={t} d={T.hasta} y={820} valor={10} unidad="horas seguidas" hasta={T.horas + 0.3} />
        <Dato t={t} d={T.hasta2} y={1080} valor={280} unidad="rayos por hora" hasta={T.rayos + 0.6} />
      </Lienzo>
      <Flash t={t} d={T.rayos} color="#DDE8FF" />
    </>
  );
};

const VAPOR = new Array(40).fill(0).map((_, i) => ({ x: 60 + random(`vx${i}`) * 960, f: random(`vf${i}`), r: 6 + random(`vr${i}`) * 10 }));

// D. De día el sol calienta el lago y llena el aire de humedad
export const Dia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sol = aparece(t, T.dia);
  const vapor = aparece(t, T.calienta);
  const hum = interpolate(t, [T.calienta, T.humedad + 0.4], [0.15, 0.92], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.porque, T.noche], [1, 1.06])}>
        <rect x={-100} y={300} width={1280} height={HORIZONTE - 300} fill="#2B5FA8" opacity={0.55 * sol} />
        <rect x={-100} y={300} width={1280} height={600} fill="#FFB56B" opacity={0.12 * sol} filter="url(#neblina)" />
        <g opacity={sol}>
          <Rayos id="rdia" x={760} y={620} t={t} n={14} largo={700} color="#FFE29A" op={0.3} />
          <circle cx={760} cy={620} r={150} fill="#FFD27A" opacity={0.35} filter="url(#neblina)" />
          <circle cx={760} cy={620} r={105} fill="#FFE9A8" filter="url(#brillo-fuerte)" />
        </g>
        <path d={`M -40 ${HORIZONTE} L 120 ${HORIZONTE - 60} L 260 ${HORIZONTE - 30} L 420 ${HORIZONTE - 75} L 560 ${HORIZONTE} Z`} fill="#22305A" />
        <rect x={-100} y={HORIZONTE} width={1280} height={700} fill="#1E5BA8" />
        {/* ondas de calor y vapor que sube */}
        <g opacity={vapor} filter="url(#suave)">
          {VAPOR.map((v, i) => {
            const p = (t * 0.25 + v.f) % 1;
            return <circle key={i} cx={v.x + 20 * Math.sin(t * 2 + i)} cy={HORIZONTE + 40 - p * 760} r={v.r * (1 + p)} fill="#E8F4FF" opacity={0.55 * (1 - p)} />;
          })}
        </g>
        {new Array(6).fill(0).map((_, i) => (
          <path key={i} d={`M ${120 + i * 160} ${HORIZONTE + 120} q 20 -30 0 -60 q -20 -30 0 -60`} fill="none" stroke={NARANJA}
            strokeWidth={5} opacity={0.5 * vapor * (0.5 + 0.5 * Math.sin(t * 5 + i))} />
        ))}
        <Tarjeta x={290} y={1500 - 160} w={500} h={140} op={aparece(t, T.humedad - 0.5)}>
          <Texto x={540} y={1395} size={34} color={C.white}>
            humedad
          </Texto>
          <rect x={340} y={1420} width={400} height={22} rx={11} fill="#2A2440" />
          <rect x={340} y={1420} width={400 * hum} height={22} rx={11} fill={C.cyan} />
        </Tarjeta>
      </Lienzo>
    </>
  );
};

const FRIO = new Array(34).fill(0).map((_, i) => ({ lado: i % 2 === 0 ? -1 : 1, f: random(`ff${i}`), o: random(`fo${i}`) }));
const CALOR = new Array(56).fill(0).map((_, i) => ({ x: 360 + random(`cx${i}`) * 360, f: random(`cf${i}`) }));

// E. De noche baja aire frío de las montañas y empuja hacia arriba el aire caliente
export const Noche: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const frio = aparece(t, T.frio);
  const sube = aparece(t, T.empuja);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.noche, T.nubes], [1, 1.08])}>
        <circle cx={820} cy={560} r={60} fill="#F2EEFF" filter="url(#brillo)" opacity={0.9} />
        <circle cx={842} cy={548} r={56} fill="#15112E" />
        {/* montañas a los dos lados */}
        <path d={`M -100 ${HORIZONTE} L -100 760 L 140 820 L 330 ${HORIZONTE} Z`} fill="#211B45" />
        <path d={`M 1180 ${HORIZONTE} L 1180 740 L 940 820 L 750 ${HORIZONTE} Z`} fill="#211B45" />
        <rect x={-100} y={HORIZONTE} width={1280} height={700} fill="#060914" />
        {/* aire frío que resbala por las laderas */}
        <g opacity={frio} filter="url(#brillo)">
          {FRIO.map((p, i) => {
            const u = (t * 0.45 + p.f) % 1;
            const x = p.lado === -1 ? 60 + u * 300 : 1020 - u * 300;
            const y = 840 + u * 480 + 30 * p.o;
            return (
              <g key={i}>
                <line x1={x - p.lado * -24} y1={y - 38} x2={x} y2={y} stroke={C.cyan} strokeWidth={4} opacity={0.4} />
                <circle cx={x} cy={y} r={6} fill={C.cyan} />
              </g>
            );
          })}
        </g>
        {/* aire caliente y húmedo que sube */}
        <g opacity={sube} filter="url(#brillo)">
          {CALOR.map((p, i) => {
            const u = (t * 0.5 + p.f) % 1;
            return <circle key={i} cx={p.x + 30 * Math.sin(t * 3 + i)} cy={HORIZONTE - 20 - u * 720} r={11 * (1 - u * 0.4)} fill={NARANJA} opacity={1 - u * 0.8} />;
          })}
        </g>
        <Texto x={200} y={760} size={36} color={C.cyan} op={aparece(t, T.frio)}>
          aire frío
        </Texto>
        <Texto x={540} y={1300} size={36} color={NARANJA} op={aparece(t, T.caliente)}>
          aire caliente
        </Texto>
      </Lienzo>
    </>
  );
};

const PUFFS = [
  [540, 1160, 170], [400, 1120, 130], [680, 1120, 130], [300, 1170, 100], [780, 1170, 100],
  [540, 980, 150], [450, 900, 120], [630, 900, 120], [540, 780, 120],
  [380, 660, 110], [540, 640, 130], [700, 660, 110], [250, 680, 90], [830, 680, 90],
] as const;
const HIELO = new Array(30).fill(0).map((_, i) => ({ x: random(`hx${i}`), y: random(`hy${i}`), g: i % 3 === 0 }));

// F. En la nube el hielo choca y separa cargas, hasta que salta el rayo
export const Nube: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const crece = interpolate(t, [T.nubes - 0.3, T.hielo], [0.55, 1], clamp);
  const cargas = interpolate(t, [T.cargas, T.salta], [0, 1], clamp);
  const s = sacudida(t, T.rayo, 22);
  const luz = parpadeoRayo(t, T.rayo, 0.8);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.nubes, T.ve], [1, 1.06])} dx={s.dx} dy={s.dy}>
        <rect x={-100} y={HORIZONTE} width={1280} height={700} fill="#060914" />
        <g transform={`translate(540 1100) scale(${crece}) translate(-540 -1250)`}>
          {PUFFS.map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill={i < 5 ? "#2E2858" : "#433C7C"} />
          ))}
          <g filter="url(#neblina)" opacity={0.35 + luz}>
            {PUFFS.map(([x, y, r], i) => (
              <circle key={i} cx={x} cy={y} r={r * 0.6} fill="#BFD4FF" opacity={0.25} />
            ))}
          </g>
          {/* hielo y granizo que chocan dentro */}
          <g opacity={aparece(t, T.hielo)}>
            {HIELO.map((h, i) => {
              const x = 330 + h.x * 420 + 40 * Math.sin(t * (3 + (i % 4)) + i);
              const y = 700 + h.y * 420 + 40 * Math.cos(t * (2.5 + (i % 3)) + i);
              return h.g ? <circle key={i} cx={x} cy={y} r={11} fill="#D8DCEA" /> : (
                <path key={i} d={`M ${x - 8} ${y} L ${x + 8} ${y} M ${x - 4} ${y - 7} L ${x + 4} ${y + 7} M ${x - 4} ${y + 7} L ${x + 4} ${y - 7}`}
                  stroke="#FFFFFF" strokeWidth={3} />
              );
            })}
          </g>
          {[0.15, 0.55, 0.95, 1.35, 1.75].map((k, i) => (
            <Destello key={i} t={t} d={T.choca + k} x={400 + 70 * i} y={820 + 60 * Math.sin(i * 2)} tam={50} color={AZUL_RAYO} />
          ))}
          {/* cargas: positivas arriba, negativas abajo */}
          <g opacity={aparece(t, T.cargas)} filter="url(#brillo)">
            {new Array(7).fill(0).map((_, i) => (
              <Texto key={`p${i}`} x={360 + i * 60} y={interpolate(cargas, [0, 1], [880, 660])} size={46} color={C.red}>
                +
              </Texto>
            ))}
            {new Array(7).fill(0).map((_, i) => (
              <rect key={`n${i}`} x={346 + i * 60} y={interpolate(cargas, [0, 1], [905, 1135])} width={28} height={7} rx={3} fill={C.cyan} />
            ))}
          </g>
        </g>
        <Rayo t={t} d={T.rayo} x1={570} y1={1010} x2={500} y2={HORIZONTE + 10} semilla="nube" dur={0.8} grosor={9} ramas={5} />
        <Onda t={t} d={T.rayo} x={500} y={HORIZONTE} r={420} color={AZUL_RAYO} />
        <Particulas t={t} d={T.rayo} x={500} y={HORIZONTE} n={50} semilla="agua" velocidad={700} gravedad={1400} vida={0.8} tam={5} colores={[AZUL_RAYO, "#FFFFFF"]} />
      </Lienzo>
      <Flash t={t} d={T.rayo} color="#DDE8FF" />
    </>
  );
};

// G. Se ve a cientos de kilómetros: el faro de Maracaibo
export const Faro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const golpes = [29.3, 30.4, 31.2, 32.0, 32.7, 33.3];
  const luz = fogonazo(t, golpes);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ve, T.recordFin], [1, 1.06])}>
        {/* resplandor de la tormenta en el horizonte lejano */}
        <ellipse cx={220} cy={1180} rx={420} ry={260} fill={AZUL_RAYO} opacity={0.12 + 0.45 * luz} filter="url(#neblina)" />
        <Rayos id="rfaro" x={220} y={1180} t={t} n={10} largo={900} color={AZUL_RAYO} op={0.15 + 0.35 * luz} giro={10} />
        {golpes.map((d, i) => (
          <Rayo key={i} t={t} d={d} x1={160 + 50 * i} y1={1020} x2={180 + 40 * i} y2={1200} semilla={`fr${i}`} grosor={3} ramas={2} />
        ))}
        <rect x={-100} y={1200} width={1280} height={800} fill="#050812" />
        <rect x={-100} y={1200} width={1280} height={300} fill={AZUL_RAYO} opacity={0.06 + 0.12 * luz} />
        {/* velero lejos, en el mar */}
        <g transform={`translate(${780 + 10 * Math.sin(t)} ${1230 + 6 * Math.sin(t * 1.7)})`}>
          <path d="M -90 0 L 90 0 L 60 34 L -60 34 Z" fill="#0B0918" stroke="#3A3360" strokeWidth={2} />
          <rect x={-4} y={-170} width={8} height={170} fill="#0B0918" />
          <path d="M 4 -165 L 80 -20 L 4 -20 Z" fill="#1A1636" stroke="#3A3360" strokeWidth={2} />
          <path d="M -4 -150 L -70 -20 L -4 -20 Z" fill="#1A1636" stroke="#3A3360" strokeWidth={2} />
          <circle cx={60} cy={-6} r={5} fill={C.yellow} filter="url(#brillo)" />
        </g>
        <line x1={760} y1={1170} x2={300} y2={1150} stroke={C.yellow} strokeWidth={4} strokeDasharray="16 14" opacity={aparece(t, T.kilometros)} />
        <Texto x={540} y={1110} size={36} color={C.yellow} op={aparece(t, T.kilometros)}>
          cientos de km
        </Texto>
        <Texto x={540} y={560} size={52} color={C.yellow} op={aparece(t, T.faro)}>
          «faro de Maracaibo»
        </Texto>
      </Lienzo>
    </>
  );
};

// H. El récord: el lugar del planeta donde más rayos caen
export const Record: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const giro = t * 10;
  const punto = aparece(t, T.lugar);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.recordFin, T.unos], [1, 1.1])}>
        <defs>
          <radialGradient id="glob" cx="38%" cy="32%">
            <stop offset="0%" stopColor="#4FA8FF" />
            <stop offset="70%" stopColor="#1E5BB8" />
            <stop offset="100%" stopColor="#0B2A66" />
          </radialGradient>
          <clipPath id="globc">
            <circle cx={540} cy={1000} r={330} />
          </clipPath>
        </defs>
        <circle cx={540} cy={1000} r={370} fill={C.cyan} opacity={0.2} filter="url(#neblina)" />
        <circle cx={540} cy={1000} r={330} fill="url(#glob)" />
        <g clipPath="url(#globc)">
          <g transform={`translate(${-60 + (giro % 40)} 0)`}>
            <path d="M 260 760 Q 380 700 520 740 Q 600 800 560 880 Q 520 920 470 930 Q 430 960 450 1010 Q 520 1060 560 1130 Q 600 1240 520 1310 Q 470 1250 440 1150 Q 400 1060 360 1010 Q 300 930 260 760 Z" fill="#3FA36B" />
          </g>
        </g>
        <circle cx={540} cy={1000} r={330} fill="none" stroke={C.cyan} strokeWidth={4} opacity={0.6} filter="url(#brillo)" />
        <g opacity={punto}>
          {[0, 0.6, 1.2].map((k) => {
            const p = ((t - T.lugar + k) % 1.8) / 1.8;
            return <circle key={k} cx={470} cy={975} r={20 + 120 * p} fill="none" stroke={C.yellow} strokeWidth={5} opacity={(1 - p) * punto} />;
          })}
          <circle cx={470} cy={975} r={16} fill={C.yellow} filter="url(#brillo-fuerte)" />
        </g>
        <Rayo t={t} d={T.lugar + 0.1} x1={440} y1={600} x2={470} y2={965} semilla="rec1" grosor={5} />
        <Rayo t={t} d={T.planeta + 0.5} x1={520} y1={610} x2={472} y2={968} semilla="rec2" grosor={5} />
        <Tarjeta x={330} y={1380} w={420} h={110} op={aparece(t, T.planeta)}>
          <Texto x={540} y={1452} size={48} color={C.yellow}>
            Nº 1 del planeta
          </Texto>
        </Tarjeta>
        <Destello t={t} d={T.planeta} x={720} y={1390} tam={110} />
      </Lienzo>
      <Flash t={t} d={T.lugar + 0.1} color="#DDE8FF" />
    </>
  );
};

// I. Cierre: 250 rayos por km² al año sobre el lago (vuelve a la imagen del inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const golpes = [37.0, 37.8, 38.5, 39.1];
  const n = Math.round(interpolate(t, [T.unos, T.kilometro], [0, 250], clamp));
  const tarjeta = aparece(t, T.unos) * interpolate(t, [T.fin, T.fin + 0.4], [1, 0], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.unos, T.fin + 0.5], [1, 1.12])}>
      <Lago t={t} golpes={golpes} />
      <Tarjeta x={190} y={500} w={700} h={230} op={tarjeta}>
        <Texto x={540} y={630} size={110} color={C.yellow}>
          {`${n}`}
        </Texto>
        <Texto x={540} y={700} size={34} color={C.white}>
          rayos por km² al año
        </Texto>
      </Tarjeta>
    </Lienzo>
  );
};
