import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cruz } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/aranared/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Arañas tejedoras (Briceño y Eberhard, STRI Panamá, 2012): pelos ramificados, capa antiadherente, radios secos.
export const T = {
  red: 2.04, // red
  moscas: 2.76, // moscas
  pajaros: 4.44, // pájaros
  camina: 6.11, // camina
  final: 8.22, // final
  panama: 10.40, // Panamá
  microscopio: 12.58, // microscopio
  patas: 13.38, // patas
  pelos: 16.22, // pelos
  puntas: 18.69, // puntas
  pegamento: 20.22, // pegamento
  capa: 24.44, // capa
  repele: 24.87, // repele
  gancho: 28.91, // gancho
  lavaron: 29.89, // lavaron
  solvente: 30.98, // solvente
  yh: 33.24, // ¿Y
  radios: 36.15, // radios
  secos: 37.96, // secos
  espiral: 38.76, // espiral
  eso: 43.20, // eso
  fin: 44.66, // FIN
};

const FONDO = "#14202E";
const HILO = "#D8E4F0";
const GOTA = "#F4D040";

// Telaraña: radios + espiral con gotas; `resalta` 0 = nada, 1 = radios, 2 = espiral
const Red: React.FC<{ readonly t: number; readonly resalta?: number; readonly op?: number }> = ({ t, resalta = 0, op = 1 }) => {
  const cx = 540;
  const cy = 1040;
  const n = 12;
  const pts: string[] = [];
  for (let a = 0; a < Math.PI * 2 * 6; a += 0.15) {
    const r = 40 + a * 11;
    pts.push(`${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`);
  }
  return (
    <g opacity={op}>
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2;
        return <line key={i} x1={cx} y1={cy} x2={cx + 460 * Math.cos(a)} y2={cy + 460 * Math.sin(a)} stroke={resalta === 1 ? "#3DFFA6" : HILO} strokeWidth={resalta === 1 ? 6 : 3} />;
      })}
      <polyline points={pts.join(" ")} stroke={resalta === 2 ? GOTA : HILO} strokeWidth={resalta === 2 ? 5 : 2.5} fill="none" opacity={0.9} />
      {pts.filter((_, i) => i % 4 === 0).map((p, i) => {
        const [x, y] = p.split(",").map(Number);
        return <circle key={i} cx={x} cy={y} r={4 + (resalta === 2 ? 2 : 0) + Math.sin(t * 2 + i) * 0.5} fill={GOTA} opacity={0.8} />;
      })}
    </g>
  );
};

const Arana: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-1, 1].map((lado) =>
      [0, 1, 2, 3].map((k) => (
        <path key={`${lado}-${k}`} d={`M 0 0 q ${lado * 70} ${-60 + k * 40} ${lado * (110 + 8 * Math.sin(t * 6 + k))} ${-30 + k * 45}`} stroke="#1A1A1A" strokeWidth={8} fill="none" />
      )),
    )}
    <ellipse cx={0} cy={30} rx={42} ry={55} fill="#2A2A2A" />
    <ellipse cx={0} cy={30} rx={20} ry={30} fill="#E8C030" opacity={0.7} />
    <circle cx={0} cy={-30} r={28} fill="#2A2A2A" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Red t={t} />
    <Arana x={540} y={1040} t={t} />
    <Texto x={540} y={760} size={140} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué la araña no se pega?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.red], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={GOTA} />
    </>
  );
};

// B. Su red atrapa moscas, mariposas y pájaros, pero ella camina encima + bucle abierto (qué hilos pisa)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.red, T.panama], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Red t={t} />
      <g opacity={aparece(t, T.moscas)}>
        <ellipse cx={330} cy={880} rx={28} ry={18} fill="#4A4A4A" />
        <ellipse cx={320} cy={866} rx={18} ry={10} fill="#B0D0F0" opacity={0.7} />
      </g>
      <g opacity={aparece(t, T.pajaros)}>
        <ellipse cx={760} cy={1240} rx={50} ry={34} fill="#8A6A4A" />
        <circle cx={800} cy={1215} r={22} fill="#8A6A4A" />
        <path d="M 820 1215 l 20 6 l -20 6 Z" fill="#F0A030" />
      </g>
      <Arana x={540 + 120 * aparece(t, T.camina) * Math.sin(t * 0.8)} y={1040} s={0.8} t={t} />
      <BucleAbierto t={t} d={T.final} hasta={T.panama} texto="qué hilos pisa: al final" />
    </Lienzo>
  );
};

// C. Panamá, microscopio: patas con pelos finísimos; solo unas puntas tocan el hilo y el pegamento no tiene dónde agarrarse
export const Patas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.panama, T.capa], [1, 1.05])}>
        <Tarjeta x={190} y={590} w={700} h={100} op={aparece(t, T.panama)}>
          <Texto x={540} y={656} size={42} color={C.yellow}>
            Panamá: al microscopio
          </Texto>
        </Tarjeta>
        <circle cx={540} cy={1060} r={340} fill="#0A1420" stroke={C.cyan} strokeWidth={10} opacity={aparece(t, T.microscopio)} />
        <g opacity={aparece(t, T.patas)}>
          <rect x={300} y={800} width={480} height={90} rx={45} fill="#3A3A3A" />
          {Array.from({ length: 22 }, (_, i) => (
            <line key={i} x1={320 + i * 21} y1={890} x2={312 + i * 21} y2={890 + 120 + 10 * Math.sin(i * 1.3)} stroke="#6A6A6A" strokeWidth={4} opacity={aparece(t, T.pelos)} />
          ))}
        </g>
        <line x1={220} y1={1150} x2={860} y2={1150} stroke={HILO} strokeWidth={8} />
        {[0, 1, 2, 3, 4].map((i) => (
          <circle key={i} cx={260 + i * 140} cy={1150} r={14} fill={GOTA} />
        ))}
        <g opacity={aparece(t, T.puntas)}>
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={400 + i * 140} cy={1140} r={10} fill="#3DFFA6" />
          ))}
        </g>
        <Texto x={540} y={1300} size={36} color={C.white} op={aparece(t, T.pegamento)}>
          poco contacto con el pegamento
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.puntas} x={540} y={1140} tam={60} color="#3DFFA6" />
    </>
  );
};

// D. Capa que repele el pegamento + uñas en gancho; al lavar sus patas con solvente, se pegan más
export const Capa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const lava = aparece(t, T.lavaron);
  return (
    <Lienzo zoom={interpolate(t, [T.capa, T.yh], [1, 1.05])}>
      <g opacity={1 - lava}>
        <rect x={300} y={820} width={480} height={90} rx={45} fill="#3A3A3A" stroke={C.cyan} strokeWidth={aparece(t, T.capa) * 10} />
        <Texto x={540} y={740} size={40} color={C.cyan} op={aparece(t, T.repele)}>
          capa antiadherente
        </Texto>
        <g opacity={aparece(t, T.gancho)}>
          <path d="M 780 865 q 70 0 70 70 q 0 30 -30 30" stroke="#E0E0E0" strokeWidth={14} fill="none" strokeLinecap="round" />
          <line x1={760} y1={965} x2={900} y2={965} stroke={HILO} strokeWidth={6} />
          <Texto x={540} y={1080} size={36} color={C.white}>
            uñas en forma de gancho
          </Texto>
        </g>
      </g>
      <g opacity={lava}>
        <rect x={420} y={760} width={240} height={300} rx={20} fill="#9AD0F0" opacity={0.5} />
        <Texto x={540} y={720} size={40} color={C.white}>
          lavan las patas con solvente
        </Texto>
        <rect x={300} y={1150} width={480} height={90} rx={45} fill="#3A3A3A" />
        <line x1={220} y1={1270} x2={860} y2={1270} stroke={HILO} strokeWidth={8} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={i} x1={340 + i * 80} y1={1240} x2={340 + i * 80} y2={1270} stroke={GOTA} strokeWidth={10} opacity={aparece(t, T.solvente)} />
        ))}
        <Texto x={540} y={1390} size={40} color="#FF6A5A" op={aparece(t, T.solvente)}>
          ¡ahora se pegan más!
        </Texto>
      </g>
    </Lienzo>
  );
};

// E. ¿Y los hilos? Radios secos, espiral pegajosa: la araña camina sobre todo por los radios
export const Hilos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const fase = t < T.espiral ? (t > T.radios ? 1 : 0) : 2;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yh, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Red t={t} resalta={fase} />
        <Arana x={540 + 300 * Math.cos(0.52) * ((t * 0.3) % 1)} y={1040 + 300 * Math.sin(0.52) * ((t * 0.3) % 1)} s={0.6} t={t} />
        <Tarjeta x={290} y={590} w={500} h={100} op={aparece(t, T.radios)}>
          <Texto x={540} y={656} size={42} color={fase === 2 ? GOTA : "#3DFFA6"}>
            {fase === 2 ? "espiral: pegajosa" : "radios: secos"}
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.espiral)}>
          <Cruz x={900} y={1440} s={40} op={1} />
        </g>
      </Lienzo>
      <Onda t={t} d={T.radios} x={540} y={1040} r={420} color="#3DFFA6" />
      <Particulas t={t} d={T.espiral} x={540} y={1040} n={18} color={GOTA} semilla="espiral" />
    </>
  );
};

// F. Cierre: por eso la araña no se pega (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
