import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/perrosudor/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Los perros tienen glándulas ecrinas solo en las almohadillas; termorregulan jadeando
// (hasta ~300-400 respiraciones/min). El olor «a palomitas» de las patas lo producen Pseudomonas y Proteus.
export const T = {
  lengua: 3.38, // lengua
  final: 5.46, // final
  sudan: 9.53, // sudan
  almohadillas: 13.02, // almohadillas
  jadean: 15.46, // jadean
  evapora: 20.66, // evapora
  trescientas: 25.09, // trescientas
  sombra: 29.60, // sombra
  yp: 31.34, // ¿Y
  bacterias: 33.02, // bacterias
  palomitas: 36.73, // palomitas
  eso: 37.74, // eso
  fin: 38.91, // FIN
};

const FONDO = "#F0D8A0";
const PELO = "#C8904A";

const Cabeza: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly jadeo?: number }> = ({ x, y, s = 1, t, jadeo = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={200} ry={180} fill={PELO} />
    <ellipse cx={-170} cy={-60} rx={60} ry={120} fill="#8A5A2A" transform="rotate(20 -170 -60)" />
    <ellipse cx={170} cy={-60} rx={60} ry={120} fill="#8A5A2A" transform="rotate(-20 170 -60)" />
    <circle cx={-70} cy={-40} r={18} fill="#1A1A1A" />
    <circle cx={70} cy={-40} r={18} fill="#1A1A1A" />
    <ellipse cx={0} cy={60} rx={110} ry={80} fill="#E8C08A" />
    <ellipse cx={0} cy={30} rx={34} ry={24} fill="#1A1A1A" />
    <path d={`M -50 90 Q 0 ${110 + 10 * jadeo} 50 90`} stroke="#1A1A1A" strokeWidth={6} fill="#5A1A1A" />
    <ellipse cx={0} cy={140 + 14 * jadeo * Math.abs(Math.sin(t * 8))} rx={34} ry={60 * jadeo} fill="#E85A7A" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <circle cx={900} cy={700} r={70} fill={C.yellow} />
    <Cabeza x={540} y={1060} t={t} />
    <Texto x={260} y={760} size={120} color={C.red} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué tu perro jadea?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.lengua], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Corre y enseguida saca la lengua y respira rapidísimo + bucle abierto (patas que huelen a palomitas)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.lengua, T.sudan], [1, 1.05])}>
      <Inicio t={t} q={0} />
      <BucleAbierto t={t} d={T.final} hasta={T.sudan} texto="patas que huelen a palomitas: al final" />
    </Lienzo>
  );
};

// C. Casi no sudan por la piel: solo tienen glándulas de sudor en las almohadillas de las patas
export const Sudor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.sudan, T.jadean], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#2A2238" />
        <g transform="translate(540 1080)">
          <ellipse cx={0} cy={60} rx={170} ry={130} fill="#3A2A2A" />
          {[-120, -40, 40, 120].map((x, i) => (
            <ellipse key={i} cx={x} cy={-110 + Math.abs(i - 1.5) * 30} rx={50} ry={60} fill="#3A2A2A" />
          ))}
          {t > T.almohadillas &&
            Array.from({ length: 8 }, (_, i) => {
              const p = ((t - T.almohadillas) * 0.6 + i / 8) % 1;
              return <path key={i} d={`M ${-120 + (i % 4) * 80} ${-60 + Math.floor(i / 4) * 140 + p * 60} q -8 14 0 20 q 8 -6 0 -20 Z`} fill={C.cyan} opacity={1 - p} />;
            })}
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.sudan)}>
          {t < T.almohadillas ? "casi no sudan por la piel" : "solo sudan por las almohadillas"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.almohadillas} x={540} y={1100} tam={110} color={C.cyan} />
    </>
  );
};

// D. Jadean: el aire pasa por la lengua y la nariz, el agua se evapora y se lleva el calor; más de 300 respiraciones por minuto
export const Jadeo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const n = Math.round(interpolate(t, [T.trescientas - 1, T.trescientas + 0.6], [0, 300], clamp));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.jadean, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Cabeza x={540} y={1060} s={0.9} t={t} />
        {t > T.evapora &&
          Array.from({ length: 6 }, (_, i) => {
            const p = ((t - T.evapora) * 0.8 + i / 6) % 1;
            return <path key={i} d={`M ${500 + (i % 3) * 40} ${1180 - p * 300} q 15 -20 0 -40 q -15 -20 0 -40`} stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={(1 - p) * 0.8} />;
          })}
        <Texto x={540} y={650} size={44} color="#3A2A1A" op={aparece(t, T.jadean)}>
          {t < T.evapora ? "para enfriarse, jadean" : "el agua se evapora y se lleva el calor"}
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.trescientas - 1)}>
          <Texto x={540} y={1466} size={44} color={C.red}>
            {`${n} respiraciones/min`}
          </Texto>
        </Tarjeta>
        <Tarjeta x={290} y={760} w={500} h={90} op={aparece(t, T.sombra - 0.6)}>
          <Texto x={540} y={820} size={38} color={C.cyan}>
            sombra y mucha agua
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.trescientas} x={540} y={1440} tam={110} color={C.red} />
    </>
  );
};

// E. ¿Y el olor de las patas? Bacterias de las almohadillas sudadas: olor parecido a palomitas
export const Patas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#2A2238" />
        <g transform="translate(400 1120)">
          <ellipse cx={0} cy={60} rx={150} ry={110} fill="#3A2A2A" />
          {[-110, -36, 36, 110].map((x, i) => (
            <ellipse key={i} cx={x} cy={-90 + Math.abs(i - 1.5) * 26} rx={44} ry={52} fill="#3A2A2A" />
          ))}
          {Array.from({ length: 12 }, (_, i) => (
            <g key={i} opacity={aparece(t, T.bacterias)} transform={`translate(${-120 + ((i * 47) % 240)} ${-60 + ((i * 31) % 160)}) rotate(${i * 30 + t * 50})`}>
              <rect x={-10} y={-4} width={20} height={8} rx={4} fill="#7AE87A" />
            </g>
          ))}
        </g>
        <g opacity={aparece(t, T.palomitas - 0.6)}>
          {Array.from({ length: 5 }, (_, i) => (
            <g key={i} transform={`translate(${760 + (i % 3) * 70} ${980 + Math.floor(i / 3) * 70 + 10 * Math.sin(t * 2 + i)})`}>
              <circle cx={0} cy={0} r={22} fill="#FFF8E0" />
              <circle cx={16} cy={-10} r={16} fill="#FFF8E0" />
              <circle cx={-14} cy={-12} r={14} fill="#F8E8A0" />
            </g>
          ))}
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.bacterias ? "¿y el olor de las patas?" : "bacterias en las almohadillas"}
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.palomitas - 0.6)}>
          <Texto x={540} y={1466} size={44} color={C.yellow}>
            ¡huele a palomitas!
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.palomitas - 0.6} x={800} y={1020} r={240} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso tu perro jadea (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
