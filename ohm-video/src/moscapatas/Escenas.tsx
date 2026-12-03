import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/moscapatas/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Musca domestica: quimiorreceptores gustativos en los tarsos; acicalamiento en secuencia
// (patas delanteras, cabeza, alas, patas traseras; Seeds et al., eLife 2014). Digestión extraoral: regurgita saliva y sorbe con la probóscide.
export const T = {
  posa: 1.89, // posa
  final: 5.24, // final
  saborean: 9.05, // saborean
  sensores: 12.76, // sensores
  posarse: 14.07, // posarse
  pegan: 17.60, // pegan
  ensucian: 20.95, // ensucian
  limpiarlas: 24.29, // limpiarlas
  delanteras: 25.67, // delanteras
  cabeza: 26.95, // cabeza
  traseras: 29.09, // traseras
  yp: 29.96, // ¿Y
  dientes: 31.53, // dientes
  saliva: 32.69, // saliva
  sorbe: 35.34, // sorbe
  eso: 37.82, // eso
  fin: 39.64, // FIN
};

const FONDO = "#24282E";

// Mosca vista desde arriba; `frota` 0..1 junta las patas delanteras
const Mosca: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly frota?: number; readonly sucia?: number; readonly zona?: number }> = ({ x, y, s = 1, t, frota = 0, sucia = 0, zona = 0 }) => {
  const f = frota * Math.sin(t * 18) * 14;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-1, 1].map((l) => (
        <g key={l}>
          <path d={`M ${l * 30} -40 L ${l * (90 - frota * 50) + f * l} -130 L ${l * (40 - frota * 30) + f} -190`} stroke={zona === 1 ? C.yellow : "#2A2A2A"} strokeWidth={10} fill="none" strokeLinecap="round" />
          <path d={`M ${l * 40} 0 L ${l * 130} -10 L ${l * 170} 60`} stroke="#2A2A2A" strokeWidth={10} fill="none" strokeLinecap="round" />
          <path d={`M ${l * 30} 40 L ${l * 110} 110 L ${l * 120} 200`} stroke={zona === 4 ? C.yellow : "#2A2A2A"} strokeWidth={10} fill="none" strokeLinecap="round" />
          <ellipse cx={l * 90} cy={40} rx={110} ry={44} fill={zona === 3 ? "#F0E070" : "#C8D8E8"} opacity={0.55} transform={`rotate(${l * 30} ${l * 90} 40)`} />
        </g>
      ))}
      <ellipse cx={0} cy={50} rx={52} ry={90} fill="#3A3A3A" />
      <ellipse cx={0} cy={-20} rx={50} ry={46} fill="#4A4A4A" />
      <circle cx={0} cy={-80} r={42} fill={zona === 2 ? "#6A5A2A" : "#3A3A3A"} />
      <circle cx={-30} cy={-92} r={26} fill="#A82A2A" />
      <circle cx={30} cy={-92} r={26} fill="#A82A2A" />
      {sucia > 0 &&
        Array.from({ length: 10 }, (_, i) => (
          <circle key={i} cx={-120 + ((i * 53) % 240)} cy={-170 + ((i * 71) % 360)} r={7} fill="#E0C060" opacity={sucia} />
        ))}
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <ellipse cx={540} cy={1300} rx={360} ry={90} fill="#E8E0D0" />
    <Emoji x={540} y={1250} s={150}>
      🍰
    </Emoji>
    <Mosca x={540} y={980} t={t} s={1.1} frota={1} />
    <Texto x={880} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué se frota las patas?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.posa], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Se posa en tu comida y se frota las patas como si tramara algo + bucle abierto (por qué escupe)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.posa, T.saborean], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <ellipse cx={540} cy={1300} rx={360} ry={90} fill="#E8E0D0" />
      <Emoji x={540} y={1250} s={150}>
        🍰
      </Emoji>
      <Mosca x={540} y={interpolate(t, [T.posa, T.posa + 0.8], [760, 1000], clamp)} t={t} frota={t > T.posa + 1.1 ? 1 : 0} />
      <Emoji x={860} y={860} s={100} op={aparece(t, T.posa + 2.2)}>
        😈
      </Emoji>
      <BucleAbierto t={t} d={T.final} hasta={T.saborean} texto="por qué escupe en tu comida: al final" />
    </Lienzo>
  );
};

// C. Saborean con los pies: pelitos con sensores de sabor; pero los pelos se pegan a todo
export const Pies: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.saborean, T.ensucian], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.pegan ? (
          <g>
            <rect x={300} y={760} width={60} height={560} rx={24} fill="#2A2A2A" />
            {Array.from({ length: 12 }, (_, i) => (
              <line key={i} x1={i % 2 ? 360 : 300} y1={800 + i * 42} x2={i % 2 ? 430 : 230} y2={780 + i * 42} stroke="#5A5A5A" strokeWidth={6} />
            ))}
            {Array.from({ length: 12 }, (_, i) => (
              <circle key={`s${i}`} cx={i % 2 ? 430 : 230} cy={780 + i * 42} r={10} fill={C.cyan} opacity={aparece(t, T.sensores + i * 0.05)} />
            ))}
            <Emoji x={760} y={1100} s={160} op={aparece(t, T.posarse)}>
              👅
            </Emoji>
          </g>
        ) : (
          <g>
            <Mosca x={540} y={1060} t={t} s={1.2} sucia={aparece(t, T.pegan)} />
            <Texto x={540} y={1460} size={36} color={C.grey} op={aparece(t, T.pegan + 0.6)}>
              polvo, polen y restos
            </Texto>
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.saborean)}>
          {t < T.sensores ? "saborean con los pies" : t < T.posarse ? "pelitos con sensores de sabor" : t < T.pegan ? "al posarse, ya saben si es comida" : "pero esos pelos se pegan a todo"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.sensores} x={330} y={1040} r={260} color={C.cyan} />
    </>
  );
};

// D. Sucios, los sensores fallan: se frota para limpiarlos, en orden: delanteras, cabeza y alas, traseras
export const Limpieza: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const zona = t < T.delanteras ? 0 : t < T.cabeza ? 1 : t < T.cabeza + 0.9 ? 2 : t < T.traseras ? 3 : 4;
  const sucia = interpolate(t, [T.limpiarlas, T.yp], [1, 0], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ensucian, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Mosca x={540} y={1060} t={t} s={1.2} frota={t >= T.limpiarlas ? 1 : 0} sucia={sucia} zona={zona} />
        {t < T.limpiarlas && (
          <Emoji x={860} y={860} s={100}>
            ⚠️
          </Emoji>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.ensucian)}>
          {t < T.limpiarlas ? "si se ensucian, sus sensores fallan" : t < T.delanteras ? "se frota para limpiarlas" : t < T.cabeza ? "1. las delanteras" : t < T.traseras ? "2. la cabeza y las alas" : "3. las traseras"}
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.limpiarlas + 0.3} x={540} y={900} color={C.yellow} />
    </>
  );
};

// E. ¿Y por qué escupe? No tiene dientes: suelta saliva para disolver la comida y la sorbe como esponja
export const Escupe: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const charco = interpolate(t, [T.saliva, T.sorbe], [0, 1], clamp) * (1 - interpolate(t, [T.sorbe, T.sorbe + 1.5], [0, 1], clamp));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <rect x={240} y={1200} width={600} height={120} rx={20} fill="#E8D0A0" />
        <ellipse cx={540} cy={1200} rx={180 * charco} ry={30 * charco} fill="#C8E0F0" opacity={0.8} />
        <Mosca x={540} y={1000} t={t} s={0.9} />
        {t < T.saliva && (
          <Emoji x={860} y={860} s={100} op={aparece(t, T.dientes)}>
            🦷
          </Emoji>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.dientes ? "¿y por qué escupe?" : t < T.saliva ? "no tiene dientes" : t < T.sorbe ? "saliva para disolver la comida" : "y la sorbe como una esponja"}
        </Texto>
        <Tarjeta x={240} y={1390} w={600} h={100} op={aparece(t, T.sorbe)}>
          <Texto x={540} y={1456} size={42} color={C.yellow}>
            🧽 boca esponja
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.saliva + 0.4} x={540} y={1200} tam={120} color={C.cyan} />
    </>
  );
};

// F. Cierre: por eso la mosca se frota las patas (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
