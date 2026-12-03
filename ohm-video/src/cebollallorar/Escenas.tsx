import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Emoji, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cebollallorar/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Al cortar, la alinasa convierte sulfóxidos en ácidos sulfénicos y la LFS produce
// syn-propanotial-S-óxido, que activa los nervios del ojo (TRPA1). Cebolla sin lágrimas «Smile Ball» (House Foods, Japón).
export const T = {
  cortar: 2.47, // cortar
  final: 5.31, // final
  trampa: 8.73, // trampa
  azufre: 12.14, // azufre
  enzimas: 14.26, // enzimas
  cortarla: 15.20, // cortarla
  mezclan: 17.16, // mezclan
  gas: 19.16, // gas
  humedad: 21.45, // humedad
  lagrimas: 24.58, // lágrimas
  defensa: 26.25, // defensa
  japon: 29.16, // Japón
  yp: 32.31, // ¿Y
  nevera: 34.29, // nevera
  afilado: 35.93, // afilado
  eso: 39.93, // eso
  fin: 41.45, // FIN
};

const FONDO = "#262234";

// Cebolla dibujada; `corte` 0..1 la separa en dos mitades
const Cebolla: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly corte?: number }> = ({ x, y, s = 1, corte = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-1, 1].map((l) => (
      <g key={l} transform={`translate(${l * corte * 60} 0)`}>
        <path d={l < 0 ? "M 0 -170 C -60 -120 -170 -60 -170 30 C -170 120 -90 160 0 160 Z" : "M 0 -170 C 60 -120 170 -60 170 30 C 170 120 90 160 0 160 Z"} fill="#D8A0C8" stroke="#A86A98" strokeWidth={6} />
        {[0, 1, 2].map((i) => (
          <path key={i} d={l < 0 ? `M 0 ${-130 + i * 40} C ${-50 + i * 15} -90 ${-130 + i * 35} -40 ${-130 + i * 35} 30 C ${-130 + i * 35} 100 ${-70 + i * 20} 130 0 130` : `M 0 ${-130 + i * 40} C ${50 - i * 15} -90 ${130 - i * 35} -40 ${130 - i * 35} 30 C ${130 - i * 35} 100 ${70 - i * 20} 130 0 130`} stroke="#A86A98" strokeWidth={4} fill="none" opacity={corte > 0 ? 1 : 0} />
        ))}
      </g>
    ))}
    <path d="M -10 -170 L 0 -230 L 10 -170" stroke="#8AA05A" strokeWidth={8} fill="none" />
  </g>
);

// Lágrimas cayendo
const Lagrimas: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly op?: number }> = ({ x, y, t, op = 1 }) => (
  <g opacity={op}>
    {[0, 1].map((i) => {
      const k = (t * 1.3 + i * 0.5) % 1;
      return <path key={i} d={`M ${x + i * 120} ${y + k * 160} q -16 26 0 36 q 16 -10 0 -36 Z`} fill={C.cyan} opacity={1 - k} />;
    })}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Emoji x={540} y={880} s={220}>
      😭
    </Emoji>
    <Lagrimas x={470} y={900} t={t} />
    <Cebolla x={540} y={1300} s={0.9} corte={0.6} />
    <Texto x={860} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué la cebolla te hace llorar?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.cortar], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Basta cortar una cebolla para que ardan los ojos + bucle abierto (el truco que sí funciona)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cuchillo = interpolate(t, [T.cortar, T.cortar + 0.6], [820, 1080], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.cortar, T.trampa], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <rect x={160} y={1250} width={760} height={60} rx={14} fill="#8A6A4A" />
      <Cebolla x={540} y={1080} corte={interpolate(t, [T.cortar + 0.5, T.cortar + 1], [0, 1], clamp)} />
      <rect x={530} y={cuchillo - 260} width={20} height={260} fill="#D0D8E0" />
      <rect x={526} y={cuchillo - 380} width={28} height={120} rx={8} fill="#3A2A1A" />
      <BucleAbierto t={t} d={T.final} hasta={T.trampa} texto="el truco que sí funciona: al final" />
    </Lienzo>
  );
};

// C. Trampa química: azufre y enzimas en compartimentos separados; al cortar se mezclan
export const Trampa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const mezcla = interpolate(t, [T.cortarla, T.mezclan + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.trampa, T.gas], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <rect x={180} y={820} width={720} height={480} rx={40} fill="#3A2A44" stroke="#A86A98" strokeWidth={6} />
        <line x1={540} y1={820} x2={540} y2={1300} stroke="#A86A98" strokeWidth={8} opacity={1 - mezcla} />
        {Array.from({ length: 8 }, (_, i) => {
          const x0 = 260 + (i % 4) * 60;
          const y0 = 900 + Math.floor(i / 4) * 140;
          return <circle key={`a${i}`} cx={x0 + mezcla * 200 + 10 * Math.sin(t * 3 + i)} cy={y0 + mezcla * 120} r={20} fill={C.yellow} opacity={aparece(t, T.azufre)} />;
        })}
        {Array.from({ length: 8 }, (_, i) => {
          const x0 = 640 + (i % 4) * 60;
          const y0 = 900 + Math.floor(i / 4) * 140;
          return <rect key={`e${i}`} x={x0 - mezcla * 200 + 10 * Math.cos(t * 3 + i)} y={y0 + mezcla * 140} width={34} height={34} rx={6} fill={C.purple} opacity={aparece(t, T.enzimas)} />;
        })}
        <Texto x={360} y={1360} size={34} color={C.yellow} op={aparece(t, T.azufre)}>
          azufre
        </Texto>
        <Texto x={720} y={1360} size={34} color={C.purple} op={aparece(t, T.enzimas)}>
          enzimas
        </Texto>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.trampa)}>
          {t < T.cortarla ? "una trampa química" : "al cortarla, se mezclan"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.mezclan} x={540} y={1060} tam={140} color={C.yellow} />
    </>
  );
};

// D. Se forma un gas que flota hasta los ojos, irrita los nervios y lloras para lavarlo; defensa contra animales
export const Gas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.gas, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.defensa ? (
          <g>
            <Cebolla x={300} y={1300} s={0.7} corte={1} />
            {Array.from({ length: 10 }, (_, i) => {
              const k = ((t - T.gas) * 0.5 + i / 10) % 1;
              return <circle key={i} cx={300 + k * 440 + 30 * Math.sin(t * 2 + i)} cy={1200 - k * 380} r={18 + 10 * k} fill={C.yellow} opacity={0.5 * (1 - k) * aparece(t, T.gas)} />;
            })}
            <Emoji x={800} y={840} s={200}>
              {t < T.lagrimas ? "😣" : "😭"}
            </Emoji>
            <Lagrimas x={740} y={860} t={t} op={aparece(t, T.lagrimas)} />
          </g>
        ) : (
          <g>
            <Cebolla x={540} y={1120} s={1.1} />
            <Emoji x={820} y={1200} s={150} op={aparece(t, T.defensa)}>
              🐛
            </Emoji>
            <Emoji x={540} y={1120} s={120} op={aparece(t, T.japon)}>
              😊
            </Emoji>
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.gas)}>
          {t < T.humedad ? "un gas flota hasta tus ojos" : t < T.lagrimas ? "irrita los nervios del ojo" : t < T.defensa ? "lloras para lavarlo" : t < T.japon ? "su defensa contra animales" : "en Japón: una sin lágrimas"}
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.gas} x={300} y={1200} color={C.yellow} />
      <Onda t={t} d={T.japon} x={540} y={1120} r={260} color={C.yellow} />
    </>
  );
};

// E. ¿Y el truco? Cebolla fría y cuchillo bien afilado: rompes menos células y el gas sale más despacio
export const Truco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Emoji x={320} y={1020} s={210} op={aparece(t, T.nevera)}>
          🧊
        </Emoji>
        <Emoji x={760} y={1020} s={210} op={aparece(t, T.afilado)}>
          🔪
        </Emoji>
        <Visto x={320} y={1240} s={60} op={aparece(t, T.nevera + 0.4)} />
        <Visto x={760} y={1240} s={60} op={aparece(t, T.afilado + 0.4)} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.nevera ? "¿y el truco?" : t < T.afilado ? "cebolla fría" : "y cuchillo bien afilado"}
        </Texto>
        <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.afilado + 1)}>
          <Texto x={540} y={1446} size={42} color={C.yellow}>
            menos gas, más despacio
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.afilado} x={760} y={1020} tam={120} color={C.white} />
    </>
  );
};

// F. Cierre: por eso la cebolla te hace llorar (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
