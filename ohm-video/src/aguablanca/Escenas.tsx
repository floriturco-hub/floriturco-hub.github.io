import { interpolate } from "remotion";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/aguablanca/narracion.wav (voz x1,10), sacados con Whisper.
// La franja y 230-330 queda libre para los subtítulos.
export const T = {
  grifo: 2.40, // grifo
  lechoso: 3.64, // lechoso
  aclara: 5.38, // aclara
  final: 6.18, // final
  segura: 7.74, // segura
  tuberias: 8.74, // tuber
  presion: 11.50, // presi
  disuelto: 14.36, // disuelto
  refresco: 15.42, // refresco
  salir: 16.70, // salir
  golpe: 18.58, // golpe
  burbujas: 20.66, // burbujas
  desvia: 22.70, // desv
  juntas: 23.78, // juntas
  invierno: 26.64, // invierno
  fria: 27.68, // fr
  abajo: 29.96, // abajo
  suben: 31.82, // suben
  inofensiva: 32.56, // inofensiva
  turbia: 33.88, // turbia
  polvo: 34.74, // polvo
  porEso: 36.86, // por
  fin: 38.52, // FIN
};

const AGUA = "#3A8AD8";
const LECHE = "#E8EEF6";
const METAL = "#A8AEBC";

// pseudoaleatorio estable
const rnd = (k: number) => {
  const x = Math.sin(k * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

// Vaso (interior x -150..150, y -250..270 respecto a su centro). turbio 0..1; frente: altura (0..1) desde
// abajo que ya está clara; sedimento opcional.
const Vaso: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly s?: number;
  readonly t: number;
  readonly turbio: number;
  readonly claro?: number;
  readonly nivel?: number;
  readonly sedimento?: number;
  readonly suben?: boolean;
}> = ({ x, y, s = 1, t, turbio, claro = 0, nivel = 1, sedimento = 0, suben = true }) => {
  const top = 270 - 500 * nivel;
  const corte = 270 - 520 * claro; // por debajo de esta y, el agua ya está clara
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <clipPath id={`v${x}${y}`}>
        <path d={`M -140 ${top} L 140 ${top} L 120 260 L -120 260 Z`} />
      </clipPath>
      <g clipPath={`url(#v${x}${y})`}>
        <rect x={-150} y={top} width={300} height={540} fill={AGUA} opacity={0.5} />
        <rect x={-150} y={top} width={300} height={Math.max(0, corte - top)} fill={LECHE} opacity={0.85 * turbio} />
        {turbio > 0.05
          ? new Array(70).fill(0).map((_, k) => {
              const px = -130 + rnd(k) * 260;
              const vel = 30 + rnd(k + 50) * 60;
              const py = suben ? 260 - ((rnd(k + 9) * 520 + t * vel) % 520) : top + rnd(k + 9) * (260 - top);
              if (py < top || py > corte) return null;
              return <circle key={k} cx={px} cy={py} r={2 + rnd(k + 3) * 4} fill="#FFFFFF" opacity={0.9 * turbio} />;
            })
          : null}
        {sedimento > 0 ? <ellipse cx={0} cy={262} rx={110 * sedimento} ry={16} fill="#8A7458" opacity={sedimento} /> : null}
      </g>
      <path d="M -150 -260 L 150 -260 L 125 270 L -125 270 Z" fill="none" stroke="#DDEEFF" strokeWidth={6} />
    </g>
  );
};

const Grifo: React.FC<{ readonly x: number; readonly y: number; readonly chorro?: number; readonly t: number }> = ({ x, y, chorro = 0, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-260} y={-60} width={200} height={50} rx={14} fill={METAL} />
    <path d="M -60 -60 L 20 -60 Q 60 -60 60 -20 L 60 30 L 10 30 L 10 -10 L -60 -10 Z" fill={METAL} />
    <rect x={-40} y={-110} width={40} height={50} rx={8} fill="#8A90A0" />
    <rect x={-70} y={-120} width={100} height={18} rx={8} fill="#C8CCD8" />
    {chorro > 0 ? (
      <g opacity={chorro}>
        <rect x={18} y={30} width={34} height={300} fill={LECHE} opacity={0.9} />
        {[0, 1, 2, 3, 4].map((k) => (
          <circle key={k} cx={26 + rnd(k) * 18} cy={40 + ((t * 300 + k * 60) % 290)} r={4} fill="#FFFFFF" />
        ))}
      </g>
    ) : null}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Grifo x={540} y={700} t={t} />
    <Vaso x={540} y={1150} s={1.15} t={t} turbio={1} />
    <Texto x={880} y={620} size={130} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué esta agua sale blanca?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.grifo], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Abres el grifo: el vaso sale lechoso y en segundos se aclara + bucle
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const nivel = interpolate(t, [T.grifo, T.lechoso + 0.6], [0.05, 1], clamp);
  const claro = interpolate(t, [T.aclara, T.tuberias - 0.2], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.grifo, T.tuberias], [1, 1.04])}>
      <Grifo x={540} y={700} t={t} chorro={1 - aparece(t, T.aclara)} />
      <Vaso x={540} y={1150} s={1.15} t={t} turbio={1} nivel={nivel} claro={claro} />
      <Texto x={540} y={1500} size={40} color={C.yellow} op={aparece(t, T.aclara)}>
        ...y en segundos se aclara
      </Texto>
      <g opacity={aparece(t, T.final)}>
        <Texto x={540} y={470} color={C.white} size={34}>
          ¿es segura?: al final
        </Texto>
        <rect x={290} y={495} width={500} height={16} rx={8} fill="#2A2440" />
        <rect x={290} y={495} width={500 * interpolate(t, [T.final, T.tuberias], [0, 1], clamp)} height={16} rx={8} fill={C.yellow} />
      </g>
    </Lienzo>
  );
};

const Manometro: React.FC<{ readonly x: number; readonly y: number; readonly v: number; readonly label: string; readonly col?: string }> = ({ x, y, v, label, col = C.yellow }) => {
  const a = (-120 + 240 * v) * (Math.PI / 180);
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx={0} cy={0} r={95} fill="#1A1636" stroke="#DDEEFF" strokeWidth={6} />
      {new Array(9).fill(0).map((_, k) => {
        const b = (-120 + 30 * k) * (Math.PI / 180);
        return <line key={k} x1={Math.sin(b) * 70} y1={-Math.cos(b) * 70} x2={Math.sin(b) * 85} y2={-Math.cos(b) * 85} stroke="#8C88A8" strokeWidth={4} />;
      })}
      <line x1={0} y1={0} x2={Math.sin(a) * 70} y2={-Math.cos(a) * 70} stroke={col} strokeWidth={8} strokeLinecap="round" />
      <circle cx={0} cy={0} r={10} fill={col} />
      <Texto x={0} y={150} size={32} color={col}>
        {label}
      </Texto>
    </g>
  );
};

// C. En las tuberías el agua va a 3-4 veces la presión del aire: guarda mucho aire disuelto, como un refresco cerrado
export const Presion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ref = aparece(t, T.refresco);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.tuberias, T.salir], [1, 1.04])}>
        <g opacity={1 - ref}>
          <rect x={60} y={760} width={960} height={200} rx={30} fill="#2A2E3A" stroke={METAL} strokeWidth={10} />
          <rect x={80} y={780} width={920} height={160} rx={20} fill={AGUA} opacity={0.6} />
          {new Array(14).fill(0).map((_, k) => (
            <path key={k} d={`M ${100 + ((k * 70 + t * 160) % 900)} ${800 + (k % 4) * 36} l 34 0`} stroke="#DDEEFF" strokeWidth={4} opacity={0.5} />
          ))}
          {aparece(t, T.disuelto) > 0
            ? new Array(30).fill(0).map((_, k) => (
                <circle key={k} cx={100 + ((rnd(k) * 880 + t * 160) % 900)} cy={795 + rnd(k + 7) * 130} r={4} fill="#FFFFFF" opacity={0.7 * aparece(t, T.disuelto)} />
              ))
            : null}
          <Manometro x={540} y={1200} v={0.8} label="3-4 veces la presión del aire" />
          <Texto x={540} y={680} size={38} color={C.white} op={aparece(t, T.tuberias)}>
            en la tubería, a presión
          </Texto>
          <Texto x={540} y={1450} size={34} color={C.yellow} op={aparece(t, T.disuelto)}>
            guarda mucho aire disuelto
          </Texto>
        </g>
        <g opacity={ref} transform="translate(540 1050)">
          <rect x={-60} y={-330} width={120} height={70} rx={10} fill="#E05050" />
          <path d="M -50 -260 L 50 -260 L 50 -200 Q 120 -160 120 -60 L 120 260 Q 120 300 80 300 L -80 300 Q -120 300 -120 260 L -120 -60 Q -120 -160 -50 -200 Z" fill="#3A2A20" stroke="#DDEEFF" strokeWidth={6} opacity={0.9} />
          {new Array(16).fill(0).map((_, k) => (
            <circle key={k} cx={-90 + rnd(k) * 180} cy={-120 + rnd(k + 4) * 400} r={4} fill="#F0E0C0" opacity={0.6} />
          ))}
          <Texto x={0} y={420} size={36} color={C.white}>
            como un refresco cerrado
          </Texto>
        </g>
      </Lienzo>
      <Flash t={t} d={T.disuelto} color={C.white} />
    </>
  );
};

// D. Al salir del grifo la presión baja de golpe: el aire escapa en millones de burbujas diminutas
export const Escapa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const baja = interpolate(t, [T.golpe, T.golpe + 0.5], [0.8, 0.2], clamp);
  const bur = interpolate(t, [T.golpe, T.burbujas + 0.8], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.salir, T.desvia], [1, 1.04])}>
        <Grifo x={360} y={700} t={t} />
        <g>
          <rect x={378} y={730} width={34} height={700} fill={AGUA} opacity={0.6} />
          {new Array(40).fill(0).map((_, k) => {
            const py = 740 + ((rnd(k) * 680 + t * 260) % 680);
            const crece = Math.min(1, (py - 740) / 300);
            return <circle key={k} cx={382 + rnd(k + 2) * 26} cy={py} r={(2 + 5 * crece) * bur} fill="#FFFFFF" opacity={bur} />;
          })}
        </g>
        <Manometro x={760} y={900} v={baja} label={baja < 0.5 ? "presión normal" : "alta presión"} col={baja < 0.5 ? C.cyan : C.yellow} />
        <Texto x={760} y={1180} size={36} color={C.white} op={aparece(t, T.golpe)}>
          la presión baja de golpe
        </Texto>
        <Texto x={760} y={1260} size={36} color={C.yellow} op={aparece(t, T.burbujas)}>
          millones de burbujas
        </Texto>
      </Lienzo>
      <Flash t={t} d={T.golpe} color={C.cyan} />
    </>
  );
};

// E. Cada burbuja desvía la luz, y juntas hacen que el agua se vea blanca
export const Luz: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const jun = aparece(t, T.juntas);
  const bubbles = [
    [430, 960],
    [600, 1020],
    [520, 1150],
    [680, 1180],
    [450, 1260],
  ];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.desvia, T.invierno], [1, 1.04])}>
        <g opacity={1 - jun}>
          <rect x={300} y={800} width={480} height={560} rx={30} fill={AGUA} opacity={0.35} />
          <line x1={120} y1={1080} x2={300} y2={1080} stroke={C.yellow} strokeWidth={8} />
          {bubbles.map(([bx, by], k) => (
            <g key={k}>
              <circle cx={bx} cy={by} r={40} fill="#DDF4FF" opacity={0.25} stroke="#FFFFFF" strokeWidth={4} />
              {aparece(t, T.desvia) > 0
                ? [0, 1, 2].map((r) => {
                    const a = rnd(k * 3 + r) * Math.PI * 2;
                    return <line key={r} x1={bx} y1={by} x2={bx + Math.cos(a) * 140} y2={by + Math.sin(a) * 140} stroke={C.yellow} strokeWidth={5} opacity={0.8 * aparece(t, T.desvia)} />;
                  })
                : null}
            </g>
          ))}
          <Texto x={540} y={1460} size={38} color={C.yellow} op={aparece(t, T.desvia)}>
            cada burbuja desvía la luz
          </Texto>
        </g>
        <g opacity={jun}>
          <Vaso x={300} y={1100} s={0.8} t={t} turbio={0} />
          <Texto x={300} y={1400} size={32} color={C.white}>
            sin burbujas
          </Texto>
          <Vaso x={780} y={1100} s={0.8} t={t} turbio={1} />
          <Texto x={780} y={1400} size={32} color={C.yellow}>
            millones: blanca
          </Texto>
        </g>
      </Lienzo>
      <Flash t={t} d={T.juntas} color={C.white} />
    </>
  );
};

// F. Pasa más en invierno: el agua fría guarda más aire
export const Invierno: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const copo = (cx: number, cy: number, r: number) => (
    <g transform={`translate(${cx} ${cy}) rotate(${t * 20})`}>
      {[0, 60, 120].map((a) => (
        <line key={a} x1={-r * Math.cos((a * Math.PI) / 180)} y1={-r * Math.sin((a * Math.PI) / 180)} x2={r * Math.cos((a * Math.PI) / 180)} y2={r * Math.sin((a * Math.PI) / 180)} stroke="#DDF4FF" strokeWidth={8} strokeLinecap="round" />
      ))}
    </g>
  );
  return (
    <Lienzo zoom={interpolate(t, [T.invierno, T.abajo], [1, 1.04])}>
      {copo(250, 760, 70)}
      {copo(830, 820, 50)}
      <Vaso x={330} y={1150} s={0.8} t={t} turbio={0.25} />
      <Texto x={330} y={1450} size={32} color={C.orange} op={aparece(t, T.fria)}>
        tibia: menos aire
      </Texto>
      <Vaso x={750} y={1150} s={0.8} t={t} turbio={1} />
      <Texto x={750} y={1450} size={32} color={C.cyan} op={aparece(t, T.fria)}>
        fría: más aire
      </Texto>
      <Texto x={540} y={640} size={40} color={C.white} op={aparece(t, T.invierno)}>
        pasa más en invierno
      </Texto>
    </Lienzo>
  );
};

const Cruz: React.FC<{ readonly x: number; readonly y: number; readonly op: number }> = ({ x, y, op }) => (
  <g opacity={op} transform={`translate(${x} ${y})`}>
    <line x1={-40} y1={-40} x2={40} y2={40} stroke={C.red} strokeWidth={14} strokeLinecap="round" />
    <line x1={40} y1={-40} x2={-40} y2={40} stroke={C.red} strokeWidth={14} strokeLinecap="round" />
  </g>
);

// G. Si se aclara de abajo hacia arriba son burbujas: inofensiva. Si sigue turbia o deja polvo, no la bebas
export const Prueba: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const claro = interpolate(t, [T.abajo, T.inofensiva + 0.4], [0, 1], clamp);
  const mal = aparece(t, T.turbia);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.abajo, T.porEso], [1, 1.04])}>
        <Vaso x={300} y={1080} s={0.85} t={t} turbio={1} claro={claro} />
        <path d="M 120 1300 L 120 900 m -24 24 l 24 -24 l 24 24" stroke={C.cyan} strokeWidth={8} fill="none" opacity={aparece(t, T.abajo)} />
        <Texto x={300} y={1400} size={34} color={C.cyan} op={aparece(t, T.abajo)}>
          de abajo hacia arriba
        </Texto>
        <Texto x={300} y={780} size={120} color="#5AD08A" op={aparece(t, T.inofensiva)}>
          ✓
        </Texto>
        <Texto x={300} y={1460} size={34} color="#5AD08A" op={aparece(t, T.inofensiva)}>
          aire: inofensiva
        </Texto>
        <g opacity={mal}>
          <Vaso x={780} y={1080} s={0.85} t={t} turbio={0.8} suben={false} sedimento={aparece(t, T.polvo)} />
          <Cruz x={780} y={760} op={aparece(t, T.polvo)} />
          <Texto x={780} y={1400} size={34} color={C.orange}>
            turbia o con polvo
          </Texto>
          <Texto x={780} y={1460} size={34} color={C.red} op={aparece(t, T.polvo)}>
            no la bebas
          </Texto>
        </g>
      </Lienzo>
      <Flash t={t} d={T.inofensiva} color="#5AD08A" />
    </>
  );
};

// H. Cierre: vuelve a la imagen del inicio (bucle)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [T.fin, T.fin + 0.4], [1, 0], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.porEso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={q} />
    </Lienzo>
  );
};
