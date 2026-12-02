import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas, Rayos } from "../components/Efectos";
import { BucleAbierto, Cifra, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/moneda51/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Moneda genérica: estrella de un lado, «1» del otro.
export const T = {
  justa: 1.18, // justa
  siempre: 2.04, // Siempre
  final: 4.72, // final
  favor: 6.46, // favor
  en: 7.46, // En
  investigadores: 9.24, // investigadores
  monedas: 10.28, // monedas
  veces: 12.44, // veces
  y: 12.74, // y
  lado: 16.00, // lado
  empezo: 16.60, // empezó
  veces2: 19.26, // veces
  razon: 20.24, // razón
  pulgar: 21.92, // pulgar
  rueda: 23.64, // rueda
  bambolea: 24.86, // bambolea
  tiempo: 26.60, // tiempo
  arriba: 27.92, // arriba
  estudio: 28.80, // estudio
  premio: 29.64, // premio
  truco: 32.26, // truco
  elegir: 33.42, // elegir
  fijate: 34.08, // fíjate
  lanzamiento: 35.98, // lanzamiento
  pide: 36.86, // pide
  fin: 37.70, // FIN
};

const ORO = "#F2C230";
const PLATA = "#C8D2E4";

// Moneda: giro = ángulo del volteo (rad); inc = inclinación del canto (grados)
const Moneda: React.FC<{ readonly x: number; readonly y: number; readonly r?: number; readonly giro?: number; readonly inc?: number }> = ({ x, y, r = 110, giro = 0, inc = 0 }) => {
  const c = Math.cos(giro);
  const cara = c >= 0;
  const ry = Math.max(0.06, Math.abs(c));
  return (
    <g transform={`translate(${x} ${y}) rotate(${inc})`}>
      <ellipse cx={0} cy={r * 0.08 * (1 - ry)} rx={r} ry={r * ry + 6} fill="#9A7A20" />
      <g transform={`scale(1 ${ry})`}>
        <circle r={r} fill={cara ? ORO : PLATA} />
        <circle r={r * 0.82} fill="none" stroke={cara ? "#C99A20" : "#8A94A8"} strokeWidth={r * 0.06} />
        {cara ? (
          <path d={`M 0 ${-r * 0.5} L ${r * 0.14} ${-r * 0.16} L ${r * 0.48} ${-r * 0.15} L ${r * 0.2} ${r * 0.08} L ${r * 0.3} ${r * 0.44} L 0 ${r * 0.24} L ${-r * 0.3} ${r * 0.44} L ${-r * 0.2} ${r * 0.08} L ${-r * 0.48} ${-r * 0.15} L ${-r * 0.14} ${-r * 0.16} Z`} fill="#C99A20" />
        ) : (
          <text x={0} y={r * 0.32} textAnchor="middle" fontSize={r * 0.95} fontWeight={800} fill="#6A7488" fontFamily="sans-serif">
            1
          </text>
        )}
      </g>
    </g>
  );
};

const Pulgar: React.FC<{ readonly x: number; readonly y: number; readonly arriba?: number }> = ({ x, y, arriba = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M -160 140 Q -170 40 -80 20 L 60 20 Q 120 20 120 80 L 120 160 Z" fill="#E8B48E" />
    <g transform={`rotate(${-30 * arriba} 40 30)`}>
      <rect x={20} y={-60} width={60} height={110} rx={30} fill="#E8B48E" />
      <rect x={30} y={-56} width={40} height={36} rx={14} fill="#F6D6C0" />
    </g>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => {
  const u = (t % 1.6) / 1.6;
  return (
    <>
      <Pulgar x={500} y={1300} arriba={u < 0.1 ? 1 : 0} />
      <Moneda x={560} y={1220 - 520 * Math.sin(u * Math.PI)} giro={t * 14} r={100} />
      <Texto x={850} y={700} size={150} color={C.yellow} op={q}>
        ?
      </Texto>
    </>
  );
};

// A. Gancho: ¿una moneda al aire es justa?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.siempre], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Siempre decimos 50 y 50 + bucle abierto (cómo usarla a tu favor)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.siempre, T.en], [1, 1.05])}>
        <Moneda x={330} y={950} giro={0} r={130} />
        <Moneda x={750} y={950} giro={Math.PI} r={130} />
        <g opacity={aparece(t, T.siempre + 0.6)}>
          <rect x={140} y={1180} width={400} height={70} rx={35} fill={ORO} />
          <rect x={540} y={1180} width={400} height={70} rx={35} fill={PLATA} />
          <Texto x={340} y={1228} size={44} color="#5A4010">
            50 %
          </Texto>
          <Texto x={740} y={1228} size={44} color="#3A4458">
            50 %
          </Texto>
        </g>
        <BucleAbierto t={t} d={T.final} hasta={T.en} texto="cómo usarla a tu favor: al final" />
      </Lienzo>
    </>
  );
};

// C. En 2023 un grupo lanzó monedas más de 350.000 veces
export const Estudio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const n = Math.round(interpolate(t, [T.monedas, T.veces + 0.3], [0, 350757], clamp));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.en, T.y], [1, 1.05])}>
        <Cifra x={540} y={640} texto="2023" sub="investigadores" op={aparece(t, T.en)} color={C.yellow} w={420} />
        {new Array(18).fill(0).map((_, i) => {
          const u = ((t * 0.9 + random(`m${i}`)) % 1);
          return (
            <g key={i} opacity={aparece(t, T.investigadores + i * 0.05)}>
              <Moneda x={120 + (i % 6) * 168} y={1080 + Math.floor(i / 6) * 120 - 120 * Math.sin(u * Math.PI)} giro={t * 12 + i} r={40} />
            </g>
          );
        })}
        <Texto x={540} y={1460} size={64} color={C.white} op={aparece(t, T.monedas)}>
          {`${n.toLocaleString("es-ES")} lanzamientos`}
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Cae un poquito más del lado con el que empezó: el 50,8 % de las veces
export const Resultado: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.empezo, T.veces2], [0.5, 0.508], clamp);
  const w = 800;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.y, T.razon], [1, 1.06])}>
        <Texto x={540} y={600} size={40} color={C.white} op={aparece(t, T.lado)}>
          cae más del lado con el que empezó
        </Texto>
        <Moneda x={540} y={880} giro={0} r={150} />
        <g opacity={aparece(t, T.empezo)}>
          <rect x={140} y={1150} width={w} height={90} rx={45} fill={PLATA} />
          <rect x={140} y={1150} width={w * (0.5 + (k - 0.5) * 12)} height={90} rx={45} fill={ORO} />
          <line x1={540} y1={1130} x2={540} y2={1260} stroke={C.white} strokeWidth={4} strokeDasharray="8 8" />
          <Texto x={300} y={1210} size={44} color="#5A4010">
            inicial
          </Texto>
        </g>
        <Cifra x={540} y={1420} texto="50,8 %" op={aparece(t, T.veces2 - 0.6)} color={C.yellow} w={420} />
      </Lienzo>
      <Destello t={t} d={T.veces2 - 0.6} x={720} y={1330} tam={100} color={C.yellow} />
    </>
  );
};

// E. Con el pulgar no gira limpia como una rueda: se bambolea y pasa más tiempo con la cara inicial arriba
export const Bambolea: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const bam = aparece(t, T.bambolea);
  const giro = t * 9 + bam * 0.5 * Math.sin(t * 9);
  const inc = bam * 28 * Math.sin(t * 2.2);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.razon, T.estudio], [1, 1.05])}>
        <Pulgar x={500} y={1350} arriba={aparece(t, T.pulgar)} />
        <g opacity={aparece(t, T.pulgar)}>
          <Moneda x={560} y={900} giro={giro} inc={inc} r={150} />
        </g>
        {/* rueda ideal tachada */}
        <Texto x={540} y={600} size={40} color={C.grey} op={aparece(t, T.rueda) * (1 - bam)}>
          ¿gira limpia como una rueda? no
        </Texto>
        <Texto x={540} y={600} size={44} color={C.orange} op={bam}>
          se bambolea
        </Texto>
        <g opacity={aparece(t, T.tiempo)}>
          <rect x={140} y={1150} width={800} height={50} rx={25} fill={PLATA} />
          <rect x={140} y={1150} width={430} height={50} rx={25} fill={ORO} />
          <Texto x={540} y={1260} size={34} color={C.white}>
            más tiempo con la cara inicial arriba
          </Texto>
        </g>
      </Lienzo>
      <Onda t={t} d={T.bambolea} x={560} y={900} r={260} color={C.orange} />
    </>
  );
};

// F. El estudio ganó un premio Ig Nobel en 2024
export const IgNobel: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.estudio, T.truco], [1, 1.06])}>
        <Rayos id="rig" x={540} y={950} t={t} largo={700} op={0.3 * aparece(t, T.premio)} />
        <g opacity={aparece(t, T.premio - 0.2)}>
          <path d="M 400 760 L 680 760 Q 680 980 540 1020 Q 400 980 400 760 Z" fill={ORO} />
          <path d="M 400 790 Q 320 800 340 880 Q 360 940 420 930" stroke={ORO} strokeWidth={20} fill="none" />
          <path d="M 680 790 Q 760 800 740 880 Q 720 940 660 930" stroke={ORO} strokeWidth={20} fill="none" />
          <rect x={515} y={1020} width={50} height={90} fill="#C99A20" />
          <rect x={430} y={1110} width={220} height={60} rx={12} fill="#5A4010" />
          <Moneda x={540} y={870} r={60} />
        </g>
        <Texto x={540} y={1290} size={64} color={C.yellow} op={aparece(t, T.premio)}>
          Ig Nobel 2024
        </Texto>
        <Particulas t={t} d={T.premio} x={540} y={850} n={50} semilla="ig" velocidad={520} gravedad={500} vida={1.2} duracion={0.2} colores={[ORO, "#FFFFFF", C.cyan]} />
      </Lienzo>
    </>
  );
};

// G. El truco: fíjate cómo está la moneda antes del lanzamiento y pide ese lado
export const Truco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.truco, T.fin + 0.5], [1, 1.1])}>
        <Pulgar x={500} y={1300} />
        <Moneda x={560} y={1230} giro={0} inc={0} r={90} />
        <g opacity={aparece(t, T.fijate)}>
          <circle cx={560} cy={1230} r={130} fill="none" stroke={C.cyan} strokeWidth={8} strokeDasharray="20 12" filter="url(#brillo)" />
          <Texto x={540} y={1060} size={40} color={C.cyan}>
            fíjate cómo empieza
          </Texto>
        </g>
        <g opacity={aparece(t, T.pide)}>
          <Moneda x={540} y={720} giro={0} r={90} />
          <Visto x={700} y={720} s={60} />
          <Texto x={540} y={870} size={48} color={C.yellow}>
            ¡pide ese lado!
          </Texto>
        </g>
        <Texto x={540} y={600} size={40} color={C.white} op={aparece(t, T.elegir) * (1 - aparece(t, T.pide - 0.3))}>
          si te dejan elegir...
        </Texto>
      </Lienzo>
    </>
  );
};
