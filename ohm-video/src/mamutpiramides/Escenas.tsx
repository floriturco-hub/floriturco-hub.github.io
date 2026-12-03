import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/mamutpiramides/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Mamuts lanudos de la isla de Wrangel: aislados al subir el mar (~10.000 años); últimos restos
// ~4.000 años. Gran Pirámide ~2560 a. C. Dehasque et al. (Cell, 2024): población pequeña y estable, endogamia y un final repentino.
export const T = {
  egipcios: 2.91, // egipcios
  final: 7.13, // final
  extinguieron: 11.35, // extinguieron
  wrangel: 15.64, // Wrangel
  subio: 17.60, // subió
  humanos: 19.38, // humanos
  cuatro: 21.13, // cuatro
  termino: 23.34, // terminó
  yp: 25.53, // ¿Y
  pocos: 27.90, // pocos
  parientes: 29.16, // parientes
  defectos: 30.58, // defectos
  repentino: 32.11, // repentino
  eso: 34.40, // eso
  fin: 37.02, // FIN
};

const FONDO = "#2A3040";

// Mamut de perfil mirando a la derecha
const Mamut: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly op?: number }> = ({ x, y, s = 1, t, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    {[-100, -40, 50, 110].map((px) => (
      <rect key={px} x={px - 24} y={40} width={48} height={130} rx={16} fill="#6A4A2A" />
    ))}
    <ellipse cx={0} cy={0} rx={170} ry={120} fill="#7A5432" />
    <circle cx={150} cy={-70} r={80} fill="#7A5432" />
    <path d={`M 210 -40 Q 250 60 ${220 + 10 * Math.sin(t * 2)} 150`} stroke="#7A5432" strokeWidth={30} strokeLinecap="round" fill="none" />
    <path d="M 200 -10 Q 300 40 280 -60" stroke="#F0E8D0" strokeWidth={14} strokeLinecap="round" fill="none" />
    <circle cx={180} cy={-90} r={8} fill="#111" />
    {Array.from({ length: 10 }, (_, i) => (
      <line key={i} x1={-150 + i * 30} y1={60} x2={-155 + i * 30} y2={100} stroke="#5A3A1A" strokeWidth={6} />
    ))}
  </g>
);

const Piramide: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M -200 0 L 0 -230 L 200 0 Z" fill="#D8B070" />
    <path d="M 0 -230 L 200 0 L 60 0 Z" fill="#B89050" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <rect x={-60} y={1300} width={1200} height={220} fill="#C8B080" />
    <Piramide x={760} y={1300} s={1.1} />
    <Mamut x={330} y={1130} t={t} s={0.95} />
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿mamuts en tiempos de las pirámides?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.egipcios], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Mientras levantaban la Gran Pirámide, aún quedaban mamuts vivos + bucle abierto (por qué desaparecieron los últimos)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const alto = interpolate(t, [T.egipcios + 0.6, T.final], [0.2, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.egipcios, T.extinguieron], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <rect x={-60} y={1300} width={1200} height={220} fill="#C8B080" />
      <g transform={`translate(760 1300) scale(1.1 ${1.1 * alto})`}>
        <path d="M -200 0 L 0 -230 L 200 0 Z" fill="#D8B070" />
      </g>
      <Mamut x={300} y={1130} t={t} s={0.9} op={aparece(t, T.egipcios + 2)} />
      <BucleAbierto t={t} d={T.final} hasta={T.extinguieron} texto="por qué desaparecieron los últimos: al final" />
    </Lienzo>
  );
};

// C. La mayoría se extinguió hace 10.000 años, pero un grupo quedó aislado en la isla de Wrangel al subir el mar
export const Wrangel: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const mar = interpolate(t, [T.subio, T.humanos], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.extinguieron, T.humanos], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.wrangel - 0.6 ? (
          <g>
            {[0, 1, 2].map((i) => (
              <Mamut key={i} x={220 + i * 320} y={1150} s={0.5} t={t + i} op={i === 1 ? 1 : 1 - aparece(t, T.extinguieron + 0.6)} />
            ))}
            <Texto x={540} y={1420} size={46} color={C.yellow} op={aparece(t, T.extinguieron + 0.8)}>
              hace ~10.000 años
            </Texto>
          </g>
        ) : (
          <g>
            <rect x={-60} y={760} width={1200} height={760} fill="#E8F0F8" />
            <rect x={-60} y={1300 - 300 * mar} width={1200} height={220 + 300 * mar} fill="#3A6A9A" opacity={0.9} />
            <ellipse cx={540} cy={1100} rx={300} ry={120} fill="#B0B8A0" />
            <Mamut x={540} y={1040} s={0.5} t={t} />
            <Texto x={540} y={1280} size={40} color={C.white} op={aparece(t, T.wrangel)}>
              isla de Wrangel
            </Texto>
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.extinguieron)}>
          {t < T.wrangel - 0.6 ? "la mayoría se extinguió" : t < T.subio ? "un grupo quedó en el Ártico" : "aislado al subir el mar"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.wrangel} x={540} y={1060} tam={120} color={C.cyan} />
    </>
  );
};

// D. Sin humanos, sobrevivieron hasta hace 4000 años; la pirámide: hace 4500
export const Fechas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const X = (hace: number) => 980 - (hace / 11000) * 880;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.humanos, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <line x1={100} y1={1100} x2={980} y2={1100} stroke={C.grey} strokeWidth={8} />
        <line x1={X(10000)} y1={1100} x2={X(10000) + (X(4000) - X(10000)) * interpolate(t, [T.humanos, T.cuatro + 0.6], [0, 1], clamp)} y2={1100} stroke={C.orange} strokeWidth={16} />
        <Texto x={X(10000)} y={1180} size={34} color={C.grey}>
          10.000
        </Texto>
        <g opacity={aparece(t, T.cuatro)}>
          <Mamut x={X(4000)} y={960} s={0.35} t={t} />
          <Texto x={X(4000)} y={1180} size={38} color={C.orange}>
            4000
          </Texto>
        </g>
        <g opacity={aparece(t, T.termino)}>
          <Piramide x={X(4500)} y={1340} s={0.45} />
          <Texto x={X(4500)} y={1390} size={38} color={C.yellow}>
            4500
          </Texto>
        </g>
        <Emoji x={200} y={880} s={90} op={aparece(t, T.humanos)}>
          🚫🧍
        </Emoji>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.humanos)}>
          {t < T.cuatro ? "sin humanos, sobrevivieron..." : t < T.termino ? "...hasta hace 4000 años" : "la pirámide: hace 4500"}
        </Texto>
        <Tarjeta x={190} y={1420} w={700} h={90} op={aparece(t, T.termino + 0.8)}>
          <Texto x={540} y={1480} size={38} color={C.yellow}>
            500 años juntos en la Tierra
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.termino} x={X(4500)} y={1250} r={180} color={C.yellow} />
    </>
  );
};

// E. ¿Y por qué desaparecieron? Pocos, endogamia, defectos genéticos y algo repentino acabó con los últimos
export const Final: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.defectos ? (
          <g>
            {[0, 1, 2].map((i) => (
              <Mamut key={i} x={220 + i * 320} y={1120} s={0.45} t={t + i} op={aparece(t, T.pocos - 0.4)} />
            ))}
            {t >= T.parientes && <path d="M 220 980 Q 380 880 540 980 Q 700 880 860 980" stroke={C.purple} strokeWidth={6} fill="none" />}
          </g>
        ) : (
          <g>
            <path d={Array.from({ length: 14 }, (_, i) => `${i === 0 ? "M" : "L"} ${300 + i * 36} ${1000 + 60 * Math.sin(i * 0.9)}`).join(" ")} stroke={C.cyan} strokeWidth={10} fill="none" />
            <path d={Array.from({ length: 14 }, (_, i) => `${i === 0 ? "M" : "L"} ${300 + i * 36} ${1000 - 60 * Math.sin(i * 0.9)}`).join(" ")} stroke={C.purple} strokeWidth={10} fill="none" />
            {[2, 6, 10].map((i) => (
              <circle key={i} cx={300 + i * 36} cy={1000} r={18} fill={C.red} opacity={aparece(t, T.defectos + i * 0.08)} />
            ))}
            {t >= T.repentino && (
              <Emoji x={540} y={1260} s={120}>
                ⚡
              </Emoji>
            )}
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.pocos ? "¿y por qué desaparecieron?" : t < T.parientes ? "eran muy pocos" : t < T.defectos ? "se cruzaban entre parientes" : t < T.repentino ? "defectos genéticos" : "y algo repentino los acabó"}
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.repentino} x={540} y={1260} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso había mamuts en tiempos de las pirámides (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
