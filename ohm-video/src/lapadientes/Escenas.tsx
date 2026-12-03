import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Emoji, Medidor } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/lapadientes/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Barber et al. (J. R. Soc. Interface, 2015, Universidad de Portsmouth): dientes de Patella vulgata,
// nanofibras de goethita en matriz de quitina/proteína; resistencia a tracción de 3-6,5 GPa, por encima de la seda de araña.
export const T = {
  seda: 2.84, // seda
  final: 6.69, // final
  lapa: 9.74, // lapa
  algas: 13.09, // algas
  dientes: 15.56, // dientes
  hierro: 20.47, // hierro
  goethita: 21.24, // goethita
  quince: 24.07, // quince
  record: 27.78, // récord
  yp: 28.44, // ¿Y
  copiar: 29.89, // copiar
  aviones: 32.95, // aviones
  eso: 35.64, // eso
  fin: 38.11, // FIN
};

const FONDO = "#1A2A38";

// Lapa: concha cónica sobre una roca
const Lapa: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -180 0 Q -120 -60 0 -170 Q 120 -60 180 0 Z" fill="#B0A090" stroke="#7A6A5A" strokeWidth={6} />
    {[-120, -60, 0, 60, 120].map((d) => (
      <path key={d} d={`M ${d * 1.4} 0 L 0 -165`} stroke="#8A7A6A" strokeWidth={4} />
    ))}
  </g>
);

// Rádula: hilera de dientes; `brillo` resalta el hierro
const Radula: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly brillo?: number }> = ({ x, y, t, brillo = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-380} y={-20} width={760} height={60} rx={20} fill="#C88A8A" />
    {Array.from({ length: 10 }, (_, i) => (
      <path key={i} d={`M ${-350 + i * 78} 0 l 26 -90 l 26 90 Z`} fill={brillo > 0 ? `rgb(${Math.round(200 - 60 * brillo)},${Math.round(150 - 70 * brillo)},${Math.round(100 - 50 * brillo)})` : "#E8D8C0"} transform={`translate(0 ${6 * Math.sin(t * 6 + i)})`} />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <rect x={-60} y={1240} width={1200} height={280} fill="#5A5A6A" />
    <Lapa x={540} y={1240} s={1.5} />
    <Emoji x={540} y={880} s={120}>
      💪
    </Emoji>
    <Texto x={860} y={760} size={120} color={C.yellow} op={q * (0.8 + 0.2 * Math.sin(t * 4))}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿el material natural más resistente?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.seda], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. No es la seda de araña: son los dientes de un caracol marino diminuto + bucle abierto (los ingenieros)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.seda, T.lapa], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Emoji x={320} y={1000} s={200} op={aparece(t, T.seda) * (t < T.seda + 1.2 ? 1 : 0.3)}>
        🕸️
      </Emoji>
      <Emoji x={760} y={1000} s={200} op={aparece(t, T.seda + 1.2)}>
        🐚
      </Emoji>
      <BucleAbierto t={t} d={T.final} hasta={T.lapa} texto="para qué los quieren los ingenieros: al final" />
    </Lienzo>
  );
};

// C. La lapa vive pegada a las rocas; raspa algas con una lengua llena de dientes microscópicos
export const Lengua: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.lapa, T.hierro], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.dientes ? (
          <g>
            <rect x={-60} y={1200} width={1200} height={320} fill="#5A5A6A" />
            {Array.from({ length: 10 }, (_, i) => (
              <circle key={i} cx={100 + i * 100} cy={1210} r={22} fill="#4A8A4A" opacity={aparece(t, T.algas) * (i * 100 + 100 < 540 + ((t - T.algas) * 60) % 500 ? 0.2 : 1)} />
            ))}
            <Lapa x={interpolate(t, [T.lapa, T.dientes], [300, 700], clamp)} y={1200} s={1.2} />
          </g>
        ) : (
          <Radula x={540} y={1080} t={t} />
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.lapa)}>
          {t < T.algas ? "la lapa, pegada a las rocas" : t < T.dientes ? "raspa algas de la piedra" : "una lengua llena de dientes"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.dientes} x={540} y={1040} tam={120} color={C.white} />
    </>
  );
};

// D. Fibras de goethita (mineral de hierro) en una proteína; en 2015 aguantaron más tensión que la seda de araña
export const Hierro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.hierro, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.quince ? (
          <g>
            <Radula x={540} y={1180} t={t} brillo={aparece(t, T.hierro)} />
            {Array.from({ length: 9 }, (_, i) => (
              <line key={i} x1={300 + i * 60} y1={820} x2={330 + i * 60} y2={1060} stroke="#A0602A" strokeWidth={10} opacity={aparece(t, T.goethita)} />
            ))}
          </g>
        ) : (
          <g>
            <Medidor x={240} y={980} w={600} valor={0.55} color={C.grey} etiqueta="seda de araña" op={aparece(t, T.quince)} />
            <Medidor x={240} y={1160} w={600} valor={interpolate(t, [T.quince + 1, T.record], [0, 1], clamp)} color={C.orange} etiqueta="dientes de lapa" op={aparece(t, T.quince + 0.6)} />
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.hierro)}>
          {t < T.goethita ? "fibras de un mineral de hierro" : t < T.quince ? "la goethita" : t < T.record ? "2015: midieron su resistencia" : "¡nuevo récord!"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.record} x={840} y={1170} tam={120} color={C.orange} />
    </>
  );
};

// E. ¿Y los ingenieros? Quieren copiar su estructura para aviones, autos y empastes dentales
export const Ingenieros: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Emoji x={240} y={1080} s={170} op={aparece(t, T.aviones)}>
          ✈️
        </Emoji>
        <Emoji x={540} y={1080} s={170} op={aparece(t, T.aviones + 0.6)}>
          🚗
        </Emoji>
        <Emoji x={840} y={1080} s={170} op={aparece(t, T.aviones + 1.2)}>
          🦷
        </Emoji>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.copiar ? "¿y los ingenieros?" : "quieren copiar su estructura"}
        </Texto>
        <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.copiar)}>
          <Texto x={540} y={1446} size={42} color={C.yellow}>
            materiales más fuertes
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.copiar} x={540} y={1080} r={320} color={C.yellow} />
      <Particulas t={t} d={T.aviones} x={240} y={1080} color={C.cyan} />
    </>
  );
};

// F. Cierre: por eso es el material natural más resistente (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
