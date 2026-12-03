import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pecassol/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Efélides: zonas con melanocitos que responden a la UV con más melanina, concentrada; se aclaran
// en invierno. Variantes del receptor MC1R se asocian a pelo rojo, piel clara y pecas.
export const T = {
  invierno: 1.96, // invierno
  final: 6.51, // final
  melanocitos: 11.56, // melanocitos
  melanina: 14.33, // melanina
  ultravioleta: 17.45, // ultravioleta
  puntitos: 23.56, // puntitos
  desvanecen: 27.27, // desvanecen
  yp: 28.17, // ¿Y
  gen: 30.47, // gen
  rojo: 33.31, // rojo
  eso: 35.34, // eso
  fin: 37.24, // FIN
};

const FONDO = "#22283A";
const PIEL = "#F4D0B0";

// Cara con pecas; `p` 0..1 intensidad de las pecas; `pelo` color
const Cara: React.FC<{ readonly x: number; readonly y: number; readonly p: number; readonly s?: number; readonly pelo?: string }> = ({ x, y, p, s = 1, pelo = "#6A4A2A" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-150} rx={220} ry={160} fill={pelo} />
    <circle cx={0} cy={0} r={200} fill={PIEL} />
    <circle cx={-70} cy={-30} r={18} fill="#2A1A1A" />
    <circle cx={70} cy={-30} r={18} fill="#2A1A1A" />
    <path d="M -60 80 Q 0 120 60 80" stroke="#B05A4A" strokeWidth={10} fill="none" />
    {Array.from({ length: 22 }, (_, i) => {
      const lado = i % 2 ? 1 : -1;
      const px = lado * (60 + ((i * 37) % 90));
      const py = 10 + ((i * 53) % 70);
      return <circle key={i} cx={px} cy={py} r={6 + (i % 3) * 2} fill="#A86A3A" opacity={p * (0.6 + (i % 4) * 0.1)} />;
    })}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <circle cx={880} cy={780} r={80} fill={C.yellow} />
    <g transform={`rotate(${t * 20} 880 780)`}>
      {Array.from({ length: 8 }, (_, i) => (
        <line key={i} x1={880 + Math.cos((i * Math.PI) / 4) * 100} y1={780 + Math.sin((i * Math.PI) / 4) * 100} x2={880 + Math.cos((i * Math.PI) / 4) * 140} y2={780 + Math.sin((i * Math.PI) / 4) * 140} stroke={C.yellow} strokeWidth={10} />
      ))}
    </g>
    <Cara x={480} y={1120} p={0.6 + 0.4 * Math.sin(t * 2)} s={1.2} />
    <Texto x={200} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué el sol te saca pecas?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.invierno], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. En invierno casi no se notan; llega el verano y aparecen + bucle abierto (los pelirrojos)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const verano = interpolate(t, [T.invierno + 1.8, T.invierno + 2.8], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.invierno, T.melanocitos], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Emoji x={860} y={800} s={130}>
        {verano < 0.5 ? "❄️" : "☀️"}
      </Emoji>
      <Cara x={540} y={1120} p={0.1 + 0.9 * verano} s={1.2} />
      <BucleAbierto t={t} d={T.final} hasta={T.melanocitos} texto="qué tienen que ver los pelirrojos: al final" />
    </Lienzo>
  );
};

// C. Zonas con melanocitos más activos, que fabrican melanina; con la luz ultravioleta producen mucha más
export const Melanina: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const uv = aparece(t, T.ultravioleta);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.melanocitos, T.puntitos], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <rect x={-60} y={1020} width={1200} height={400} fill={PIEL} />
        {[200, 540, 880].map((x, i) => (
          <g key={x} opacity={aparece(t, T.melanocitos + i * 0.3)}>
            <circle cx={x} cy={1200} r={50} fill="#C88A5A" />
            {[0, 1, 2, 3].map((k) => (
              <path key={k} d={`M ${x} 1200 L ${x + Math.cos(k * 1.6 - 2.2) * 110} ${1200 + Math.sin(k * 1.6 - 2.2) * 110}`} stroke="#C88A5A" strokeWidth={14} strokeLinecap="round" />
            ))}
            {Array.from({ length: Math.round(3 + uv * 7) }, (_, k) => (
              <circle key={k} cx={x - 60 + ((k * 29) % 120)} cy={1100 - ((t * 40 + k * 30) % 100)} r={8} fill="#6A3A1A" opacity={aparece(t, T.melanina)} />
            ))}
          </g>
        ))}
        {uv > 0 &&
          [0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M ${120 + i * 210} 760 l 40 80 l -30 0 l 40 90`} stroke={C.purple} strokeWidth={8} fill="none" opacity={uv} />
          ))}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.melanocitos)}>
          {t < T.melanina ? "melanocitos más activos" : t < T.ultravioleta ? "fabrican melanina" : "con la luz ultravioleta, mucha más"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.ultravioleta} x={540} y={800} tam={130} color={C.purple} />
    </>
  );
};

// D. La concentran en puntitos; cuando el sol se va, la piel se renueva y las pecas se desvanecen
export const Puntitos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = t < T.desvanecen ? 1 : interpolate(t, [T.desvanecen, T.yp], [1, 0.15], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.puntitos, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Cara x={540} y={1100} p={p} s={1.3} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.puntitos)}>
          {t < T.desvanecen ? "la concentra en puntitos" : "sin sol, se desvanecen"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.puntitos} x={540} y={1130} r={300} color={C.orange} />
    </>
  );
};

// E. ¿Y los pelirrojos? Una variante del gen MC1R da el pelo rojo y la tendencia a las pecas
export const Pelirrojos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const rojo = aparece(t, T.rojo);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Cara x={540} y={1100} p={rojo} s={1.2} pelo={rojo > 0.5 ? "#C8502A" : "#6A4A2A"} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.gen ? "¿y los pelirrojos?" : "un mismo gen: MC1R"}
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.rojo)}>
          <Texto x={540} y={1466} size={42} color={C.orange}>
            pelo rojo + pecas
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Particulas t={t} d={T.gen} x={540} y={960} color={C.orange} />
      <Destello t={t} d={T.rojo} x={540} y={960} tam={130} color={C.orange} />
    </>
  );
};

// F. Cierre: por eso el sol te saca pecas (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
