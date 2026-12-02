import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Flecha, Medidor, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/jirafa/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Presión arterial jirafa ~2x humana; válvulas yugulares, rete mirabile y piel tensa en las patas.
export const T = {
  marea: 1.16, // marea
  metros: 3.20, // metros
  corazon: 4.29, // corazón
  agacha: 5.75, // agacha
  levanta: 6.76, // levanta
  final: 8.07, // final
  cerebro: 11.93, // cerebro
  doble: 13.74, // doble
  agachar: 15.74, // agachar
  inundar: 18.04, // inundar
  valvulas: 20.14, // válvulas
  red: 21.96, // red
  frenan: 22.84, // frenan
  levantarse: 24.07, // levantarse
  abajo: 28.04, // abajo
  medias2: 28.95, // medias
  piel: 29.82, // piel
  apretada: 31.93, // apretada
  acumule: 34.69, // acumule
  eso: 36.33, // eso
  fin: 37.96, // FIN
};

const PIEL = "#E8B860";
const MANCHA = "#A86A2A";

// Jirafa; baja = 0 cabeza arriba .. 1 bebiendo
const Jirafa: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly baja?: number; readonly corazon?: number; readonly op?: number }> = ({ x, y, s = 1, baja = 0, corazon = 0, op = 1 }) => {
  const ang = interpolate(baja, [0, 1], [-75, 40]);
  const r = (ang * Math.PI) / 180;
  const nx = 140 + Math.cos(r) * 360;
  const ny = -40 + Math.sin(r) * 360;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      {[-90, -40, 60, 110].map((lx) => (
        <rect key={lx} x={lx - 12} y={20} width={24} height={300} fill={PIEL} />
      ))}
      <ellipse cx={20} cy={0} rx={170} ry={90} fill={PIEL} />
      {[[-60, -20], [20, 30], [80, -30], [-10, -50]].map(([mx, my], i) => (
        <circle key={i} cx={mx} cy={my} r={22} fill={MANCHA} />
      ))}
      <line x1={140} y1={-40} x2={nx} y2={ny} stroke={PIEL} strokeWidth={50} strokeLinecap="round" />
      <ellipse cx={nx + Math.cos(r + 0.6) * 40} cy={ny + Math.sin(r + 0.6) * 40} rx={60} ry={34} fill={PIEL} transform={`rotate(${ang + 30} ${nx} ${ny})`} />
      <circle cx={nx} cy={ny} r={8} fill="#1A1A1A" />
      <circle cx={130} cy={-10} r={22} fill={C.red} opacity={corazon} filter="url(#brillo)" />
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={1350} width={1200} height={170} fill="#C8A060" />
    <Jirafa x={400} y={1020} baja={0.5 + 0.5 * Math.sin(t * 1.5)} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué la jirafa no se marea?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.metros], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={PIEL} />
    </>
  );
};

// B. Cabeza a 2 m sobre el corazón; se agacha a beber y se levanta de golpe + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const baja = interpolate(t, [T.agacha - 0.2, T.agacha + 0.6, T.levanta, T.levanta + 0.3], [0, 1, 1, 0], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.metros, T.cerebro], [1, 1.05])}>
      <rect x={-60} y={1350} width={1200} height={170} fill="#C8A060" />
      <ellipse cx={780} cy={1350} rx={140} ry={30} fill="#3A8AE8" />
      <Jirafa x={400} y={1020} baja={baja} corazon={aparece(t, T.corazon)} />
      <g opacity={aparece(t, T.metros) * (1 - aparece(t, T.agacha))}>
        <line x1={600} y1={1000} x2={600} y2={660} stroke={C.yellow} strokeWidth={6} />
        <Texto x={700} y={840} size={40} color={C.yellow}>
          2 m
        </Texto>
      </g>
      <BucleAbierto t={t} d={T.final} hasta={T.cerebro} texto="sus medias de compresión: al final" />
    </Lienzo>
  );
};

// C. Para subir la sangre al cerebro, su corazón bombea con el doble de presión que el tuyo
export const Presion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cerebro, T.agachar], [1, 1.05])}>
        <Jirafa x={360} y={1080} s={0.9} corazon={0.6 + 0.4 * Math.sin(t * 6)} />
        <Flecha x1={480} y1={1020} x2={520} y2={760} color={C.red} op={aparece(t, T.cerebro)} />
        <Medidor x={560} y={980} w={420} valor={0.45 * aparece(t, T.doble)} color={C.cyan} etiqueta="tú" />
        <Medidor x={560} y={1120} w={420} valor={0.9 * aparece(t, T.doble)} color={C.red} etiqueta="jirafa" />
        <Texto x={770} y={1270} size={40} color={C.red} op={aparece(t, T.doble)}>
          ¡el doble!
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.doble} x={770} y={1250} tam={70} color={C.red} />
    </>
  );
};

// D. Al agachar la cabeza la presión podría inundar el cerebro: válvulas en el cuello y una red de vasos la frenan
export const Agacha: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.agachar, T.levantarse], [1, 1.05])}>
        <rect x={-60} y={1350} width={1200} height={170} fill="#C8A060" />
        <Jirafa x={300} y={1020} baja={1} />
        <Flecha x1={480} y1={1000} x2={700} y2={1200} color={C.red} op={aparece(t, T.inundar) * (1 - aparece(t, T.frenan))} />
        {[0, 1, 2].map((i) => (
          <g key={i} opacity={aparece(t, T.valvulas + i * 0.15)} transform={`translate(${520 + i * 70} ${1050 + i * 60})`}>
            <path d="M -20 -20 L 0 0 L 20 -20" stroke={C.yellow} strokeWidth={8} fill="none" />
          </g>
        ))}
        <g opacity={aparece(t, T.red)} transform="translate(760 1230)">
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M -60 ${-30 + i * 20} Q 0 ${-50 + i * 20} 60 ${-30 + i * 20}`} stroke={C.red} strokeWidth={5} fill="none" />
          ))}
        </g>
        <Texto x={540} y={700} size={34} color={C.white} op={aparece(t, T.inundar)}>
          ¿inundaría el cerebro?
        </Texto>
        <Texto x={540} y={780} size={32} color={C.yellow} op={aparece(t, T.frenan)}>
          válvulas y una red de vasos la frenan
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.frenan} x={700} y={1180} r={160} color={C.yellow} />
    </>
  );
};

// E. Al levantarse, evitan que la sangre se vaya de golpe hacia abajo
export const Levanta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const baja = interpolate(t, [T.levantarse, T.levantarse + 0.6], [1, 0], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.levantarse, T.medias2], [1, 1.05])}>
      <rect x={-60} y={1350} width={1200} height={170} fill="#C8A060" />
      <Jirafa x={360} y={1020} baja={baja} />
      <Texto x={540} y={680} size={34} color={C.white} op={aparece(t, T.abajo)}>
        la sangre no se va de golpe abajo
      </Texto>
    </Lienzo>
  );
};

// F. La piel de sus patas es gruesa y muy apretada: impide que la sangre se acumule y se hinchen
export const Medias: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.medias2, T.eso], [1, 1.06])}>
        {[0, 1].map((k) => (
          <g key={k} transform={`translate(${380 + k * 320} 0)`}>
            <rect x={-40} y={700} width={80} height={640} fill={PIEL} />
            <rect x={-46} y={700} width={92} height={640} fill="none" stroke={C.yellow} strokeWidth={8} opacity={aparece(t, T.apretada)} />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <line key={i} x1={-44} y1={760 + i * 100} x2={44} y2={790 + i * 100} stroke={C.yellow} strokeWidth={4} opacity={aparece(t, T.apretada) * 0.7} />
            ))}
            <ellipse cx={0} cy={1350} rx={60} ry={24} fill="#3A2A1A" />
          </g>
        ))}
        <Texto x={540} y={650} size={36} color={C.white} op={aparece(t, T.piel)}>
          piel gruesa y apretada
        </Texto>
        <Texto x={540} y={1440} size={34} color={C.yellow} op={aparece(t, T.acumule)}>
          como medias de compresión
        </Texto>
        <Persona x={-300} y={0} op={0} />
      </Lienzo>
      <Destello t={t} d={T.apretada} x={540} y={1000} tam={80} color={C.yellow} />
    </>
  );
};

// G. Cierre: por eso la jirafa no se marea (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
