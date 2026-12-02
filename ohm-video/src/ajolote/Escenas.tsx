import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cruz, Flecha, Medidor, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/ajolote/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Ambystoma mexicanum: neotenia por baja hormona tiroidea; regeneración sin cicatriz.
export const T = {
  ajolote: 0.44, // ajolote
  mexicano: 2.44, // mexicano
  bebe: 4.66, // bebé
  final: 5.46, // final
  salamandra: 8.73, // salamandra
  xochimilco: 9.93, // Xochimilco
  larvas: 13.24, // larvas
  branquias: 13.93, // branquias
  tierra: 16.87, // tierra
  nunca: 18.40, // nunca
  plumas: 21.45, // plumas
  aleta: 22.66, // aleta
  reproduce: 25.75, // reproduce
  hormona: 28.36, // hormona
  regenera2: 30.73, // regenera
  patas: 31.49, // Patas
  medula: 32.87, // médula
  corazon: 34.69, // corazón
  cerebro: 35.34, // cerebro
  cicatriz: 36.51, // cicatriz
  eso: 37.60, // eso
  fin: 39.27, // FIN
};

const ROSA = "#F8A8C0";
const AGUA = "#2A5A6A";

const Ajolote: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly op?: number; readonly branquias?: number }> = ({ x, y, s = 1, t, op = 1, branquias = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d={`M 120 0 Q 220 ${-20 + 15 * Math.sin(t * 3)} 300 ${10 * Math.sin(t * 3)} Q 220 30 120 20 Z`} fill={ROSA} opacity={0.85} />
    <ellipse cx={30} cy={10} rx={130} ry={45} fill={ROSA} />
    <ellipse cx={-120} cy={0} rx={75} ry={60} fill={ROSA} />
    {[-1, 1].map((k) =>
      [0, 1, 2].map((i) => (
        <path key={`${k}${i}`} d={`M -110 ${k * 30} q ${-10 - i * 10} ${k * (50 + i * 10)} ${10 + i * 20} ${k * (80 + i * 10)}`} stroke="#F05A8A" strokeWidth={12} fill="none" strokeLinecap="round" opacity={branquias} />
      )),
    )}
    <circle cx={-150} cy={-14} r={7} fill="#1A1A1A" />
    <circle cx={-150} cy={14} r={7} fill="#1A1A1A" />
    <path d="M -190 10 Q -175 26 -160 14" stroke="#C85A7A" strokeWidth={5} fill="none" />
    {[-20, 80].map((lx) => (
      <path key={lx} d={`M ${lx} 40 l -10 40 M ${lx} -40 l -10 -40`} stroke={ROSA} strokeWidth={14} strokeLinecap="round" />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={AGUA} />
    <Ajolote x={560} y={1030} s={1.5} t={t} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué el ajolote no crece?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.mexicano], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={ROSA} />
    </>
  );
};

// B. Este animal mexicano pasa toda su vida con cara de bebé + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.mexicano, T.salamandra], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={AGUA} />
      <Ajolote x={560} y={1030} s={1.2} t={t} />
      <Texto x={540} y={1340} size={38} color={ROSA} op={aparece(t, T.bebe)}>
        ¡cara de bebé toda la vida!
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.salamandra} texto="lo que puede regenerar: al final" />
    </Lienzo>
  );
};

// C. Una salamandra de los canales de Xochimilco
export const Xochimilco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.salamandra, T.larvas], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={500} fill="#3A7A4A" />
        <rect x={-60} y={1000} width={1200} height={520} fill={AGUA} />
        <g opacity={aparece(t, T.xochimilco)} transform={`translate(${540 + 30 * Math.sin(t * 0.6)} 1000)`}>
          <path d="M -220 0 L 220 0 L 180 60 L -180 60 Z" fill="#E8414F" />
          <rect x={-160} y={-120} width={320} height={120} fill="#F0C040" />
          <path d="M -180 -120 L 0 -170 L 180 -120 Z" fill="#3A8AE8" />
        </g>
        <Tarjeta x={290} y={620} w={500} h={110} op={aparece(t, T.xochimilco - 0.1)}>
          <Texto x={540} y={690} size={46} color={C.yellow}>
            Xochimilco
          </Texto>
        </Tarjeta>
        <Ajolote x={540} y={1300} s={0.6} t={t} />
      </Lienzo>
      <Destello t={t} d={T.xochimilco} x={540} y={680} tam={70} color={C.yellow} />
    </>
  );
};

// D. Las salamandras nacen como larvas con branquias y luego se vuelven adultos que caminan por tierra
export const Metamorfosis: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.larvas, T.nunca], [1, 1.05])}>
      <rect x={-60} y={1000} width={600} height={520} fill={AGUA} />
      <rect x={540} y={1100} width={600} height={420} fill="#6A5A3A" />
      <Ajolote x={280} y={1200} s={0.6} t={t} op={aparece(t, T.larvas)} />
      <Texto x={280} y={1380} size={28} color={C.white} op={aparece(t, T.branquias)}>
        larva con branquias
      </Texto>
      <Flecha x1={460} y1={1150} x2={620} y2={1080} color={C.white} op={aparece(t, T.tierra - 0.3)} />
      <g opacity={aparece(t, T.tierra)}>
        <Ajolote x={820} y={1060} s={0.6} t={0} branquias={0} />
        <Texto x={820} y={1220} size={28} color={C.white}>
          adulto en tierra
        </Texto>
      </g>
    </Lienzo>
  );
};

// E. El ajolote nunca cambia: conserva branquias, aleta y vida en el agua, y aun así se reproduce
export const Nunca: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.nunca, T.hormona], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={AGUA} />
        <Cruz x={540} y={700} s={50} op={aparece(t, T.nunca)} />
        <Texto x={540} y={800} size={34} color={C.white} op={aparece(t, T.nunca)}>
          nunca se transforma
        </Texto>
        <Ajolote x={560} y={1060} s={1.3} t={t} />
        <Texto x={300} y={900} size={28} color="#F05A8A" op={aparece(t, T.plumas)}>
          branquias como plumas
        </Texto>
        <Texto x={860} y={960} size={28} color={ROSA} op={aparece(t, T.aleta)}>
          aleta en la cola
        </Texto>
        <Visto x={540} y={1300} s={40} op={aparece(t, T.reproduce)} />
        <Texto x={540} y={1400} size={32} color="#3DFFA6" op={aparece(t, T.reproduce)}>
          ¡y aun así se reproduce!
        </Texto>
      </Lienzo>
    </>
  );
};

// F. Produce muy poca de la hormona que dispara la transformación
export const Hormona: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.hormona, T.regenera2], [1, 1.05])}>
      <Medidor x={230} y={1000} w={620} valor={0.12 * aparece(t, T.hormona)} color={C.yellow} etiqueta="hormona de la transformación" />
      <Texto x={540} y={1150} size={36} color={C.yellow} op={aparece(t, T.hormona + 0.3)}>
        muy poca
      </Texto>
    </Lienzo>
  );
};

// G. Regenera patas, cola, médula espinal y partes del corazón y del cerebro, sin cicatriz
export const Regenera: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const partes: [string, number][] = [
    ["patas y cola", T.patas],
    ["médula espinal", T.medula],
    ["partes del corazón", T.corazon],
    ["partes del cerebro", T.cerebro],
  ];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.regenera2, T.eso], [1, 1.06])}>
        {partes.map(([txt, d], i) => (
          <g key={txt} opacity={aparece(t, d)}>
            <rect x={160} y={680 + i * 160} width={760} height={120} rx={28} fill={C.card} stroke={ROSA} strokeWidth={4} />
            <Visto x={240} y={740 + i * 160} s={30} />
            <Texto x={300} y={752 + i * 160} size={36} color={C.white} anchor="start">
              {txt}
            </Texto>
          </g>
        ))}
        <Texto x={540} y={1380} size={36} color={ROSA} op={aparece(t, T.cicatriz)}>
          ¡sin dejar cicatriz!
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.cicatriz} x={540} y={1000} r={360} color={ROSA} />
      <Destello t={t} d={T.cerebro} x={240} y={1220} tam={60} color={ROSA} />
    </>
  );
};

// H. Cierre: por eso el ajolote no crece (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
