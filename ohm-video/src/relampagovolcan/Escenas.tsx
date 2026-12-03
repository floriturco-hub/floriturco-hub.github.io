import { interpolate } from "remotion";
import { Destello, Onda, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/relampagovolcan/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Tormenta volcánica: la ceniza se carga por fricción (triboelectricidad) y fractura; las
// partículas finas suben y las gruesas quedan abajo, separando cargas. Hunga Tonga (15-1-2022): ~192.000 rayos en horas.
export const T = {
  columna: 3.35, // columna
  final: 6.11, // final
  trocitos: 10.40, // trocitos
  chocan: 13.89, // chocan
  electricidad: 17.53, // electricidad
  globo: 18.69, // globo
  pequenas: 20.66, // pequeñas
  separan: 24.51, // separan
  salta: 27.02, // salta
  yp: 28.14, // ¿Y
  hunga: 30.84, // Hunga
  doscientos: 32.29, // doscientos
  eso: 34.98, // eso
  fin: 37.53, // FIN
};

const NOCHE = "#1A1020";

// Rayo en zigzag entre dos puntos
const Rayo: React.FC<{ readonly x: number; readonly y: number; readonly h: number; readonly op: number; readonly sem?: number }> = ({ x, y, h, op, sem = 0 }) => (
  <path
    d={`M ${x} ${y} ${Array.from({ length: 6 }, (_, i) => `L ${x + (i % 2 ? 40 : -30) * Math.cos(sem + i)} ${y + ((i + 1) * h) / 6}`).join(" ")}`}
    stroke="#E8F0FF"
    strokeWidth={8}
    fill="none"
    strokeLinejoin="round"
    opacity={op}
  />
);

// Volcán con columna de ceniza; `rayos` 0..1 frecuencia de destellos
const Volcan: React.FC<{ readonly t: number; readonly rayos?: number }> = ({ t, rayos = 0 }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
    {Array.from({ length: 9 }, (_, i) => (
      <circle key={i} cx={540 + 140 * Math.sin(i * 1.7 + t * 0.4)} cy={1180 - i * 60} r={110 + i * 18} fill={i % 2 ? "#4A4048" : "#5A5058"} opacity={0.9} />
    ))}
    {[0, 1, 2].map((i) => {
      const ciclo = (t * 1.3 + i * 0.37) % 1;
      return <Rayo key={i} x={420 + i * 120} y={720 + i * 40} h={260} op={rayos * (ciclo < 0.12 ? 1 : 0)} sem={Math.floor(t * 1.3 + i)} />;
    })}
    <path d="M 120 1520 L 420 1220 L 660 1220 L 960 1520 Z" fill="#3A2A22" />
    <path d="M 420 1220 L 660 1220 L 620 1250 L 460 1250 Z" fill={C.orange} />
  </>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Volcan t={t} rayos={1} />
    <Texto x={540} y={680} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿un volcán que lanza rayos?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.columna], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. La columna de ceniza se llena de relámpagos + bucle abierto (el récord de un volcán del Pacífico)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.columna, T.trocitos], [1, 1.05])}>
      <Volcan t={t} rayos={aparece(t, T.columna + 1)} />
      <Tarjeta x={190} y={600} w={700} h={100} op={aparece(t, T.columna)}>
        <Texto x={540} y={666} size={42} color={C.yellow}>
          tormenta volcánica
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.trocitos} texto="el récord de un volcán: al final" />
    </Lienzo>
  );
};

// C. Ceniza = trocitos de roca y vidrio; al subir chocan y se frotan y se cargan, como un globo contra el pelo
export const Ceniza: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const carga = aparece(t, T.electricidad);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.trocitos, T.pequenas], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#2A2228" />
        <g opacity={1 - aparece(t, T.globo)}>
          {Array.from({ length: 14 }, (_, i) => {
            const x = 140 + ((i * 197) % 800) + 30 * Math.sin(t * 5 + i);
            const y = 1400 - ((t * 120 + i * 90) % 700);
            const vidrio = i % 3 === 0;
            return (
              <g key={i} transform={`translate(${x} ${y}) rotate(${t * 90 + i * 40})`} opacity={aparece(t, T.trocitos + i * 0.05)}>
                <polygon points="-26,-18 20,-26 30,10 -6,26 -30,6" fill={vidrio ? "#7FC8C8" : "#6A5A50"} />
                <Texto x={0} y={12} size={30} color={i % 2 ? C.yellow : C.cyan} op={carga}>
                  {i % 2 ? "+" : "−"}
                </Texto>
              </g>
            );
          })}
          <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.trocitos)}>
            trocitos de roca y vidrio
          </Texto>
          <Tarjeta x={190} y={760} w={700} h={100} op={aparece(t, T.chocan)}>
            <Texto x={540} y={826} size={40} color={C.yellow}>
              chocan y se frotan
            </Texto>
          </Tarjeta>
        </g>
        <g opacity={aparece(t, T.globo)}>
          <ellipse cx={540} cy={960} rx={150} ry={180} fill={C.red} />
          <path d="M 540 1140 l -16 24 l 32 0 Z" fill={C.red} />
          <circle cx={540} cy={1420} r={120} fill="#F0C8A0" />
          {Array.from({ length: 9 }, (_, i) => (
            <path key={i} d={`M ${460 + i * 20} 1310 Q ${470 + i * 18} ${1220 - 20 * Math.sin(i)} ${500 + i * 10} 1150`} stroke="#5A3A1A" strokeWidth={6} fill="none" />
          ))}
          <Texto x={540} y={650} size={44} color={C.white}>
            como un globo en el pelo
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.electricidad} x={540} y={1060} tam={120} color={C.cyan} />
    </>
  );
};

// D. Las pequeñas suben y las grandes se quedan abajo: las cargas se separan; cuando la diferencia es enorme, salta un rayo
export const Separa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sep = interpolate(t, [T.pequenas, T.separan + 0.5], [0, 1], clamp);
  const s = sacudida(t, T.salta, 20);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pequenas, T.yp], [1, 1.05])}>
        <g transform={`translate(${s.dx} ${s.dy})`}>
          <rect x={-60} y={560} width={1200} height={960} fill="#2A2228" />
          {Array.from({ length: 12 }, (_, i) => {
            const chica = i % 2 === 0;
            const y0 = 1050 + ((i * 53) % 160) - 80;
            const y = chica ? y0 - sep * 260 : y0 + sep * 220;
            return (
              <g key={i} transform={`translate(${160 + ((i * 131) % 760)} ${y})`}>
                <circle r={chica ? 14 : 34} fill={chica ? "#9A9098" : "#6A5A50"} />
                <Texto x={0} y={chica ? -22 : 12} size={chica ? 26 : 36} color={chica ? C.yellow : C.cyan} op={aparece(t, T.separan)}>
                  {chica ? "+" : "−"}
                </Texto>
              </g>
            );
          })}
          <Rayo x={540} y={820} h={480} op={aparece(t, T.salta) * (1 - aparece(t, T.salta + 1.2))} sem={3} />
          <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.pequenas)}>
            las pequeñas suben
          </Texto>
          <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.separan)}>
            <Texto x={540} y={1466} size={40} color={C.yellow}>
              las cargas se separan
            </Texto>
          </Tarjeta>
        </g>
      </Lienzo>
      <Destello t={t} d={T.salta} x={540} y={1060} tam={160} color={C.white} />
      <Flash t={t} d={T.salta} color={C.white} />
    </>
  );
};

// E. ¿Y el récord? En 2022, el Hunga Tonga lanzó casi 200.000 rayos en pocas horas
export const Record: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#0A1A2A" />
        <g opacity={aparece(t, T.hunga)}>
          {Array.from({ length: 7 }, (_, i) => (
            <circle key={i} cx={540 + 200 * Math.sin(i * 2.1)} cy={1100 - i * 50} r={140 + i * 25} fill="#4A4A58" opacity={0.85} />
          ))}
          {Array.from({ length: 6 }, (_, i) => (
            <Rayo key={i} x={280 + i * 100} y={760 + (i % 2) * 60} h={300} op={(t * 3 + i * 0.29) % 1 < 0.2 ? 1 : 0} sem={Math.floor(t * 3) + i} />
          ))}
        </g>
        <rect x={-60} y={1380} width={1200} height={140} fill="#1A4A7A" />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          ¿y el récord?
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.hunga)}>
          <Texto x={540} y={1466} size={40} color={C.cyan}>
            Hunga Tonga, 2022
          </Texto>
        </Tarjeta>
        <Cifra x={540} y={840} texto="~200.000" sub="rayos en horas" op={aparece(t, T.doscientos)} />
      </Lienzo>
      <Onda t={t} d={T.doscientos} x={540} y={1000} r={360} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso existe un volcán que lanza rayos (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
