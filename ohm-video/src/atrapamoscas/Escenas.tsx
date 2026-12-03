import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/atrapamoscas/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Dionaea muscipula: cierre en ~0,1 s por inestabilidad elástica (snap-buckling, Forterre et al., 2005).
// Dos toques de los pelos sensitivos en ~20-30 s para cerrar; ≥5 para producir enzimas digestivas (Böhm et al., Current Biology, 2016).
// Nativa solo de un radio de ~120 km alrededor de Wilmington (Carolina del Norte y del Sur).
export const T = {
  venus: 1.96, // venus
  decima: 4.14, // décima
  final: 5.60, // final
  pelitos: 10.40, // pelitos
  insecto: 12.00, // insecto
  lluvia: 15.96, // lluvia
  segundo: 17.45, // segundo
  hojas: 21.02, // hojas
  golpe: 22.25, // golpe
  cierra: 25.49, // cierra
  energia: 27.09, // energía
  cinco: 29.09, // cinco
  yp: 30.30, // ¿Y
  pantanos: 32.87, // pantanos
  carolina: 34.62, // Carolina
  eso: 36.04, // eso
  fin: 37.82, // FIN
};

const FONDO = "#1A2A1E";

// Trampa: dos lóbulos que se cierran; `cierre` 0 abierta .. 1 cerrada; `pelos` muestra los pelitos
const Trampa: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly cierre?: number; readonly pelos?: number; readonly toques?: number }> = ({ x, y, s = 1, cierre = 0, pelos = 0, toques = 0 }) => {
  const a = 55 * (1 - cierre);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-8} y={0} width={16} height={180} fill="#3A8A3A" />
      {[-1, 1].map((l) => (
        <g key={l} transform={`rotate(${l * a})`}>
          <path d={`M 0 0 Q ${l * 40} -150 0 -190 Q ${l * 12} -95 0 0 Z`} fill="#4AB050" />
          <path d={`M 0 0 Q ${l * 34} -140 0 -180 Q ${l * 10} -90 0 0 Z`} fill="#D0503A" />
          {Array.from({ length: 9 }, (_, i) => {
            const yy = -20 - i * 19;
            const xx = l * (6 + 36 * Math.sin(((i + 1) / 10) * Math.PI));
            return <line key={i} x1={xx} y1={yy} x2={xx + l * 26} y2={yy - 6} stroke="#8AD07A" strokeWidth={4} />;
          })}
          {pelos > 0 &&
            [0, 1, 2].map((i) => {
              const hy = -60 - i * 40;
              const hx = l * 16;
              const activo = l === 1 && i < toques;
              return <line key={i} x1={hx} y1={hy} x2={hx + l * 10} y2={hy - 22} stroke={activo ? C.yellow : "#F0E0A0"} strokeWidth={activo ? 5 : 3} opacity={pelos} />;
            })}
        </g>
      ))}
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Trampa x={540} y={1240} s={2} cierre={0.15 + 0.1 * Math.sin(t * 2)} />
    <Emoji x={600 + 30 * Math.sin(t * 4)} y={880 + 20 * Math.cos(t * 5)} s={70}>
      🪰
    </Emoji>
    <Texto x={860} y={800} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo sabe que cazó algo?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.venus], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. La venus atrapamoscas cierra su trampa en una décima de segundo + bucle abierto (único lugar donde crece silvestre)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cierre = interpolate(t, [T.decima - 0.3, T.decima - 0.2], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.venus, T.pelitos], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Trampa x={540} y={1220} s={2} cierre={cierre} />
        <Texto x={540} y={1450} size={60} color={C.yellow} op={aparece(t, T.decima)}>
          0,1 s
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.pelitos} texto="dónde crece silvestre: al final" />
      </Lienzo>
      <Destello t={t} d={T.decima - 0.2} x={540} y={940} tam={140} color={C.white} />
    </>
  );
};

// C. Pelitos sensibles; un toque no basta (podría ser lluvia); necesita un segundo toque en unos veinte segundos
export const Pelitos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const toques = t >= T.segundo + 0.6 ? 2 : t >= T.insecto + 0.4 ? 1 : 0;
  const reloj = interpolate(t, [T.insecto + 0.4, T.segundo + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pelitos, T.hojas], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Trampa x={460} y={1240} s={2.2} pelos={aparece(t, T.pelitos)} toques={toques} />
        {t >= T.insecto - 0.4 && t < T.lluvia - 0.6 && (
          <Emoji x={560} y={980} s={70}>
            🐜
          </Emoji>
        )}
        {t >= T.lluvia - 0.6 && t < T.segundo && (
          <Emoji x={560} y={900 + ((t * 300) % 120)} s={70}>
            💧
          </Emoji>
        )}
        <circle cx={880} cy={900} r={70} fill="none" stroke={C.grey} strokeWidth={8} opacity={aparece(t, T.insecto)} />
        <path d={`M 880 900 L ${880 + 60 * Math.sin(reloj * 2 * Math.PI)} ${900 - 60 * Math.cos(reloj * 2 * Math.PI)}`} stroke={C.cyan} strokeWidth={8} opacity={aparece(t, T.insecto)} />
        <Texto x={880} y={1010} size={36} color={C.cyan} op={aparece(t, T.segundo)}>
          20 s
        </Texto>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.pelitos)}>
          {t < T.insecto ? "dentro hay pelitos sensibles" : t < T.lluvia - 1 ? "un toque: no se cierra" : t < T.segundo ? "podría ser una gota de lluvia" : "necesita un segundo toque"}
        </Texto>
        <Texto x={880} y={800} size={50} color={C.yellow} op={aparece(t, T.insecto + 0.4)}>
          {`${toques}/2`}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.segundo + 0.6} x={500} y={1100} r={240} color={C.yellow} />
    </>
  );
};

// D. Las hojas cambian de curva de golpe, como una tapa de plástico que salta: se cierra. Para digerir espera cinco toques
export const Salto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cierre = interpolate(t, [T.golpe - 0.15, T.golpe], [0, 1], clamp);
  const n = Math.min(5, Math.max(0, Math.floor((t - T.energia) * 2.2) + 1));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.hojas, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.energia ? (
          <g>
            <Trampa x={540} y={1240} s={2.2} cierre={cierre} />
            {t >= T.golpe + 0.6 && (
              <g>
                <path d={`M 760 ${t < T.cierra - 0.8 ? 980 : 1020} Q 860 ${t < T.cierra - 0.8 ? 920 : 1080} 960 ${t < T.cierra - 0.8 ? 980 : 1020}`} stroke={C.cyan} strokeWidth={10} fill="none" />
                <Texto x={860} y={1140} size={34} color={C.cyan}>
                  ¡clac!
                </Texto>
              </g>
            )}
          </g>
        ) : (
          <g>
            <Trampa x={460} y={1240} s={2.2} cierre={1} />
            {Array.from({ length: 5 }, (_, i) => (
              <circle key={i} cx={760 + (i % 3) * 80} cy={960 + Math.floor(i / 3) * 90} r={30} fill={i < n ? C.yellow : "#2A3A2E"} stroke={C.yellow} strokeWidth={4} />
            ))}
            <Emoji x={840} y={1260} s={90} op={aparece(t, T.cinco + 0.4)}>
              🧪
            </Emoji>
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.hojas)}>
          {t < T.golpe ? "las hojas cambian de curva..." : t < T.energia ? "...de golpe, y se cierra" : t < T.cinco ? "no gasta energía en digerir" : "espera cinco toques"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.golpe} x={540} y={960} tam={180} color={C.white} />
    </>
  );
};

// E. ¿Y dónde crece? Solo en una pequeña zona de pantanos alrededor de una ciudad de Carolina del Norte
export const Lugar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#1A3A5A" />
        <path d="M 120 820 L 860 800 L 980 900 L 900 1060 L 760 1180 L 600 1300 L 140 1320 Z" fill="#3A6A3A" stroke="#E8E8E8" strokeWidth={4} opacity={aparece(t, T.yp + 0.3)} />
        <circle cx={780} cy={1160} r={70 + 6 * Math.sin(t * 4)} fill={C.red} opacity={0.35 * aparece(t, T.pantanos)} />
        <circle cx={780} cy={1160} r={14} fill={C.red} opacity={aparece(t, T.pantanos)} />
        <Texto x={460} y={1060} size={46} color={C.white} op={aparece(t, T.carolina)}>
          Carolina del Norte
        </Texto>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.pantanos ? "¿y dónde crece?" : t < T.carolina ? "solo en unos pantanos" : "alrededor de una ciudad de EE. UU."}
        </Texto>
        <Tarjeta x={240} y={1390} w={600} h={100} op={aparece(t, T.carolina + 0.5)}>
          <Texto x={540} y={1456} size={42} color={C.yellow}>
            📍 ~120 km a la redonda
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Particulas t={t} d={T.pantanos} x={780} y={1160} color={C.red} />
    </>
  );
};

// F. Cierre: por eso la planta sabe que cazó algo (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
