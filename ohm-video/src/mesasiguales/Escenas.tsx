import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Flecha, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/mesasiguales/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Ilusión de las mesas de Roger Shepard (1990): mismo paralelogramo girado.
export const T = {
  una: 1.67, // Una
  larga: 2.25, // larga
  cuadrada: 4.29, // cuadrada
  final: 5.38, // final
  ilusion: 7.75, // ilusión
  shepard: 9.24, // Shepard
  m1990: 9.89, // 1990
  superficies: 11.71, // superficies
  mismo: 13.46, // mismo
  girado: 14.69, // girado
  cerebro: 15.64, // cerebro
  planas: 16.73, // planas
  patas: 17.53, // patas
  perspectiva: 18.14, // perspectiva
  corrige: 19.86, // corrige
  habitacion: 22.29, // habitación
  fondo: 23.93, // fondo
  estira: 24.44, // estira
  aleja: 25.75, // aleja
  otra: 26.55, // otra
  ensancha: 27.16, // ensancha
  truco: 28.66, // truco
  lasm: 30.74, // ¿Las
  recorta: 31.71, // Recorta
  girala: 33.13, // gírala
  ponla: 33.82, // ponla
  encaja: 35.31, // encaja
  eso: 37.13, // eso
  fin: 38.84, // FIN
};

const MADERA = "#C8844A";
const MADERA_OSC = "#8A5A2E";

// Paralelogramo de la tapa, centrado en (0,0)
const P: [number, number][] = [
  [-190, 70],
  [70, -110],
  [190, -50],
  [-70, 130],
];
const ROT = 82; // giro de la mesa de la derecha
const IZQ: [number, number] = [300, 960];
const DER: [number, number] = [780, 960];
const pts = (p: [number, number][]) => p.map(([a, b]) => `${a},${b}`).join(" ");

const Tapa: React.FC<{ readonly x: number; readonly y: number; readonly rot: number; readonly color?: string; readonly linea?: string; readonly op?: number; readonly patas?: number }> = ({
  x, y, rot, color = MADERA, linea, op = 1, patas = 1,
}) => {
  const r = (rot * Math.PI) / 180;
  const v = P.map(([a, b]) => [a * Math.cos(r) - b * Math.sin(r), a * Math.sin(r) + b * Math.cos(r)] as [number, number]);
  const bajos = [...v].sort((p, q) => q[1] - p[1]).slice(0, 3);
  return (
    <g transform={`translate(${x} ${y})`} opacity={op}>
      {bajos.map(([a, b], i) => (
        <rect key={i} x={a - 9} y={b} width={18} height={150} fill={MADERA_OSC} opacity={patas} />
      ))}
      <polygon points={pts(v)} fill={color} stroke={linea ?? MADERA_OSC} strokeWidth={linea ? 8 : 4} strokeLinejoin="round" />
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ q }) => (
  <>
    <Tapa x={IZQ[0]} y={IZQ[1]} rot={0} />
    <Tapa x={DER[0]} y={DER[1]} rot={ROT} />
    <Texto x={540} y={740} size={130} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿estas mesas son iguales?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.una], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.yellow} />
    </>
  );
};

// B. Una parece larga y estrecha, la otra casi cuadrada + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.una, T.ilusion], [1, 1.05])}>
      <Inicio t={t} q={0} />
      <Texto x={IZQ[0]} y={1300} size={34} color={C.cyan} op={aparece(t, T.larga)}>
        larga y estrecha
      </Texto>
      <Texto x={DER[0]} y={1300} size={34} color={C.yellow} op={aparece(t, T.cuadrada)}>
        casi cuadrada
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.ilusion} texto="las medimos en pantalla: al final" />
    </Lienzo>
  );
};

// C. Ilusión de Roger Shepard (1990): las dos superficies son el mismo dibujo, girado
export const Shepard: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ilusion, T.cerebro], [1, 1.05])}>
        <Tarjeta x={240} y={600} w={600} h={110} op={aparece(t, T.shepard)}>
          <Texto x={540} y={672} size={44} color={C.yellow}>
            Roger Shepard
          </Texto>
        </Tarjeta>
        <Texto x={540} y={790} size={40} color={C.white} op={aparece(t, T.m1990)}>
          1990
        </Texto>
        <Tapa x={IZQ[0]} y={1030} rot={0} color={C.cyan} linea={C.white} patas={0} op={aparece(t, T.superficies)} />
        <Tapa x={DER[0]} y={1030} rot={ROT} color={C.cyan} linea={C.white} patas={0} op={aparece(t, T.superficies)} />
        <Texto x={540} y={1300} size={40} color={C.cyan} op={aparece(t, T.mismo)}>
          el mismo dibujo…
        </Texto>
        <Texto x={540} y={1380} size={40} color={C.yellow} op={aparece(t, T.girado)}>
          solo que girado
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.mismo} x={540} y={1030} tam={70} color={C.cyan} />
    </>
  );
};

// D. Tu cerebro ve patas, perspectiva y profundidad y corrige el tamaño como en una habitación real
export const Cerebro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.cerebro, T.fondo], [1, 1.05])}>
      <g opacity={aparece(t, T.habitacion - 0.4)}>
        <polygon points="80,640 1000,640 860,800 220,800" fill="#2A2440" />
        <polygon points="220,800 860,800 1000,1440 80,1440" fill="#3A3058" />
        <line x1={220} y1={800} x2={80} y2={1440} stroke="#5A5478" strokeWidth={3} />
        <line x1={860} y1={800} x2={1000} y2={1440} stroke="#5A5478" strokeWidth={3} />
      </g>
      <Tapa x={IZQ[0]} y={IZQ[1]} rot={0} patas={aparece(t, T.patas)} />
      <Tapa x={DER[0]} y={DER[1]} rot={ROT} patas={aparece(t, T.patas)} />
      <Texto x={540} y={700} size={36} color={C.white} op={aparece(t, T.perspectiva)}>
        patas · perspectiva · profundidad
      </Texto>
      <Texto x={540} y={1400} size={36} color={C.yellow} op={aparece(t, T.corrige)}>
        corrige el tamaño como en la vida real
      </Texto>
    </Lienzo>
  );
};

// E. La que apunta al fondo la estira (cree que se aleja); la otra la ensancha; no puedes dejar de verlo
export const Estira: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const e = aparece(t, T.estira);
  const a = aparece(t, T.ensancha);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.fondo, T.lasm], [1, 1.05])}>
        <g transform={`translate(${IZQ[0]} ${IZQ[1]}) scale(${1 - 0.1 * e} ${1 + 0.18 * e}) translate(${-IZQ[0]} ${-IZQ[1]})`}>
          <Tapa x={IZQ[0]} y={IZQ[1]} rot={0} />
        </g>
        <g transform={`translate(${DER[0]} ${DER[1]}) scale(${1 + 0.15 * a} ${1 - 0.08 * a}) translate(${-DER[0]} ${-DER[1]})`}>
          <Tapa x={DER[0]} y={DER[1]} rot={ROT} />
        </g>
        <Flecha x1={IZQ[0]} y1={720} x2={IZQ[0]} y2={660} op={aparece(t, T.fondo)} color={C.cyan} />
        <Texto x={IZQ[0]} y={1290} size={32} color={C.cyan} op={e}>
          «se aleja»: la estira
        </Texto>
        <Texto x={DER[0]} y={1290} size={32} color={C.yellow} op={a}>
          la ensancha
        </Texto>
        <Texto x={540} y={1420} size={34} color="#FF6A6A" op={aparece(t, T.truco)}>
          y aunque sepas el truco, lo sigues viendo
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.estira} x={IZQ[0]} y={IZQ[1]} r={220} color={C.cyan} />
    </>
  );
};

// F. ¿Las medimos? Recorta la izquierda, gírala y ponla encima: encaja perfecta
export const Medimos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const mueve = interpolate(t, [T.ponla, T.encaja], [0, 1], clamp);
  const gira = interpolate(t, [T.girala, T.ponla + 0.3], [0, 1], clamp);
  const x = interpolate(mueve, [0, 1], [IZQ[0], DER[0]]);
  const sube = interpolate(t, [T.recorta, T.recorta + 0.5], [0, -60], clamp) * (1 - mueve);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.lasm, T.eso], [1, 1.05])}>
        <Texto x={540} y={680} size={48} color={C.yellow} op={aparece(t, T.lasm)}>
          ¿las medimos?
        </Texto>
        <Tapa x={IZQ[0]} y={IZQ[1]} rot={0} op={0.35} />
        <Tapa x={DER[0]} y={DER[1]} rot={ROT} />
        <Tapa x={x} y={IZQ[1] + sube} rot={ROT * gira} color="rgba(8,216,232,0.55)" linea={C.cyan} patas={0} op={aparece(t, T.recorta)} />
        <g opacity={aparece(t, T.encaja)}>
          <Visto x={540} y={1300} s={44} />
          <Texto x={540} y={1420} size={42} color="#3DFFA6">
            ¡encaja perfecta!
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.encaja} x={DER[0]} y={DER[1]} tam={90} color={C.cyan} />
      <Particulas t={t} d={T.encaja} x={DER[0]} y={DER[1]} n={26} color={C.cyan} semilla="encaja" />
    </>
  );
};

// G. Cierre: por eso estas mesas son iguales (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
