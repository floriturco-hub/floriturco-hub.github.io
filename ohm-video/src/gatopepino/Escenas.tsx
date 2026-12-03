import { interpolate } from "remotion";
import { Destello, Onda, Particulas, sacudida } from "../components/Efectos";
import { BucleAbierto, Cruz } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/gatopepino/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Gatos y pepinos: reflejo de sobresalto ante un objeto inesperado; no hacerlo (estrés).
export const T = {
  internet: 2.07, // internet
  gatos: 3.49, // gatos
  saltan: 4.14, // saltan
  pepino: 5.38, // pepino
  final: 7.05, // final
  especial: 11.49, // especial
  asusta: 12.51, // asusta
  sorpresa: 13.53, // sorpresa
  repente: 16.33, // repente
  espalda: 17.31, // espalda
  expertos: 19.45, // expertos
  serpiente: 22.44, // serpiente
  reflejo: 25.09, // reflejo
  saltar: 25.96, // saltar
  vida: 30.58, // vida
  mismo: 31.31, // mismo
  yp: 33.96, // ¿Y
  come: 36.91, // come
  estres: 39.56, // estrés
  lastimarse: 40.55, // lastimarse
  eso: 42.00, // eso
  fin: 43.34, // FIN
};

const SUELO = "#C8A878";
const PARED = "#F0E0C8";
const PEPINO = "#3A8A3A";

// Gato sentado de espaldas (mirando a la izquierda); `salto` 0-1
const Gato: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly salto?: number; readonly s?: number }> = ({ x, y, t, salto = 0, s = 1 }) => {
  const dy = -320 * Math.sin(Math.min(1, salto) * Math.PI);
  return (
    <g transform={`translate(${x} ${y + dy}) scale(${s})`}>
      <path d={`M 90 40 q 90 -20 ${80 + 20 * Math.sin(t * 2)} -140`} stroke="#E08A3A" strokeWidth={22} fill="none" strokeLinecap="round" />
      <ellipse cx={0} cy={0} rx={110} ry={90} fill="#F0A050" />
      <circle cx={-70} cy={-110} r={70} fill="#F0A050" />
      <path d="M -120 -150 L -110 -210 L -70 -170 Z M -50 -170 L -20 -210 L -10 -150 Z" fill="#F0A050" />
      <circle cx={-95} cy={-115} r={10 + salto * 8} fill="#1A1A1A" />
      <circle cx={-50} cy={-115} r={10 + salto * 8} fill="#1A1A1A" />
      <rect x={-80} y={70} width={30} height={40} fill="#F0A050" />
      <rect x={20} y={70} width={30} height={40} fill="#F0A050" />
    </g>
  );
};

const Pepino: React.FC<{ readonly x: number; readonly y: number; readonly op?: number; readonly s?: number }> = ({ x, y, op = 1, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <rect x={-130} y={-30} width={260} height={60} rx={30} fill={PEPINO} />
    {[-80, -30, 20, 70].map((cx) => (
      <circle key={cx} cx={cx} cy={-5} r={5} fill="#6ACA6A" />
    ))}
  </g>
);

const Cuarto: React.FC = () => (
  <g>
    <rect x={-60} y={560} width={1200} height={960} fill={PARED} />
    <rect x={-60} y={1250} width={1200} height={270} fill={SUELO} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Cuarto />
    <Gato x={420} y={1200} t={t} />
    <Pepino x={720} y={1290} />
    <Texto x={540} y={760} size={140} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué le teme al pepino?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.internet], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.5, 0.8], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.5} color={PEPINO} />
    </>
  );
};

// B. Miles de videos de gatos que saltan al ver un pepino detrás + bucle abierto (no deberías)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const salto = interpolate(t, [T.saltan, T.saltan + 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.internet, T.especial], [1, 1.05])}>
        <Cuarto />
        <rect x={140} y={620} width={800} height={60} rx={14} fill="#2A2A34" opacity={aparece(t, T.internet)} />
        <circle cx={180} cy={650} r={14} fill="#E25A5A" opacity={aparece(t, T.internet)} />
        <Gato x={420} y={1200} t={t} salto={salto} />
        <Pepino x={720} y={1290} op={aparece(t, T.gatos)} />
        <BucleAbierto t={t} d={T.final} hasta={T.especial} texto="por qué no deberías intentarlo: al final" />
      </Lienzo>
      <Destello t={t} d={T.saltan} x={420} y={1000} tam={80} color={C.yellow} />
    </>
  );
};

// C. El pepino no tiene nada especial: asusta la sorpresa, algo que aparece de repente pegado a su espalda, sin ruido
export const Sorpresa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.especial, T.expertos], [1, 1.05])}>
      <Cuarto />
      <Gato x={420} y={1200} t={t} salto={interpolate(t, [T.espalda, T.espalda + 0.9], [0, 1], clamp)} />
      <Pepino x={720} y={1290} op={aparece(t, T.repente)} />
      <Texto x={540} y={650} size={40} color={C.white} op={aparece(t, T.especial) * (1 - aparece(t, T.sorpresa))}>
        el pepino no tiene nada especial
      </Texto>
      <Tarjeta x={290} y={600} w={500} h={110} op={aparece(t, T.sorpresa)}>
        <Texto x={540} y={672} size={50} color={C.yellow}>
          ¡la sorpresa!
        </Texto>
      </Tarjeta>
      <g opacity={aparece(t, T.repente)}>
        <Texto x={720} y={1190} size={34} color="#5A5A6A">
          (sin ruido)
        </Texto>
      </g>
    </Lienzo>
  );
};

// D. Su forma alargada recordaría a una serpiente; reflejo: saltar primero, pensar después. Igual con otros objetos
export const Serpiente: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const morph = aparece(t, T.serpiente);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.expertos, T.yp], [1, 1.05])}>
        <Cuarto />
        <g opacity={1 - aparece(t, T.mismo)}>
          <Pepino x={540} y={1000} op={1 - morph} s={1.6} />
          <path d={`M 300 1000 q 60 ${-60 * Math.sin(t * 3)} 120 0 t 120 0 t 120 0 t 120 0`} stroke="#6A8A2A" strokeWidth={50} fill="none" strokeLinecap="round" opacity={morph} />
          <circle cx={790} cy={1000} r={36} fill="#6A8A2A" opacity={morph} />
          <Texto x={540} y={1200} size={40} color={C.white} op={aparece(t, T.reflejo)}>
            reflejo: saltar primero
          </Texto>
          <Texto x={540} y={1260} size={36} color={C.cyan} op={aparece(t, T.saltar)}>
            y pensar después
          </Texto>
          <Texto x={540} y={660} size={38} color={C.yellow} op={aparece(t, T.vida)}>
            dudar puede costarle la vida
          </Texto>
        </g>
        <g opacity={aparece(t, T.mismo)}>
          <rect x={200} y={940} width={140} height={160} rx={16} fill="#5A7AD8" />
          <circle cx={540} cy={1020} r={80} fill="#E25A5A" />
          <rect x={700} y={960} width={200} height={120} rx={20} fill="#8A6A4A" />
          <Texto x={540} y={720} size={40} color={C.white}>
            pasa igual con otros objetos
          </Texto>
        </g>
      </Lienzo>
      <Onda t={t} d={T.serpiente} x={540} y={1000} r={300} color="#6A8A2A" />
    </>
  );
};

// E. ¿Y por qué no hacerlo? Lo ponen mientras come, donde se siente seguro: estrés y puede lastimarse al saltar
export const NoHacer: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <Cuarto />
        <g opacity={aparece(t, T.come)}>
          <ellipse cx={300} cy={1290} rx={80} ry={24} fill="#5A7AD8" />
          <ellipse cx={300} cy={1280} rx={60} ry={14} fill="#8A5A3A" />
        </g>
        <g transform={`translate(${sacudida(t, T.estres).dx} 0)`}>
          <Gato x={480} y={1200} t={t} s={0.9} />
        </g>
        <Texto x={540} y={650} size={44} color={C.yellow} op={aparece(t, T.yp)}>
          ¿por qué no hacerlo?
        </Texto>
        <Tarjeta x={290} y={730} w={500} h={100} op={aparece(t, T.estres)}>
          <Texto x={540} y={796} size={44} color="#FF6A5A">
            estrés
          </Texto>
        </Tarjeta>
        <Texto x={540} y={1440} size={36} color={C.white} op={aparece(t, T.lastimarse)}>
          puede lastimarse al saltar
        </Texto>
        <g opacity={aparece(t, T.lastimarse)}>
          <Pepino x={820} y={1300} s={0.7} />
          <Cruz x={820} y={1300} s={60} op={1} />
        </g>
      </Lienzo>
      <Particulas t={t} d={T.estres} x={480} y={1000} n={16} color="#FF6A5A" semilla="estres" />
    </>
  );
};

// F. Cierre: por eso le teme al pepino (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
