import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/hieloseco/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). CO₂ sólido a −78 °C; punto triple a 5,1 atm.
export const T = {
  humea: 0.92, // humea
  metes: 1.86, // metes
  niebla: 3.08, // niebla
  borde: 4.50, // borde
  final: 5.74, // final
  dioxido: 10.24, // dióxido
  refrescos: 12.88, // refrescos
  grados: 14.16, // grados
  calentarse: 15.82, // calentarse
  directamente: 16.74, // directamente
  frio: 19.94, // frío
  condensa: 23.50, // condensa
  gotitas: 24.10, // gotitas
  niebla2: 26.02, // niebla
  pesa: 27.58, // pesa
  baja: 29.26, // baja
  mesa: 30.62, // mesa
  derrite: 32.38, // derrite
  presion: 35.42, // presión
  eso: 36.58, // eso
  fin: 37.88, // FIN
};

const NIEBLA = "#E9F2FF";

// Vaso con hielo seco y niebla que rebosa; k = intensidad
const Vaso: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly k?: number }> = ({ x, y, t, k = 1 }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M -120 -160 L 120 -160 L 100 160 L -100 160 Z" fill="#3A8FD8" opacity={0.3} />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={-70 + i * 36} y={100 - (i % 2) * 30} width={40} height={40} rx={6} fill="#E9EEF5" opacity={0.9} />
    ))}
    {new Array(14).fill(0).map((_, i) => {
      const u = (t * 0.35 + i / 14) % 1;
      const lado = i % 2 ? 1 : -1;
      const cx = lado * (100 + u * 120 + 20 * Math.sin(t + i));
      const cy = -150 + u * 320;
      return <circle key={i} cx={cx} cy={cy} r={40 + u * 50} fill={NIEBLA} opacity={(1 - u) * 0.55 * k} />;
    })}
    {new Array(6).fill(0).map((_, i) => (
      <circle key={`s${i}`} cx={-80 + i * 32} cy={-170 - 20 * Math.sin(t * 2 + i)} r={46} fill={NIEBLA} opacity={0.6 * k} />
    ))}
    <path d="M -130 -180 L 130 -180 L 105 170 L -105 170 Z" fill="none" stroke="#E9F4FF" strokeWidth={8} opacity={0.8} />
  </g>
);

const Mesa: React.FC = () => <rect x={-60} y={1250} width={1200} height={30} fill="#8A6A4A" />;

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Mesa />
    <Vaso x={480} y={1070} t={t} />
    <Texto x={860} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué este hielo humea?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.metes], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={NIEBLA} />
    </>
  );
};

// B. Niebla blanca que cae por el borde + bucle abierto (nunca líquido)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.metes, T.dioxido], [1, 1.05])}>
        <Mesa />
        <Vaso x={540} y={1070} t={t} k={aparece(t, T.niebla - 0.3)} />
        <Texto x={540} y={1400} size={40} color={NIEBLA} op={aparece(t, T.borde)}>
          cae por el borde
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.dioxido} texto="por qué nunca se vuelve líquido: al final" />
      </Lienzo>
    </>
  );
};

// C. Dióxido de carbono congelado, el gas de los refrescos, a −78 °C
export const Co2: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.dioxido, T.calentarse], [1, 1.05])}>
        <g transform="translate(540 1000) scale(1.5)" opacity={aparece(t, T.dioxido)}>
          <circle cx={-150} cy={0} r={60} fill={C.red} />
          <circle cx={0} cy={0} r={70} fill="#3A3A40" />
          <circle cx={150} cy={0} r={60} fill={C.red} />
          <Texto x={-150} y={14} size={40} color="#FFFFFF">
            O
          </Texto>
          <Texto x={0} y={14} size={40} color="#FFFFFF">
            C
          </Texto>
          <Texto x={150} y={14} size={40} color="#FFFFFF">
            O
          </Texto>
        </g>
        <Texto x={540} y={1230} size={40} color={C.white} op={aparece(t, T.dioxido)}>
          dióxido de carbono
        </Texto>
        <Texto x={540} y={1290} size={32} color={C.cyan} op={aparece(t, T.refrescos)}>
          el gas de los refrescos
        </Texto>
        <Cifra x={540} y={720} texto="−78 °C" sub="congelado" op={aparece(t, T.grados - 0.3)} color={C.cyan} w={420} />
      </Lienzo>
      <Destello t={t} d={T.grados} x={720} y={660} tam={70} color={C.cyan} />
    </>
  );
};

// D. Al calentarse pasa directamente de sólido a gas
export const Sublima: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.calentarse, T.frio], [1, 1.05])}>
        <rect x={140} y={960} width={180} height={180} rx={20} fill="#E9EEF5" />
        <Texto x={230} y={1210} size={34} color={C.white}>
          sólido
        </Texto>
        <g opacity={0.4}>
          <path d="M 470 1100 Q 540 1060 610 1100 Q 610 1140 540 1150 Q 470 1140 470 1100 Z" fill="#6AB8FF" />
          <Texto x={540} y={1210} size={30} color={C.grey}>
            líquido
          </Texto>
        </g>
        <Cruz x={540} y={1110} s={50} op={aparece(t, T.directamente)} />
        {new Array(8).fill(0).map((_, i) => (
          <circle key={i} cx={780 + random(`gx${i}`) * 160} cy={960 + random(`gy${i}`) * 180 + 10 * Math.sin(t * 3 + i)} r={14} fill={NIEBLA} opacity={0.8} />
        ))}
        <Texto x={860} y={1210} size={34} color={NIEBLA}>
          gas
        </Texto>
        <Flecha x1={330} y1={900} x2={760} y2={900} color={C.yellow} op={aparece(t, T.directamente)} />
        <Texto x={540} y={680} size={40} color={C.yellow} op={aparece(t, T.directamente)}>
          directo de sólido a gas
        </Texto>
      </Lienzo>
    </>
  );
};

// E. El gas frío enfría el aire; el vapor de agua se condensa en gotitas: la niebla
export const Niebla: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cond = interpolate(t, [T.condensa - 0.2, T.gotitas + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.frio, T.pesa], [1, 1.05])}>
        {new Array(30).fill(0).map((_, i) => {
          const x = 200 + random(`nx${i}`) * 680;
          const y = 820 + random(`ny${i}`) * 460;
          return <circle key={i} cx={x} cy={y + 8 * Math.sin(t * 2 + i)} r={6 + 18 * cond} fill={cond > 0.3 ? NIEBLA : "#6AB8FF"} opacity={0.4 + 0.5 * cond} />;
        })}
        <Texto x={540} y={680} size={40} color={C.cyan} op={aparece(t, T.frio)}>
          el gas helado enfría el aire
        </Texto>
        <Texto x={540} y={1420} size={38} color={NIEBLA} op={aparece(t, T.gotitas)}>
          gotitas de agua: la niebla
        </Texto>
      </Lienzo>
    </>
  );
};

// F. El gas pesa más que el aire: la niebla baja y se arrastra por la mesa
export const Baja: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pesa, T.derrite], [1, 1.05])}>
        <Mesa />
        <Vaso x={300} y={1070} t={t} />
        {new Array(10).fill(0).map((_, i) => {
          const u = (t * 0.3 + i / 10) % 1;
          return <ellipse key={i} cx={420 + u * 640} cy={1220 - 10 * Math.sin(u * 6)} rx={60 + u * 60} ry={26} fill={NIEBLA} opacity={(1 - u) * 0.6 * aparece(t, T.baja)} />;
        })}
        <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.pesa)}>
          pesa más que el aire
        </Texto>
        <Texto x={540} y={1400} size={36} color={NIEBLA} op={aparece(t, T.mesa)}>
          se arrastra por la mesa
        </Texto>
      </Lienzo>
    </>
  );
};

// G. Para ser líquido necesita unas cinco veces la presión del aire
export const Presion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const aguja = interpolate(t, [T.presion - 0.2, T.presion + 1], [-120, 60], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.derrite, T.eso], [1, 1.06])}>
        <g transform="translate(540 1060)">
          <circle r={230} fill={C.card} stroke={C.cyan} strokeWidth={10} />
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const a = ((-120 + i * 36) * Math.PI) / 180 - Math.PI / 2;
            return (
              <g key={i}>
                <line x1={Math.cos(a) * 170} y1={Math.sin(a) * 170} x2={Math.cos(a) * 205} y2={Math.sin(a) * 205} stroke={C.white} strokeWidth={6} />
                <Texto x={Math.cos(a) * 130} y={Math.sin(a) * 130 + 12} size={34} color={C.white}>
                  {`${i}`}
                </Texto>
              </g>
            );
          })}
          <line x1={0} y1={0} x2={190 * Math.cos(((aguja - 90) * Math.PI) / 180)} y2={190 * Math.sin(((aguja - 90) * Math.PI) / 180)} stroke={C.red} strokeWidth={12} strokeLinecap="round" />
          <circle r={20} fill={C.red} />
        </g>
        <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.derrite)}>
          ¿por qué nunca se derrite?
        </Texto>
        <Texto x={540} y={1400} size={38} color={C.cyan} op={aparece(t, T.presion)}>
          líquido: ~5 veces la presión del aire
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.presion + 1} x={540} y={1060} r={300} color={C.cyan} />
      <Particulas t={t} d={T.presion + 1} x={540} y={1060} n={20} semilla="pr" velocidad={260} gravedad={0} vida={0.8} duracion={0.2} colores={[C.cyan, NIEBLA]} />
    </>
  );
};

// H. Cierre: por eso este hielo humea (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
