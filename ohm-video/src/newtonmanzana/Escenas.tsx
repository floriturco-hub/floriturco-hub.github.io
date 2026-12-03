import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cruz, Emoji, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/newtonmanzana/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). William Stukeley, «Memoirs of Sir Isaac Newton's Life» (1752): Newton le contó en 1726 que vio
// caer una manzana en Woolsthorpe Manor (Lincolnshire); el árbol sigue vivo y hay esquejes en Cambridge, MIT, York, etc.
export const T = {
  seguro: 2.18, // Seguro
  final: 7.34, // final
  conto: 10.58, // contó
  jardin: 13.16, // jardín
  golpeo: 17.42, // golpeó
  pregunto: 18.91, // preguntó
  recta: 21.09, // recta
  luna: 25.89, // Luna
  gravedad: 29.67, // gravedad
  yp: 30.47, // ¿Y
  sigue: 31.42, // Sigue
  esquejes: 32.95, // esquejes
  eso: 36.00, // eso
  fin: 38.26, // FIN
};

const FONDO = "#1E2A24";

const Arbol: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-30} y={-200} width={60} height={200} fill="#6A4A2A" />
    <circle cx={0} cy={-300} r={170} fill="#3A7A3A" />
    <circle cx={-110} cy={-240} r={100} fill="#3A7A3A" />
    <circle cx={110} cy={-240} r={100} fill="#3A7A3A" />
    {[[-90, -300], [60, -360], [120, -230], [-40, -200]].map(([ax, ay], i) => (
      <circle key={i} cx={ax} cy={ay} r={18} fill="#D83A3A" />
    ))}
  </g>
);

// Newton sentado (pelo largo)
const Newton: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-60} y={-60} width={120} height={140} rx={30} fill="#3A3A6A" />
    <circle cx={0} cy={-110} r={50} fill="#F0C8A0" />
    <path d="M -55 -110 Q -60 -180 0 -170 Q 60 -180 55 -110 L 60 -40 L 35 -60 L 30 -120 Q 0 -150 -30 -120 L -35 -60 L -60 -40 Z" fill="#E8E8E8" />
    <circle cx={-15} cy={-110} r={5} fill="#222" />
    <circle cx={15} cy={-110} r={5} fill="#222" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => {
  const k = (t * 0.6) % 1;
  return (
    <>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <rect x={-60} y={1320} width={1200} height={200} fill="#2A4A2A" />
      <Arbol x={420} y={1320} s={1.1} />
      <Newton x={600} y={1260} />
      <circle cx={600} cy={interpolate(k, [0, 1], [900, 1110])} r={20} fill="#D83A3A" />
      <Texto x={880} y={780} size={120} color={C.yellow} op={q}>
        ?
      </Texto>
    </>
  );
};

// A. Gancho: ¿la manzana golpeó a Newton?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.seguro], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. El dibujo: Newton bajo un árbol y una manzana le cae en la cabeza + bucle abierto (dónde está ese árbol hoy)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cae = interpolate(t, [T.seguro + 3, T.seguro + 3.8], [880, 1110], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.seguro, T.conto], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <rect x={130} y={680} width={820} height={740} rx={10} fill="none" stroke="#C8A060" strokeWidth={16} opacity={aparece(t, T.seguro)} />
        <rect x={-60} y={1320} width={1200} height={100} fill="#2A4A2A" />
        <Arbol x={420} y={1320} s={1.0} />
        <Newton x={600} y={1260} />
        <circle cx={600} cy={cae} r={20} fill="#D83A3A" />
        {t >= T.seguro + 3.8 && t < T.final && (
          <Emoji x={680} y={1060} s={70}>
            💫
          </Emoji>
        )}
        <BucleAbierto t={t} d={T.final} hasta={T.conto} texto="dónde está ese árbol hoy: al final" />
      </Lienzo>
      <Destello t={t} d={T.seguro + 3.8} x={600} y={1110} tam={90} color={C.yellow} />
    </>
  );
};

// C. Lo contó el propio Newton: jardín de su madre en Inglaterra, vio caer una manzana. No le golpeó
export const Jardin: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cae = interpolate(t, [T.jardin + 2.4, T.jardin + 3.2], [880, 1300], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.conto, T.pregunto], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.jardin ? (
          <g>
            <Newton x={360} y={1200} s={1.3} />
            <Emoji x={720} y={1080} s={160}>
              🧑
            </Emoji>
            <Emoji x={540} y={880} s={100}>
              💬
            </Emoji>
          </g>
        ) : (
          <g>
            <rect x={-60} y={1320} width={1200} height={200} fill="#2A4A2A" />
            <rect x={760} y={1020} width={240} height={300} fill="#C8B090" />
            <path d="M 740 1020 L 880 920 L 1020 1020 Z" fill="#8A5A3A" />
            <Arbol x={300} y={1320} s={0.9} />
            <Newton x={600} y={1260} />
            <circle cx={300} cy={cae} r={20} fill="#D83A3A" />
            <Cruz x={600} y={1000} s={50} op={aparece(t, T.golpeo)} />
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.conto)}>
          {t < T.jardin ? "lo contó el propio Newton" : t < T.golpeo ? "en el jardín de su madre" : "no le golpeó la cabeza"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.jardin + 3.2} x={300} y={1300} tam={90} color={C.red} />
    </>
  );
};

// D. ¿Por qué cae siempre recta al suelo? La misma fuerza podría llegar a la Luna: ley de la gravedad
export const Gravedad: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ang = (t - T.luna) * 1.2;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pregunto, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={t < T.luna - 1.5 ? FONDO : "#10142A"} />
        {t < T.luna - 1.5 ? (
          <g>
            <rect x={-60} y={1320} width={1200} height={200} fill="#2A4A2A" />
            <circle cx={540} cy={interpolate(t, [T.recta - 0.5, T.recta + 0.5], [880, 1290], clamp)} r={24} fill="#D83A3A" />
            <Flecha x1={540} y1={900} x2={540} y2={1280} color={C.yellow} op={aparece(t, T.recta)} />
            <Texto x={760} y={1000} size={120} color={C.yellow} op={aparece(t, T.pregunto)}>
              ?
            </Texto>
          </g>
        ) : (
          <g>
            <circle cx={540} cy={1080} r={130} fill="#3A7AC0" />
            <circle cx={540} cy={1080} r={330} fill="none" stroke={C.grey} strokeWidth={3} strokeDasharray="10 10" />
            <circle cx={540 + 330 * Math.cos(ang)} cy={1080 + 330 * Math.sin(ang)} r={44} fill="#D8D8D0" opacity={aparece(t, T.luna)} />
            <line x1={540} y1={1080} x2={540 + 290 * Math.cos(ang)} y2={1080 + 290 * Math.sin(ang)} stroke={C.yellow} strokeWidth={5} opacity={aparece(t, T.luna + 0.5)} />
            <circle cx={540 + 160} cy={1080 - 160} r={16} fill="#D83A3A" />
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.pregunto)}>
          {t < T.luna - 1.5 ? "¿por qué cae siempre recta?" : t < T.gravedad ? "la misma fuerza llega a la Luna" : "su ley de la gravedad"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.gravedad} x={540} y={1080} r={360} color={C.yellow} />
    </>
  );
};

// E. ¿Y el árbol? Sigue vivo en esa casa y sus esquejes crecen en universidades de todo el mundo
export const ArbolHoy: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.esquejes ? (
          <g>
            <rect x={-60} y={1320} width={1200} height={200} fill="#2A4A2A" />
            <Arbol x={540} y={1320} s={1.1} />
            <Emoji x={860} y={900} s={90} op={aparece(t, T.sigue)}>
              ✅
            </Emoji>
          </g>
        ) : (
          <g>
            <Emoji x={540} y={1060} s={300}>
              🌍
            </Emoji>
            {[[-180, -120], [140, -150], [200, 90], [-120, 150], [0, -20]].map(([dx, dy], i) => (
              <Emoji key={i} x={540 + dx} y={1060 + dy} s={70} op={aparece(t, T.esquejes + 0.3 + i * 0.25)}>
                🌳
              </Emoji>
            ))}
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.sigue ? "¿y el árbol?" : t < T.esquejes ? "sigue vivo en esa casa" : "sus esquejes, por todo el mundo"}
        </Texto>
        <Tarjeta x={240} y={1390} w={600} h={100} op={aparece(t, T.esquejes + 1)}>
          <Texto x={540} y={1456} size={42} color={C.yellow}>
            🎓 en universidades
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Particulas t={t} d={T.esquejes} x={540} y={1060} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso la manzana no golpeó a Newton (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
