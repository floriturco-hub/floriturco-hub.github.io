import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Emoji, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/gallocanta/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Shimmura y Yoshimura (Current Biology, 2013, Universidad de Nagoya): con luz tenue constante
// (12 h luz / 12 h tenue y luego LL), los gallos siguieron cantando antes del amanecer subjetivo; el de mayor rango canta primero.
export const T = {
  antes: 1.96, // Antes
  final: 5.34, // final
  despierta: 9.27, // despierta
  trece: 10.98, // trece
  constante: 14.62, // constante
  siguieron: 16.66, // Siguieron
  amanecer: 19.86, // amanecer
  reloj: 21.96, // reloj
  adelantan: 24.87, // adelantan
  yp: 26.18, // ¿Y
  rango: 28.51, // rango
  esperan: 29.75, // esperan
  marque: 32.15, // marque
  eso: 33.24, // eso
  fin: 34.98, // FIN
};

const NOCHE = "#141C34";

// Gallo de perfil mirando a la derecha; `canta` abre el pico; `rango` tamaño de la cresta
const Gallo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly canta?: number; readonly color?: string }> = ({ x, y, s = 1, t, canta = 0, color = "#E8E0D0" }) => {
  const a = canta * (0.5 + 0.5 * Math.sin(t * 10));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M -90 -20 Q ${-200 - i * 10} ${-140 + i * 40} ${-150 + i * 10} ${-10 + i * 20}`} stroke={["#2A6A4A", "#1A3A6A", "#2A6A4A", "#3A2A1A"][i]} strokeWidth={22} fill="none" strokeLinecap="round" />
      ))}
      <ellipse cx={0} cy={0} rx={130} ry={100} fill={color} />
      <line x1={-20} y1={90} x2={-30} y2={190} stroke="#E0A030" strokeWidth={12} />
      <line x1={30} y1={90} x2={40} y2={190} stroke="#E0A030" strokeWidth={12} />
      <circle cx={110} cy={-110} r={60} fill={color} />
      <path d="M 80 -170 q 15 -40 30 0 q 15 -45 30 0 q 15 -40 25 5" fill="#D82A2A" />
      <path d="M 150 -90 q 10 40 -10 50" fill="#D82A2A" />
      <circle cx={125} cy={-120} r={9} fill="#111" />
      <path d={`M 165 -115 L 215 ${-108 - a * 20} L 168 -100 Z`} fill="#E0A030" />
      <path d={`M 168 -100 L 210 ${-95 + a * 20} L 165 -90 Z`} fill="#E0A030" />
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
    {Array.from({ length: 14 }, (_, i) => (
      <circle key={i} cx={(i * 137) % 1080} cy={620 + ((i * 89) % 300)} r={3} fill="#FFFFFF" opacity={0.6} />
    ))}
    <rect x={-60} y={1300} width={1200} height={220} fill="#2A2A1A" />
    <Gallo x={480} y={1120} t={t} s={1.15} canta={1} />
    <Texto x={860} y={780} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué el gallo madruga tanto?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.antes], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Antes de que salga el sol ya está cantando + bucle abierto (quién decide qué gallo canta primero)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.antes, T.despierta], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
      <circle cx={880} cy={interpolate(t, [T.antes, T.despierta], [1400, 1330], clamp)} r={90} fill="#F0A040" opacity={0.8} />
      <rect x={-60} y={1300} width={1200} height={220} fill="#2A2A1A" />
      <Gallo x={420} y={1120} t={t} s={1.05} canta={t > T.antes + 1.5 ? 1 : 0} />
      <Emoji x={820} y={860} s={100} op={aparece(t, T.antes + 1.5)}>
        🎵
      </Emoji>
      <BucleAbierto t={t} d={T.final} hasta={T.despierta} texto="quién decide quién canta primero: al final" />
    </Lienzo>
  );
};

// C. ¿Lo despierta la luz? 2013, Japón: gallos con luz tenue constante, día y noche
export const Experimento: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.despierta, T.siguieron], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={t < T.constante ? NOCHE : "#3A3A2A"} />
        {t < T.trece ? (
          <g>
            <Emoji x={540} y={860} s={140}>
              💡
            </Emoji>
            <Gallo x={540} y={1180} t={t} s={0.9} />
          </g>
        ) : (
          <g>
            <rect x={160} y={820} width={760} height={560} rx={20} fill="none" stroke={C.grey} strokeWidth={8} />
            <circle cx={540} cy={860} r={28} fill="#F0E090" opacity={aparece(t, T.constante) * 0.8} />
            {[0, 1, 2].map((i) => (
              <Gallo key={i} x={290 + i * 250} y={1200} t={t + i} s={0.5} />
            ))}
            <Texto x={540} y={1450} size={36} color={C.grey} op={aparece(t, T.constante)}>
              ☀️ = 🌙 siempre igual
            </Texto>
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.despierta)}>
          {t < T.trece ? "¿lo despierta la luz?" : t < T.constante ? "2013: científicos japoneses" : "luz tenue constante, día y noche"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.constante} x={540} y={860} tam={120} color={C.yellow} />
    </>
  );
};

// D. Siguieron cantando antes del amanecer: tienen un reloj interno y se adelantan a la luz
export const RelojInt: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.siguieron, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#1E2430" />
        {t < T.reloj ? (
          <g>
            {[0, 1, 2, 3].map((i) => (
              <g key={i} opacity={aparece(t, T.siguieron + i * 0.5)}>
                <rect x={150 + i * 200} y={900} width={160} height={300} rx={14} fill="#2A3040" />
                <Texto x={230 + i * 200} y={960} size={34} color={C.grey}>
                  {`día ${i + 1}`}
                </Texto>
                <Texto x={230 + i * 200} y={1080} size={60} color={C.yellow}>
                  🐓
                </Texto>
                <Texto x={230 + i * 200} y={1160} size={34} color={C.white}>
                  5:00
                </Texto>
              </g>
            ))}
          </g>
        ) : (
          <g>
            <Reloj x={400} y={1080} r={170} frac={((t - T.reloj) * 0.25) % 1} color={C.cyan} />
            <Gallo x={780} y={1140} t={t} s={0.7} canta={aparece(t, T.adelantan)} />
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.siguieron)}>
          {t < T.amanecer ? "siguieron cantando a la misma hora" : t < T.reloj ? "justo antes del amanecer" : t < T.adelantan ? "tienen un reloj interno" : "y se adelantan a la luz"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.reloj} x={400} y={1080} r={240} color={C.cyan} />
    </>
  );
};

// E. ¿Y quién canta primero? El de mayor rango: los demás esperan aunque su reloj ya marque la hora
export const Rango: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const otros = t >= T.marque + 0.8;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
        <rect x={-60} y={1300} width={1200} height={220} fill="#2A2A1A" />
        <Gallo x={540} y={1060} t={t} s={1} canta={aparece(t, T.rango)} color="#F0E8D8" />
        <Emoji x={540} y={800} s={90} op={aparece(t, T.rango)}>
          👑
        </Emoji>
        <Gallo x={200} y={1220} t={t + 1} s={0.5} canta={otros ? 1 : 0} />
        <Gallo x={880} y={1220} t={t + 2} s={0.5} canta={otros ? 1 : 0} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.rango ? "¿y quién canta primero?" : t < T.esperan ? "el gallo de mayor rango" : "los demás esperan su turno"}
        </Texto>
        <Tarjeta x={240} y={1390} w={600} h={100} op={aparece(t, T.marque)}>
          <Texto x={540} y={1456} size={42} color={C.yellow}>
            ⏰ aunque ya sea la hora
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Particulas t={t} d={T.rango} x={540} y={800} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso el gallo madruga tanto (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
