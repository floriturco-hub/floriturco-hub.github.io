import { interpolate, random } from "remotion";
import { Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/hojaste/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Taza vista de lado, en corte.
export const T = {
  centro: 0.64, // centro
  remueves: 1.70, // Remueves
  paras: 3.28, // paras
  hojitas: 4.12, // hojitas
  bordes: 5.28, // bordes
  juntan: 6.12, // juntan
  fondo: 7.34, // fondo
  y: 8.16, // Y
  final: 8.32, // final
  einstein: 9.68, // Einstein
  girar: 11.30, // girar
  paredes: 13.24, // paredes
  superficie: 14.54, // superficie
  hunde: 15.26, // hunde
  sube: 16.38, // sube
  pero: 17.74, // Pero
  roce: 18.86, // roce
  frena: 19.66, // frena
  debil: 22.14, // débil
  forma: 22.94, // forma
  baja: 24.66, // baja
  avanza: 26.14, // avanza
  subir: 28.40, // subir
  arrastra: 29.72, // arrastra
  hojas: 30.50, // hojas
  en: 31.78, // En
  einstein2: 33.40, // Einstein
  rios: 35.96, // ríos
  curvas: 36.68, // curvas
  fin: 37.06, // FIN
};

const HOJA = "#3E5A1E";
const X0 = 250;
const X1 = 830;
const YS = 800; // superficie en reposo
const YF = 1360; // fondo

// Superficie: hundimiento h (0 = plana, 1 = cóncava)
const superficie = (h: number) => {
  const pts = [];
  for (let i = 0; i <= 24; i++) {
    const x = X0 + ((X1 - X0) * i) / 24;
    const u = (x - 540) / 290;
    pts.push(`${x},${YS + h * (70 - 110 * u * u)}`);
  }
  return pts.join(" L ");
};

const Taza: React.FC<{ readonly h?: number; readonly children?: React.ReactNode }> = ({ h = 0, children }) => (
  <g>
    {/* asa */}
    <path d={`M ${X1 + 20} 880 C 1010 880 1010 1200 ${X1 + 10} 1200`} fill="none" stroke="#E9EEF5" strokeWidth={38} />
    {/* cuerpo */}
    <path d={`M ${X0 - 30} 700 L ${X1 + 30} 700 L ${X1 + 20} 1300 Q ${X1 + 10} ${YF + 30} 760 ${YF + 30} L 320 ${YF + 30} Q ${X0 - 10} ${YF + 30} ${X0 - 20} 1300 Z`} fill="#E9EEF5" />
    {/* líquido en corte */}
    <defs>
      <linearGradient id="teg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#D88A3A" />
        <stop offset="100%" stopColor="#7A3E10" />
      </linearGradient>
      <clipPath id="tazaIn">
        <path d={`M ${X0} 700 L ${X1} 700 L ${X1} 1300 Q ${X1} ${YF} 760 ${YF} L 320 ${YF} Q ${X0} ${YF} ${X0} 1300 Z`} />
      </clipPath>
    </defs>
    <g clipPath="url(#tazaIn)">
      <rect x={X0} y={700} width={X1 - X0} height={YF - 700} fill="#F7F9FC" />
      <path d={`M ${superficie(h)} L ${X1} ${YF + 10} L ${X0} ${YF + 10} Z`} fill="url(#teg)" opacity={0.95} />
      <path d={`M ${superficie(h)}`} fill="none" stroke="#F2B46A" strokeWidth={5} />
      {children}
    </g>
  </g>
);

// Hojitas: de dispersas (k = 0) a juntas en el centro del fondo (k = 1)
const HOJAS = new Array(16).fill(0).map((_, i) => ({ x: X0 + 40 + random(`hx${i}`) * 500, y: 860 + random(`hy${i}`) * 440, r: random(`hr${i}`) * 180 }));
const Hojitas: React.FC<{ readonly k: number; readonly t: number; readonly giro?: number }> = ({ k, t, giro = 0 }) => (
  <g>
    {HOJAS.map((h, i) => {
      const cx = 540 + (i % 2 ? 1 : -1) * (6 + (i % 5) * 9);
      const cy = YF - 14 - (i % 3) * 10;
      const sx = h.x + Math.sin(t * 2 + i) * 50 * giro;
      return (
        <ellipse key={i} cx={sx + (cx - sx) * k} cy={h.y + (cy - h.y) * k} rx={13} ry={6} fill={HOJA} transform={`rotate(${h.r + t * 90 * giro} ${sx + (cx - sx) * k} ${h.y + (cy - h.y) * k})`} />
      );
    })}
  </g>
);

const Cuchara: React.FC<{ readonly t: number; readonly op?: number }> = ({ t, op = 1 }) => {
  const x = 540 + 180 * Math.sin(t * 6);
  return (
    <g opacity={op}>
      <line x1={x + 60} y1={520} x2={x} y2={1180} stroke="#C8CED8" strokeWidth={16} strokeLinecap="round" />
      <ellipse cx={x - 4} cy={1220} rx={34} ry={56} fill="#C8CED8" />
    </g>
  );
};

// Bucle de corriente secundaria (dos celdas simétricas), con trazos que avanzan
const Corriente: React.FC<{ readonly t: number; readonly op?: number }> = ({ t, op = 1 }) => (
  <g opacity={op} filter="url(#brillo)">
    {[-1, 1].map((s) => (
      <path
        key={s}
        d={`M ${540 + s * 250} 900 L ${540 + s * 250} 1280 Q ${540 + s * 250} 1320 ${540 + s * 210} 1320 L ${540 + s * 40} 1320 Q ${540 + s * 10} 1320 ${540 + s * 10} 1280 L ${540 + s * 10} 960 Q ${540 + s * 10} 900 ${540 + s * 60} 880 L ${540 + s * 200} 870`}
        fill="none"
        stroke={C.cyan}
        strokeWidth={7}
        strokeDasharray="26 18"
        strokeDashoffset={-t * 90}
        strokeLinecap="round"
      />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Taza h={0.5}>
      <Hojitas k={1} t={t} />
    </Taza>
    <circle cx={540} cy={YF - 20} r={60} fill="none" stroke={C.yellow} strokeWidth={6} opacity={q} filter="url(#brillo)" />
    <Texto x={540} y={620} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué van al centro?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.remueves], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Remueves el té; al parar, las hojitas no van a los bordes: se juntan en el centro del fondo
export const Remover: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.paras + 0.3, T.fondo], [0, 1], clamp);
  const giro = interpolate(t, [T.remueves, T.paras + 0.5], [1, 0.3], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.remueves, T.y], [1, 1.05])}>
        <Taza h={interpolate(t, [T.remueves, T.paras, T.fondo], [0.2, 0.8, 0.5], clamp)}>
          <Hojitas k={k} t={t} giro={giro} />
          <Cuchara t={t} op={interpolate(t, [T.paras - 0.2, T.paras + 0.3], [1, 0], clamp)} />
        </Taza>
        <g opacity={aparece(t, T.bordes)}>
          <Flecha x1={430} y1={1100} x2={300} y2={1100} color={C.red} grosor={6} op={0.8} />
          <Flecha x1={650} y1={1100} x2={780} y2={1100} color={C.red} grosor={6} op={0.8} />
          <line x1={330} y1={1060} x2={400} y2={1140} stroke={C.red} strokeWidth={8} />
          <line x1={680} y1={1060} x2={750} y2={1140} stroke={C.red} strokeWidth={8} />
        </g>
        <circle cx={540} cy={YF - 20} r={60} fill="none" stroke={C.yellow} strokeWidth={6} opacity={aparece(t, T.juntan)} filter="url(#brillo)" />
        <Texto x={540} y={620} size={40} color={C.yellow} op={aparece(t, T.juntan)}>
          ¡en el centro del fondo!
        </Texto>
      </Lienzo>
    </>
  );
};

// C. Bucle abierto: lo que explicó Einstein con esto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.y, T.girar], [1, 1.05])}>
        <Taza h={0.5}>
          <Hojitas k={1} t={t} />
        </Taza>
        <BucleAbierto t={t} d={T.final} hasta={T.girar} texto="lo que explicó Einstein: al final" />
        <Texto x={540} y={600} size={56} color={C.white} op={aparece(t, T.einstein)}>
          Einstein
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Al girar, el agua se empuja hacia las paredes: se hunde en el centro y sube en los bordes
export const Paredes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const h = interpolate(t, [T.superficie, T.sube + 0.4], [0.2, 1.2], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.girar, T.pero], [1, 1.05])}>
        <Taza h={h}>
          <Hojitas k={0.3} t={t} giro={0.6} />
        </Taza>
        <g opacity={aparece(t, T.girar)}>
          {[880, 1000, 1120].map((y) => (
            <g key={y}>
              <Flecha x1={470} y1={y} x2={320} y2={y} color="#FFF2D0" grosor={7} />
              <Flecha x1={610} y1={y} x2={760} y2={y} color="#FFF2D0" grosor={7} />
            </g>
          ))}
        </g>
        <Texto x={540} y={620} size={40} color={C.orange} op={aparece(t, T.paredes)}>
          el agua empuja a las paredes
        </Texto>
        <Texto x={540} y={1460} size={36} color={C.white} op={aparece(t, T.hunde)}>
          se hunde en el centro, sube en los bordes
        </Texto>
      </Lienzo>
    </>
  );
};

// E. En el fondo, el roce con la taza frena el agua: ahí el empuje es más débil
export const Fondo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const roce = aparece(t, T.roce);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pero, T.forma], [1, 1.05])}>
        <Taza h={1.2}>
          {[880, 1000, 1120, 1280].map((y, i) => {
            const l = i === 3 ? 150 - 90 * aparece(t, T.debil - 0.4) : 150;
            return (
              <g key={y}>
                <Flecha x1={470} y1={y} x2={470 - l} y2={y} color={i === 3 ? C.red : "#FFF2D0"} grosor={7} op={i === 3 ? roce : 0.5} />
                <Flecha x1={610} y1={y} x2={610 + l} y2={y} color={i === 3 ? C.red : "#FFF2D0"} grosor={7} op={i === 3 ? roce : 0.5} />
              </g>
            );
          })}
          <Particulas t={t} d={T.roce} x={540} y={YF - 6} n={36} semilla="roce" angulo={-90} apertura={160} velocidad={160} gravedad={0} vida={0.8} duracion={2.6} colores={["#FFD27A", "#FFFFFF"]} tam={4} />
        </Taza>
        <Texto x={540} y={620} size={40} color={C.red} op={aparece(t, T.roce)}>
          roce con la taza: frena
        </Texto>
        <Texto x={540} y={1460} size={36} color={C.white} op={aparece(t, T.debil)}>
          en el fondo, el empuje es más débil
        </Texto>
      </Lienzo>
    </>
  );
};

// F. Se forma una corriente: baja por los bordes, va al centro por el fondo y sube; arrastra las hojas
export const Corrientes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.avanza, T.hojas + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.forma, T.en], [1, 1.05])}>
        <Taza h={1}>
          <Corriente t={t} op={aparece(t, T.forma)} />
          <Hojitas k={k} t={t} giro={0.2 * (1 - k)} />
        </Taza>
        <Texto x={540} y={600} size={40} color={C.cyan} op={aparece(t, T.forma)}>
          se forma una corriente
        </Texto>
        <Texto x={180} y={1050} size={30} color={C.cyan} op={aparece(t, T.baja)}>
          baja
        </Texto>
        <Texto x={540} y={1450} size={32} color={C.cyan} op={aparece(t, T.avanza)}>
          → centro ←
        </Texto>
        <Texto x={540} y={760} size={30} color={C.cyan} op={aparece(t, T.subir)}>
          sube
        </Texto>
        <circle cx={540} cy={YF - 20} r={60} fill="none" stroke={C.yellow} strokeWidth={6} opacity={aparece(t, T.arrastra)} filter="url(#brillo)" />
      </Lienzo>
      <Onda t={t} d={T.hojas + 0.4} x={540} y={YF - 20} r={160} color={C.yellow} />
    </>
  );
};

// G. En 1926 Einstein usó la idea para explicar por qué los ríos forman curvas
export const Rios: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = interpolate(t, [T.einstein2, T.curvas], [0, 1], clamp);
  const amp = 120 + 140 * p;
  const pts = new Array(41).fill(0).map((_, i) => {
    const y = 790 + i * 15;
    return `${540 + amp * Math.sin((i / 40) * Math.PI * 3)},${y}`;
  });
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.en, T.fin + 0.5], [1, 1.08])}>
        <rect x={-60} y={740} width={1200} height={700} rx={30} fill="#3B6E2E" />
        <polyline points={pts.join(" ")} fill="none" stroke="#C8B48A" strokeWidth={130} strokeLinecap="round" strokeLinejoin="round" />
        <polyline points={pts.join(" ")} fill="none" stroke="#3A8FD8" strokeWidth={100} strokeLinecap="round" strokeLinejoin="round" />
        <polyline points={pts.join(" ")} fill="none" stroke="#BFE8FF" strokeWidth={4} strokeDasharray="20 30" strokeDashoffset={-t * 80} opacity={0.8} />
        <Cifra x={540} y={620} texto="1926" sub="Einstein" op={aparece(t, T.en)} color={C.yellow} w={380} />
        <g opacity={aparece(t, T.rios)}>
          <Flecha x1={540 + amp - 60} y1={940} x2={540 + amp + 50} y2={940} color={C.red} grosor={6} />
          <Texto x={540} y={1470} size={36} color={C.white}>
            la misma corriente curva los ríos
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};
