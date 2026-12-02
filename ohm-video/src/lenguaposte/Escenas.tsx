import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cruz, Flecha, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/lenguaposte/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11).
export const T = {
  pega: 0.90, // pega
  peliculas: 1.96, // películas
  poste: 3.40, // poste
  pegado: 4.58, // pegado
  final: 5.52, // final
  verdad: 7.84, // verdad
  metal: 8.76, // metal
  conduce: 9.00, // conduce
  humeda: 11.42, // húmeda
  roba: 12.94, // roba
  saliva: 14.58, // saliva
  congela: 15.04, // congela
  hielo: 16.76, // hielo
  rugosidades: 17.72, // rugosidades
  pegamento: 20.68, // pegamento
  madera: 21.76, // madera
  mal: 24.22, // mal
  tiras: 27.20, // tiras
  piel: 29.56, // piel
  despegarla2: 30.82, // despegarla
  agua: 32.00, // agua
  derrite: 34.12, // derrite
  suelta: 35.36, // suelta
  eso: 36.50, // eso
  fin: 37.60, // FIN
};

const METAL = "#A8B4C8";
const LENGUA = "#E8788A";
const HIELO = "#BFE8FF";

const Poste: React.FC<{ readonly x: number; readonly helado?: number }> = ({ x, helado = 1 }) => (
  <g>
    <rect x={x - 50} y={560} width={100} height={960} fill={METAL} />
    <rect x={x - 30} y={560} width={16} height={960} fill="#FFFFFF" opacity={0.3} />
    {new Array(10).fill(0).map((_, i) => (
      <path key={i} d={`M ${x - 50 + random(`fx${i}`) * 100} ${600 + i * 90} l 10 14 l -10 14`} stroke={HIELO} strokeWidth={4} fill="none" opacity={helado * 0.7} />
    ))}
  </g>
);

const Cara: React.FC<{ readonly x: number; readonly y: number; readonly lengua?: number; readonly susto?: number }> = ({ x, y, lengua = 1, susto = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={140} fill="#E8B48E" />
    <path d="M -140 -20 Q -150 -150 0 -150 Q 150 -150 140 -20 Q 80 -100 0 -100 Q -80 -100 -140 -20 Z" fill={C.red} />
    <circle cx={-40} cy={-20} r={12 + 6 * susto} fill="#2A2020" />
    <circle cx={50} cy={-20} r={12 + 6 * susto} fill="#2A2020" />
    <rect x={60} y={40} width={100 * lengua} height={40} rx={20} fill={LENGUA} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Poste x={700} />
    <Cara x={460 + 4 * Math.sin(t * 6)} y={1040} lengua={1.4} susto={1} />
    <Texto x={300} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué la lengua se pega?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.peliculas], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={HIELO} />
    </>
  );
};

// B. En las películas alguien lame un poste helado y queda pegado + bucle abierto (cómo despegarla)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const acerca = interpolate(t, [T.poste, T.pegado], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.peliculas, T.verdad], [1, 1.05])}>
        {new Array(20).fill(0).map((_, i) => (
          <circle key={i} cx={(random(`nx${i}`) * 1080 + t * 20 * (1 + random(`nv${i}`))) % 1080} cy={(600 + random(`ny${i}`) * 900 + t * 60) % 960 + 560} r={4 + random(`nr${i}`) * 4} fill="#FFFFFF" opacity={0.7} />
        ))}
        <Poste x={720} />
        <Cara x={300 + 160 * acerca} y={1040} lengua={0.3 + 1.1 * acerca} susto={aparece(t, T.pegado)} />
        <Texto x={540} y={1400} size={44} color={HIELO} op={aparece(t, T.pegado)}>
          ¡pegado!
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.verdad} texto="cómo despegarla: al final" />
      </Lienzo>
    </>
  );
};

// C. Pasa de verdad: el metal conduce muy bien el calor y se lo roba a la lengua
export const Metal: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.verdad, T.saliva], [1, 1.05])}>
        <rect x={560} y={700} width={360} height={640} rx={20} fill={METAL} />
        <path d="M 160 920 Q 420 880 560 960 L 560 1080 Q 420 1150 160 1110 Z" fill={LENGUA} />
        {[0, 1, 2, 3].map((i) => {
          const u = (t * 1.2 + i / 4) % 1;
          return <Flecha key={i} x1={300 + u * 200} y1={1000 + (i - 1.5) * 30} x2={340 + u * 400} y2={1000 + (i - 1.5) * 30} color={C.orange} grosor={6} op={(1 - u) * aparece(t, T.roba)} />;
        })}
        <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.conduce)}>
          el metal conduce muy bien el calor
        </Texto>
        <Texto x={540} y={1440} size={38} color={C.orange} op={aparece(t, T.roba)}>
          le roba el calor a la lengua
        </Texto>
      </Lienzo>
    </>
  );
};

// D. La saliva se congela al instante, se mete en las rugosidades y funciona como pegamento
export const Congela: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const hielo = interpolate(t, [T.congela - 0.2, T.congela + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.saliva, T.madera], [1, 1.06])}>
        <path d="M 120 800 L 120 1020 L 180 1000 L 240 1040 L 300 990 L 360 1050 L 420 1000 L 480 1040 L 540 990 L 600 1050 L 660 1000 L 720 1040 L 780 990 L 840 1050 L 900 1000 L 960 1030 L 960 800 Z" fill={LENGUA} />
        <path d="M 120 1300 L 120 1080 L 180 1100 L 240 1060 L 300 1110 L 360 1060 L 420 1100 L 480 1060 L 540 1110 L 600 1060 L 660 1100 L 720 1060 L 780 1110 L 840 1060 L 900 1100 L 960 1070 L 960 1300 Z" fill={METAL} />
        <rect x={120} y={990} width={840} height={120} fill={hielo > 0.5 ? HIELO : "#9AD8F8"} opacity={0.35 + 0.5 * hielo} />
        <Texto x={540} y={680} size={40} color={HIELO} op={aparece(t, T.congela)}>
          la saliva se congela al instante
        </Texto>
        <Texto x={540} y={1420} size={38} color={C.yellow} op={aparece(t, T.pegamento)}>
          el hielo funciona como pegamento
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.congela} x={540} y={1050} n={24} semilla="lp" velocidad={260} gravedad={0} vida={0.7} duracion={0.2} colores={[HIELO, "#FFFFFF"]} />
    </>
  );
};

// E. Con madera o plástico casi no pasa: conducen mal el calor
export const Madera: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.madera, T.tiras], [1, 1.05])}>
        <rect x={180} y={780} width={260} height={480} rx={16} fill="#A8784A" />
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M 200 ${830 + i * 110} Q 310 ${800 + i * 110} 420 ${840 + i * 110}`} stroke="#8A5A30" strokeWidth={6} fill="none" />
        ))}
        <rect x={640} y={780} width={260} height={480} rx={40} fill={C.cyan} opacity={0.8} />
        <Visto x={310} y={1340} s={46} op={aparece(t, T.madera + 0.3)} />
        <Visto x={770} y={1340} s={46} op={aparece(t, T.madera + 0.6)} />
        <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.madera)}>
          madera o plástico: casi no pasa
        </Texto>
        <Texto x={540} y={1460} size={34} color={C.grey} op={aparece(t, T.mal)}>
          conducen mal el calor
        </Texto>
      </Lienzo>
    </>
  );
};

// F. Si tiras con fuerza, te puedes arrancar un pedazo de piel
export const Piel: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const tira = Math.max(0, Math.sin((t - T.tiras) * 6)) * aparece(t, T.tiras);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.tiras, T.despegarla2], [1, 1.05])}>
        <Poste x={720} />
        <Cara x={460 - 30 * tira} y={1040} lengua={1.4 + 0.3 * tira} susto={1} />
        <Cruz x={540} y={780} s={80} op={aparece(t, T.tiras + 0.2)} />
        <Texto x={540} y={1420} size={40} color={C.red} op={aparece(t, T.piel)}>
          ¡no tires!
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.piel} x={620} y={1060} r={200} color={C.red} />
    </>
  );
};

// G. Echa agua tibia sobre el metal: el hielo se derrite y la lengua se suelta sola
export const Agua: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const suelta = interpolate(t, [T.suelta - 0.2, T.suelta + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.despegarla2, T.eso], [1, 1.06])}>
        <Poste x={720} helado={1 - aparece(t, T.derrite)} />
        <Cara x={460 - 120 * suelta} y={1040} lengua={1.4 - 1.1 * suelta} susto={1 - suelta} />
        <g opacity={aparece(t, T.agua)}>
          <g transform="translate(860 760) rotate(-40)">
            <rect x={-70} y={-60} width={140} height={120} rx={16} fill="#E9EEF5" />
            <rect x={70} y={-30} width={50} height={20} rx={6} fill="#E9EEF5" />
          </g>
          {[0, 1, 2, 3, 4].map((i) => {
            const u = (t * 1.5 + i / 5) % 1;
            return <circle key={i} cx={780 - 40 * u} cy={840 + u * 260} r={10} fill="#6AB8FF" opacity={1 - u * 0.5} />;
          })}
        </g>
        <Texto x={540} y={1330} size={40} color="#6AB8FF" op={aparece(t, T.agua) * (1 - aparece(t, T.suelta))}>
          agua tibia sobre el metal
        </Texto>
        <Texto x={540} y={1420} size={40} color="#3DDC84" op={aparece(t, T.suelta)}>
          ¡se suelta sola!
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.suelta} x={600} y={1060} tam={90} color="#3DDC84" />
    </>
  );
};

// H. Cierre: por eso la lengua se pega (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
