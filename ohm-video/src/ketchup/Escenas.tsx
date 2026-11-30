import { interpolate } from "remotion";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/ketchup/narracion.wav (voz x1,10), sacados con Whisper.
// La franja y 230-330 queda libre para los subtítulos.
export const T = {
  volteas: 1.64, // volteas
  sacudes: 3.08, // sacudes
  nada: 3.94, // nada
  golpe: 6.06, // golpe
  plato: 6.50, // plato
  final: 7.32, // final
  golpear: 8.30, // golpear
  reposo: 9.86, // reposo
  espeso: 11.14, // espeso
  solido: 12.22, // solido
  particulas: 13.10, // part
  traban: 14.30, // traban
  agitas: 15.90, // agitas
  rompe: 17.16, // rompe
  liquido: 18.44, // liquido
  pseudo: 19.82, // pseudo
  pintura: 21.24, // pintura
  moverse: 24.40, // moverse
  repente: 25.96, // repente
  junto: 27.14, // junto
  truco: 28.18, // truco
  suavidad: 29.28, // suavidad
  vidrio: 32.32, // vidrio
  fabricante: 32.88, // fabricante
  cuello: 35.72, // cuello
  inclinada: 36.86, // inclinada
  porEso: 37.80, // por
  fin: 39.06, // FIN
};

const ROJO = "#C8202A";
const VIDRIO = "#DDEEFF";

// Botella de ketchup (r: giro en grados); llena 0..1; tapon: el ketchup atascado en el cuello
const Botella: React.FC<{ readonly x: number; readonly y: number; readonly r?: number; readonly s?: number; readonly llena?: number; readonly marca?: boolean }> = ({ x, y, r = 180, s = 1, llena = 0.8, marca = false }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M -110 -260 Q -120 -320 -60 -330 L 60 -330 Q 120 -320 110 -260 L 110 180 Q 110 220 70 220 L -70 220 Q -110 220 -110 180 Z" fill={VIDRIO} opacity={0.25} stroke={VIDRIO} strokeWidth={6} />
    <path d={`M -100 ${210 - 420 * llena} L 100 ${210 - 420 * llena} L 100 180 Q 100 210 70 210 L -70 210 Q -100 210 -100 180 Z`} fill={ROJO} />
    <rect x={-40} y={220} width={80} height={110} fill={VIDRIO} opacity={0.25} stroke={VIDRIO} strokeWidth={6} />
    <rect x={-46} y={320} width={92} height={50} rx={10} fill="#E8E6F0" />
    {marca ? (
      <g transform="translate(0 270) rotate(180)">
        <rect x={-36} y={-22} width={72} height={44} rx={8} fill="#F4F0E6" />
        <Texto x={0} y={12} size={30} color={ROJO}>
          57
        </Texto>
      </g>
    ) : null}
  </g>
);

const Plato: React.FC<{ readonly charco: number }> = ({ charco }) => (
  <g>
    <ellipse cx={540} cy={1400} rx={330} ry={70} fill="#E8E6F0" />
    <ellipse cx={540} cy={1390} rx={250} ry={48} fill="#F8F8FA" />
    {charco > 0 ? <ellipse cx={540} cy={1385} rx={200 * charco} ry={40 * charco} fill={ROJO} /> : null}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Botella x={540} y={820} r={180 + 6 * Math.sin(t * 8)} />
    <Plato charco={0} />
    <Texto x={880} y={600} size={130} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué el ketchup no sale?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.volteas], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Volteas, sacudes, nada... y de pronto sale todo de golpe + bucle
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sac = t > T.sacudes && t < T.golpe ? 14 * Math.sin(t * 14) : 0;
  const charco = interpolate(t, [T.golpe, T.golpe + 0.3], [0, 1.3], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.volteas, T.reposo], [1, 1.04])}>
        <Botella x={540} y={820} r={180 + sac} llena={0.8 - 0.4 * (charco / 1.3)} />
        {t > T.golpe && t < T.golpe + 0.4 ? <rect x={520} y={1100} width={40} height={260} fill={ROJO} /> : null}
        <Plato charco={charco} />
        <Texto x={540} y={1520} size={40} color={C.orange} op={aparece(t, T.golpe)}>
          ¡todo de golpe!
        </Texto>
        <g opacity={aparece(t, T.final)}>
          <Texto x={540} y={470} color={C.white} size={34}>
            dónde golpear la botella: al final
          </Texto>
          <rect x={290} y={495} width={500} height={16} rx={8} fill="#2A2440" />
          <rect x={290} y={495} width={500 * interpolate(t, [T.final, T.reposo], [0, 1], clamp)} height={16} rx={8} fill={C.yellow} />
        </g>
      </Lienzo>
      <Flash t={t} d={T.golpe} color={ROJO} />
    </>
  );
};

// C. En reposo es casi un sólido: las partículas se traban. Al agitarlo la red se rompe y se vuelve líquido (pseudoplástico)
export const Red: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const rota = interpolate(t, [T.rompe, T.rompe + 0.8], [0, 1], clamp);
  const pts = new Array(20).fill(0).map((_, k) => {
    const gx = 240 + (k % 5) * 150;
    const gy = 760 + Math.floor(k / 5) * 160;
    const dx = rota * (80 * Math.sin(t * 2 + k) + ((t * 120 + k * 50) % 300) - 150);
    return [gx + dx, gy + rota * 30 * Math.cos(t * 3 + k)];
  });
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.reposo, T.moverse], [1, 1.04])}>
        <rect x={140} y={680} width={800} height={720} rx={30} fill="#3A0A0E" />
        {pts.map(([x, y], k) =>
          k % 5 < 4 && rota < 1 ? <line key={`h${k}`} x1={x} y1={y} x2={pts[k + 1][0]} y2={pts[k + 1][1]} stroke="#F08080" strokeWidth={5} opacity={(1 - rota) * aparece(t, T.traban)} /> : null,
        )}
        {pts.map(([x, y], k) =>
          k < 15 && rota < 1 ? <line key={`v${k}`} x1={x} y1={y} x2={pts[k + 5][0]} y2={pts[k + 5][1]} stroke="#F08080" strokeWidth={5} opacity={(1 - rota) * aparece(t, T.traban)} /> : null,
        )}
        {pts.map(([x, y], k) => (
          <circle key={k} cx={x} cy={y} r={30} fill={ROJO} />
        ))}
        <Texto x={540} y={620} size={40} color={C.white} op={aparece(t, T.reposo) * (1 - aparece(t, T.agitas))}>
          en reposo: casi un sólido
        </Texto>
        <Texto x={540} y={620} size={40} color={C.yellow} op={aparece(t, T.agitas)}>
          al agitarlo: la red se rompe
        </Texto>
        <Texto x={540} y={1480} size={38} color={C.yellow} op={aparece(t, T.pseudo)}>
          fluido pseudoplástico
        </Texto>
      </Lienzo>
      <Flash t={t} d={T.rompe} color={C.yellow} />
    </>
  );
};

// D. Cuando empieza a moverse, se vuelve líquido de repente y cae todo junto
export const Cae: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cae = interpolate(t, [T.repente, T.repente + 0.5], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.moverse, T.truco], [1, 1.04])}>
        <g transform="translate(540 800)">
          <rect x={-60} y={-260} width={120} height={360} fill={VIDRIO} opacity={0.25} stroke={VIDRIO} strokeWidth={6} />
          <rect x={-54} y={-250 + 300 * cae} width={108} height={300 - 200 * cae} fill={ROJO} />
        </g>
        {cae > 0 ? <ellipse cx={540} cy={1385} rx={60 + 200 * cae} ry={14 + 34 * cae} fill={ROJO} /> : null}
        <ellipse cx={540} cy={1400} rx={330} ry={70} fill="#E8E6F0" opacity={0.6} />
        <Texto x={540} y={620} size={40} color={C.white} op={aparece(t, T.moverse)}>
          empieza a moverse...
        </Texto>
        <Texto x={540} y={1500} size={42} color={C.orange} op={aparece(t, T.repente)}>
          ...y cae todo junto
        </Texto>
      </Lienzo>
      <Flash t={t} d={T.repente} color={ROJO} />
    </>
  );
};

// E. El truco: golpear con suavidad; en las de vidrio, en el 57 del cuello, con la botella inclinada
export const Truco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const incl = interpolate(t, [T.inclinada, T.inclinada + 0.6], [180, 135], clamp);
  const toque = Math.max(0, Math.sin(t * 7)) * aparece(t, T.suavidad);
  const fluye = aparece(t, T.inclinada);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.truco, T.porEso], [1, 1.04])}>
        <Botella x={560} y={860} r={incl} marca={t >= T.cuello} />
        <g transform={`translate(${380 - 20 * toque} ${1010})`} opacity={aparece(t, T.suavidad)}>
          <rect x={-140} y={-24} width={140} height={48} rx={24} fill="#E8B48A" />
        </g>
        {fluye > 0 ? <path d={`M 700 1110 Q 690 ${1250} 640 1370`} stroke={ROJO} strokeWidth={22} fill="none" opacity={fluye} /> : null}
        <Plato charco={fluye * 0.7} />
        <Texto x={540} y={620} size={40} color={C.white} op={aparece(t, T.truco)}>
          el truco: golpes suaves
        </Texto>
        <Texto x={540} y={700} size={38} color={C.yellow} op={aparece(t, T.cuello)}>
          en el «57» del cuello
        </Texto>
      </Lienzo>
      <Flash t={t} d={T.cuello} color={C.yellow} />
    </>
  );
};

// F. Cierre: vuelve a la imagen del inicio (bucle)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [T.fin, T.fin + 0.4], [1, 0], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.porEso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={q} />
    </Lienzo>
  );
};
