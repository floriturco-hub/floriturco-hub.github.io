import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cocalight/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Latas genéricas, sin marcas.
export const T = {
  flota: 0.82, // flota
  mete: 1.76, // Mete
  light: 4.34, // light
  hunde: 5.52, // hunde
  final: 7.38, // final
  azucar: 8.36, // azúcar
  tamano: 11.26, // tamaño
  gas: 14.40, // gas
  diferencia: 15.42, // diferencia
  disuelto: 16.74, // disuelto
  densa: 20.46, // densa
  hunde2: 21.72, // hunde
  edulcorantes: 23.10, // edulcorantes
  pizca: 25.42, // pizca
  flotar: 29.00, // flotar
  cuanta: 29.36, // Cuánta
  gramos: 32.28, // gramos
  cucharaditas: 33.46, // cucharaditas
  eso: 34.58, // eso
  fin: 35.48, // FIN
};

const ROJA = "#D8342C";
const PLATA = "#C8D2E4";

// Lata genérica; corte = muestra el interior
const Lata: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly color: string; readonly texto: string; readonly r?: number; readonly corte?: number; readonly azucar?: number }> = ({
  x, y, s = 1, color, texto, r = 0, corte = 0, azucar = 0,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-70} y={-120} width={140} height={240} rx={14} fill={color} />
    <ellipse cx={0} cy={-120} rx={70} ry={16} fill="#E9EEF5" />
    <ellipse cx={0} cy={120} rx={70} ry={16} fill={color} />
    <rect x={-70} y={-30} width={140} height={50} fill="#FFFFFF" opacity={0.85} />
    <text x={0} y={5} textAnchor="middle" fontSize={30} fontWeight={800} fill="#2A2F3A" fontFamily="sans-serif">
      {texto}
    </text>
    <rect x={-50} y={-110} width={14} height={220} rx={7} fill="#FFFFFF" opacity={0.3} />
    {corte > 0 ? (
      <g opacity={corte}>
        <rect x={-60} y={-108} width={120} height={220} rx={10} fill="#3A1A10" />
        <rect x={-60} y={-108} width={120} height={36} rx={10} fill="#E9EEF5" opacity={0.6} />
        <Texto x={0} y={-82} size={20} color="#2A2F3A">
          gas
        </Texto>
        {new Array(Math.round(azucar * 9)).fill(0).map((_, i) => (
          <rect key={i} x={-46 + (i % 3) * 34} y={70 - Math.floor(i / 3) * 34} width={26} height={26} rx={4} fill="#FFFFFF" />
        ))}
      </g>
    ) : null}
  </g>
);

// Tanque de agua
const Tanque: React.FC<{ readonly t: number; readonly children?: React.ReactNode }> = ({ t, children }) => (
  <g>
    <rect x={120} y={700} width={840} height={720} rx={30} fill="#3A8FD8" opacity={0.35} stroke="#BFE8FF" strokeWidth={8} />
    <path d={`M 128 ${800 + 6 * Math.sin(t * 2)} Q 540 ${790 - 6 * Math.sin(t * 2)} 952 ${800 + 6 * Math.sin(t * 2)}`} stroke="#BFE8FF" strokeWidth={6} fill="none" />
    {children}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Tanque t={t}>
      <Lata x={360} y={1290} color={ROJA} texto="normal" r={70} />
      <Lata x={720} y={790 + 8 * Math.sin(t * 2)} color={PLATA} texto="light" r={-80} />
    </Tanque>
    <Texto x={540} y={640} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué esta lata flota?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.mete], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.cyan} />
    </>
  );
};

// B. Una normal y una light en agua: una se hunde y la otra flota + bucle abierto (cuánta azúcar)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const baja = interpolate(t, [T.mete, T.hunde + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mete, T.tamano], [1, 1.05])}>
        <Tanque t={t}>
          <Lata x={360} y={640 + 650 * baja} color={ROJA} texto="normal" r={70 * baja} />
          <Lata x={720} y={640 + 150 * Math.min(1, baja * 2) + 8 * Math.sin(t * 2)} color={PLATA} texto="light" r={-80 * baja} />
        </Tanque>
        <BucleAbierto t={t} d={T.final} hasta={T.tamano} texto="cuánta azúcar tiene la normal: al final" />
      </Lienzo>
      <Onda t={t} d={T.hunde} x={360} y={800} r={200} color="#BFE8FF" />
    </>
  );
};

// C. Mismo tamaño, mismo aluminio, un poco de gas arriba
export const Iguales: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.tamano, T.diferencia], [1, 1.05])}>
        <Lata x={340} y={1020} s={1.6} color={ROJA} texto="normal" corte={aparece(t, T.gas - 0.3)} />
        <Lata x={740} y={1020} s={1.6} color={PLATA} texto="light" corte={aparece(t, T.gas - 0.3)} />
        <g opacity={aparece(t, T.tamano)}>
          <line x1={120} y1={810} x2={960} y2={810} stroke={C.cyan} strokeWidth={4} strokeDasharray="12 10" />
          <line x1={120} y1={1230} x2={960} y2={1230} stroke={C.cyan} strokeWidth={4} strokeDasharray="12 10" />
        </g>
        <Texto x={540} y={620} size={44} color={C.white} op={aparece(t, T.tamano)}>
          mismo tamaño, mismo aluminio
        </Texto>
        <Texto x={540} y={1380} size={40} color="#BFE8FF" op={aparece(t, T.gas)}>
          y un poco de gas arriba
        </Texto>
      </Lienzo>
    </>
  );
};

// D. La normal lleva mucha azúcar disuelta: más densa que el agua, se hunde
export const Disuelto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const az = interpolate(t, [T.disuelto, T.densa], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.diferencia, T.edulcorantes], [1, 1.05])}>
        <Lata x={540} y={1000} s={2} color={ROJA} texto="normal" corte={1} azucar={az} />
        <Texto x={540} y={620} size={44} color={C.white} op={aparece(t, T.disuelto)}>
          lo que va disuelto dentro
        </Texto>
        <Texto x={540} y={1340} size={40} color={C.red} op={aparece(t, T.densa)}>
          más densa que el agua
        </Texto>
        <Flecha x1={820} y1={900} x2={820} y2={1150} color={C.red} op={aparece(t, T.hunde2)} />
        <Texto x={820} y={1210} size={34} color={C.red} op={aparece(t, T.hunde2)}>
          se hunde
        </Texto>
      </Lienzo>
    </>
  );
};

// E. La light usa edulcorantes potentes: una pizca; pesa como el agua y el gas la hace flotar
export const Light: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sube = interpolate(t, [T.flotar - 0.4, T.flotar + 0.8], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.edulcorantes, T.cuanta], [1, 1.05])}>
        <Tanque t={t}>
          <Lata x={540} y={1200 - 380 * sube + 6 * Math.sin(t * 2)} s={1.3} color={PLATA} texto="light" />
        </Tanque>
        <Texto x={540} y={620} size={44} color={C.cyan} op={aparece(t, T.edulcorantes)}>
          edulcorantes: basta una pizca
        </Texto>
        <Particulas t={t} d={T.pizca} x={540} y={680} n={10} semilla="piz" angulo={90} apertura={20} velocidad={140} gravedad={300} vida={0.8} duracion={0.3} tam={4} colores={["#FFFFFF"]} brillo={false} />
        <Flecha x1={820} y1={1150} x2={820} y2={900} color={C.cyan} op={aparece(t, T.flotar)} />
      </Lienzo>
    </>
  );
};

// F. La normal lleva casi 40 gramos de azúcar: unas 9 cucharaditas
export const Azucar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const n = Math.min(9, Math.floor(interpolate(t, [T.gramos - 0.2, T.cucharaditas + 0.4], [0, 9.99], clamp)));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cuanta, T.eso], [1, 1.06])}>
        <Lata x={240} y={1100} s={1.3} color={ROJA} texto="normal" />
        {new Array(n).fill(0).map((_, i) => (
          <g key={i} transform={`translate(${520 + (i % 3) * 130} ${1260 - Math.floor(i / 3) * 130})`}>
            <rect x={-55} y={-55} width={110} height={110} rx={12} fill="#FFFFFF" />
            <rect x={-55} y={-55} width={110} height={30} rx={12} fill="#E9EEF5" />
          </g>
        ))}
        <Cifra x={540} y={720} texto="≈ 40 g" sub="unas 9 cucharaditas" op={aparece(t, T.gramos - 0.3)} color={C.yellow} w={480} />
      </Lienzo>
      <Destello t={t} d={T.cucharaditas} x={780} y={1000} tam={100} color="#FFFFFF" />
    </>
  );
};

// G. Cierre: por eso flota la light (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
