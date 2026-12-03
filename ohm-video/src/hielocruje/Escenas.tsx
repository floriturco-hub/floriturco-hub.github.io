import { interpolate } from "remotion";
import { Destello, Onda, sacudida } from "../components/Efectos";
import { BucleAbierto, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/hielocruje/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Choque térmico: la capa exterior se calienta y dilata mientras el núcleo sigue a −18 °C;
// las tensiones superan la resistencia del hielo y se fractura. En lagos helados, la dispersión hace llegar antes los agudos.
export const T = {
  cubo: 2.11, // cubo
  final: 5.53, // final
  dieciocho: 11.13, // dieciocho
  superficie: 14.04, // superficie
  dilata: 15.93, // dilata
  centro: 16.87, // centro
  tensiones: 19.42, // tensiones
  chasquido: 22.36, // chasquido
  burbujas: 23.31, // burbujas
  yp: 26.84, // ¿Y
  agrieta: 28.95, // agrieta
  agudos: 32.00, // agudos
  laser: 35.27, // láser
  eso: 36.80, // eso
  fin: 38.18, // FIN
};

const FONDO = "#1A2238";
const HIELO = "#CFEAF8";

// Cubo de hielo; `grietas` 0..1
const Cubo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly grietas?: number; readonly calor?: number }> = ({ x, y, s = 1, grietas = 0, calor = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-120} y={-120} width={240} height={240} rx={30} fill={HIELO} fillOpacity={0.8} stroke="#FFFFFF" strokeWidth={4} />
    <rect x={-120} y={-120} width={240} height={240} rx={30} fill="none" stroke={C.orange} strokeWidth={22 * calor} opacity={0.6} />
    <rect x={-50} y={-50} width={100} height={100} rx={16} fill="#8AC8F0" opacity={0.6 * calor} />
    {[[30, -40, 6], [-50, 30, 5], [10, 50, 4], [-20, -70, 4]].map(([cx, cy, r], i) => (
      <circle key={i} cx={cx} cy={cy} r={r} fill="#FFFFFF" />
    ))}
    <path d="M -120 -20 L -40 10 L 10 -30 L 60 20 L 120 0 M 10 -30 L 30 -120 M -40 10 L -60 120" stroke="#FFFFFF" strokeWidth={4} fill="none" opacity={grietas} />
  </g>
);

const Vaso: React.FC<{ readonly t: number; readonly cubo?: number }> = ({ t, cubo = 1 }) => (
  <g>
    <rect x={330} y={960} width={420} height={460} fill="#C8803A" opacity={0.6} />
    <path d="M 320 800 L 340 1430 L 740 1430 L 760 800" stroke="#E8F0F8" strokeWidth={8} fill="none" />
    <g opacity={cubo}>
      <Cubo x={540} y={980 + 6 * Math.sin(t * 2)} s={0.7} grietas={1} />
    </g>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => {
  const sk = sacudida(t, 0.6, 12, 0.4);
  return (
    <>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <g transform={`translate(${sk.dx} ${sk.dy})`}>
        <Vaso t={t} />
      </g>
      <Texto x={840} y={760} size={120} color={C.yellow} op={q}>
        ?
      </Texto>
    </>
  );
};

// A. Gancho: ¿por qué cruje este hielo?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.cubo], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Echas un cubo y suena como si se rompiera + bucle abierto (lagos que suenan como láseres)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.cubo, T.dieciocho], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Vaso t={t} cubo={0} />
      <g transform={`translate(0 ${interpolate(t, [T.cubo, T.cubo + 0.8], [-300, 0], clamp)})`}>
        <Cubo x={540} y={980} s={0.7} grietas={aparece(t, T.cubo + 1.2)} />
      </g>
      <Texto x={540} y={760} size={60} color={C.white} op={aparece(t, T.cubo + 1.2) * (1 - aparece(t, T.final - 0.4))}>
        ¡crac!
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.dieciocho} texto="lagos que suenan como láseres: al final" />
    </Lienzo>
  );
};

// C. Sale a −18 °C; en el líquido la superficie se calienta y dilata pero el centro sigue helado: tensiones y chasquido
export const Tension: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const calor = aparece(t, T.superficie);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.dieciocho, T.burbujas], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Cubo x={540} y={1080} s={1.8 + 0.05 * aparece(t, T.dilata)} calor={calor} grietas={aparece(t, T.chasquido)} />
        {t > T.dilata && t < T.chasquido && [0, 1, 2, 3].map((k) => {
          const a = (k / 4) * Math.PI * 2 + Math.PI / 4;
          return <Flecha key={k} x1={540 + Math.cos(a) * 250} y1={1080 + Math.sin(a) * 250} x2={540 + Math.cos(a) * 330} y2={1080 + Math.sin(a) * 330} color={C.orange} op={aparece(t, T.dilata)} />;
        })}
        <Tarjeta x={290} y={760} w={500} h={100} op={aparece(t, T.dieciocho) * (1 - aparece(t, T.superficie))}>
          <Texto x={540} y={826} size={50} color={C.cyan}>
            −18 °C
          </Texto>
        </Tarjeta>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.superficie)}>
          {t < T.centro ? "fuera se calienta y se dilata" : t < T.tensiones ? "el centro sigue helado" : "tensiones... ¡crac!"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.chasquido} x={540} y={1080} tam={150} color={C.white} />
    </>
  );
};

// D. Las burbujas de aire atrapadas lo debilitan y ayudan a que cruja
export const Burbujas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.burbujas, T.yp], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Cubo x={540} y={1080} s={2} grietas={1} />
      {[[480, 1000], [620, 1120], [520, 1180]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={40} fill="none" stroke={C.yellow} strokeWidth={5} opacity={aparece(t, T.burbujas + i * 0.3)} />
      ))}
      <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.burbujas)}>
        burbujas que lo debilitan
      </Texto>
    </Lienzo>
  );
};

// E. ¿Y los lagos? El sonido viaja por la capa de hielo y los agudos llegan antes que los graves: suena como un láser
export const Lago: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = interpolate(t, [T.agrieta, T.agrieta + 2.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#0E1E38" />
        <rect x={-60} y={1060} width={1200} height={60} fill={HIELO} opacity={0.8} />
        <rect x={-60} y={1120} width={1200} height={400} fill="#1A3A6A" />
        <path d="M 120 1060 l 20 30 l -10 30" stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={aparece(t, T.agrieta)} />
        {t > T.agrieta && (
          <>
            <path d={`M 140 1000 ${Array.from({ length: 12 }, (_, i) => `q 15 ${i % 2 ? 20 : -20} 30 0`).join(" ")}`} stroke={C.cyan} strokeWidth={5} fill="none" transform={`translate(${p * 700} 0)`} />
            <path d={`M 140 940 ${Array.from({ length: 5 }, (_, i) => `q 40 ${i % 2 ? 40 : -40} 80 0`).join(" ")}`} stroke={C.purple} strokeWidth={8} fill="none" transform={`translate(${p * 420} 0)`} opacity={aparece(t, T.agudos)} />
          </>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.agrieta ? "¿y los lagos?" : t < T.agudos ? "el hielo de un lago se agrieta" : "los agudos llegan antes"}
        </Texto>
        <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.laser - 0.6)}>
          <Texto x={540} y={1446} size={44} color={C.cyan}>
            ¡piu piu! como un láser
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.agrieta} x={130} y={1090} r={260} color={C.cyan} />
    </>
  );
};

// F. Cierre: por eso cruje este hielo (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
