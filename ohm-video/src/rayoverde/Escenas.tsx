import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/rayoverde/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Rayo verde: la refracción atmosférica es mayor para longitudes de onda cortas; la imagen
// verde del Sol queda un poco más alta que la roja; el azul se pierde por dispersión de Rayleigh. Leyenda de Julio Verne.
export const T = {
  atardeceres: 2.51, // atardeceres
  pedacito: 4.36, // pedacito
  final: 7.64, // final
  rayo: 10.62, // rayo
  horizonte: 14.04, // horizonte
  prisma: 18.25, // prisma
  azul: 22.25, // azul
  poquito: 25.31, // poquito
  escondio: 28.07, // escondió
  dispersado: 31.31, // dispersado
  yp: 32.87, // ¿Y
  amor: 36.87, // amor
  eso: 37.60, // eso
  fin: 39.49, // FIN
};

const CIELO = "#F08A4A";
const MAR = "#1A3A6A";

// Atardecer: `h` altura del sol sobre el horizonte (px); `verde` 0..1 tiñe la punta de verde
const Atardecer: React.FC<{ readonly t: number; readonly h: number; readonly verde?: number }> = ({ t, h, verde = 0 }) => (
  <>
    <rect x={-60} y={560} width={1200} height={700} fill={CIELO} />
    <rect x={-60} y={560} width={1200} height={300} fill="#C85A5A" opacity={0.6} />
    <defs>
      <clipPath id="sobreMar">
        <rect x={-60} y={560} width={1200} height={700} />
      </clipPath>
    </defs>
    <g clipPath="url(#sobreMar)">
      <circle cx={540} cy={1260 - h} r={180} fill="#FFD27A" />
      <circle cx={540} cy={1260 - h} r={180} fill="#FF7A3A" opacity={0.5} />
      <ellipse cx={540} cy={1260 - h - 160} rx={90} ry={26} fill="#3AE87A" opacity={verde} />
    </g>
    <rect x={-60} y={1260} width={1200} height={260} fill={MAR} />
    {Array.from({ length: 6 }, (_, i) => (
      <line key={i} x1={300 + ((i * 97) % 480) + 10 * Math.sin(t * 2 + i)} y1={1290 + i * 34} x2={360 + ((i * 97) % 480) + 10 * Math.sin(t * 2 + i)} y2={1290 + i * 34} stroke="#FFB86A" strokeWidth={6} opacity={0.6} />
    ))}
  </>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Atardecer t={t} h={20} verde={1} />
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿un sol que se vuelve verde?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.atardeceres], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. En algunos atardeceres sobre el mar, el último pedacito del Sol se pone verde un segundo + bucle abierto (la leyenda)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const h = interpolate(t, [T.atardeceres, T.pedacito + 1.2], [200, 14], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.atardeceres, T.rayo], [1, 1.05])}>
        <Atardecer t={t} h={h} verde={aparece(t, T.pedacito + 1)} />
        <Tarjeta x={190} y={640} w={700} h={100} op={aparece(t, T.pedacito + 1)}>
          <Texto x={540} y={706} size={42} color="#1A6A3A">
            ¡verde durante 1 segundo!
          </Texto>
        </Tarjeta>
        <BucleAbierto t={t} d={T.final} hasta={T.rayo} texto="qué decía la leyenda: al final" />
      </Lienzo>
      <Destello t={t} d={T.pedacito + 1} x={540} y={1100} tam={110} color="#7AFFA8" />
    </>
  );
};

// C. Se llama el rayo verde, no es ilusión; en el horizonte la luz atraviesa muchísimo aire
export const Aire: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.rayo, T.prisma], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#0A1030" />
      <circle cx={540} cy={2300} r={1100} fill="#2A6A3A" />
      <circle cx={540} cy={2300} r={1200} fill="none" stroke="#7FC8FF" strokeWidth={100} opacity={0.35} />
      <g opacity={aparece(t, T.horizonte)}>
        <line x1={-40} y1={1080} x2={540} y2={1220} stroke={C.yellow} strokeWidth={8} strokeDasharray="16 10" strokeDashoffset={-t * 60} />
        <line x1={540} y1={700} x2={540} y2={1200} stroke={C.yellow} strokeWidth={4} strokeDasharray="10 10" opacity={0.5} />
        <circle cx={540} cy={1210} r={14} fill={C.red} />
      </g>
      <Texto x={540} y={650} size={46} color={C.white} op={aparece(t, T.rayo)}>
        el rayo verde
      </Texto>
      <Tarjeta x={140} y={1380} w={800} h={100} op={aparece(t, T.horizonte + 1)}>
        <Texto x={540} y={1446} size={38} color={C.yellow}>
          en el horizonte: muchísimo aire
        </Texto>
      </Tarjeta>
    </Lienzo>
  );
};

// D. El aire es un prisma: desvía más el azul y el verde que el rojo; el sol verde queda un poquito más arriba
export const Prisma: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const d = interpolate(t, [T.azul, T.poquito + 0.6], [0, 60], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.prisma, T.escondio], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#101828" />
        <g opacity={1 - aparece(t, T.poquito)}>
          <polygon points="540,760 380,1040 700,1040" fill="#9AD0F0" fillOpacity={0.35} stroke="#CFEFFF" strokeWidth={6} />
          <line x1={60} y1={960} x2={470} y2={900} stroke="#FFFFFF" strokeWidth={10} />
          {[["#FF4A3A", 0], ["#3AE87A", 1], ["#3A7AFF", 2]].map(([col, i]) => (
            <line key={col as string} x1={600} y1={920} x2={1060} y2={980 + (i as number) * 70 * aparece(t, T.azul - 0.4)} stroke={col as string} strokeWidth={10} opacity={aparece(t, T.prisma + 0.5)} />
          ))}
        </g>
        <g opacity={aparece(t, T.poquito)}>
          <circle cx={540} cy={1060} r={200} fill="#FF5A3A" opacity={0.8} />
          <circle cx={540} cy={1060 - d} r={200} fill="#3AE87A" opacity={0.45} />
          <rect x={-60} y={1160} width={1200} height={360} fill={MAR} />
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.prisma)}>
          el aire hace de prisma
        </Texto>
        <Tarjeta x={140} y={1380} w={800} h={100} op={aparece(t, T.azul) * (1 - aparece(t, T.poquito))}>
          <Texto x={540} y={1446} size={38} color={C.cyan}>
            desvía más el azul y el verde
          </Texto>
        </Tarjeta>
        <Tarjeta x={140} y={1380} w={800} h={100} op={aparece(t, T.poquito)}>
          <Texto x={540} y={1446} size={38} color="#7AFFA8">
            el verde queda más arriba
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.poquito} x={540} y={860} tam={100} color="#7AFFA8" />
    </>
  );
};

// E. Cuando el rojo se escondió, el verde sigue asomando; el azul se dispersó por el camino
export const Asoma: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const h = interpolate(t, [T.escondio - 1, T.escondio + 0.6], [60, -10], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.escondio, T.yp], [1, 1.06])}>
      <Atardecer t={t} h={h} verde={aparece(t, T.escondio)} />
      <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.escondio - 0.5)}>
        el rojo ya se escondió
      </Texto>
      <Tarjeta x={190} y={760} w={700} h={100} op={aparece(t, T.dispersado)}>
        <Texto x={540} y={826} size={40} color={C.cyan}>
          el azul se dispersó
        </Texto>
      </Tarjeta>
    </Lienzo>
  );
};

// F. ¿Y la leyenda? Quien lo viera ya no podría equivocarse en el amor
export const Leyenda: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <Atardecer t={t} h={14} verde={1} />
        <g transform={`translate(540 ${1000 - 10 * Math.sin(t * 3)})`} opacity={aparece(t, T.amor - 0.6)}>
          <path d="M 0 60 C -120 -20 -80 -110 0 -50 C 80 -110 120 -20 0 60 Z" fill="#3AE87A" />
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          ¿y la leyenda?
        </Texto>
        <Tarjeta x={140} y={1380} w={800} h={100} op={aparece(t, T.amor - 0.6)}>
          <Texto x={540} y={1446} size={38} color="#1A6A3A">
            no te equivocarás en el amor
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.amor - 0.6} x={540} y={1000} r={260} color="#7AFFA8" />
    </>
  );
};

// G. Cierre: por eso el sol se vuelve verde (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
