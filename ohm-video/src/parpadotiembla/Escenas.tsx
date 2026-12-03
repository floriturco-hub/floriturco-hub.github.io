import { interpolate } from "remotion";
import { Destello, Onda, Rayo } from "../components/Efectos";
import { BucleAbierto, Emoji, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/parpadotiembla/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Mioquimia palpebral: fasciculaciones del orbicular de los ojos, benignas; desencadenantes
// típicos: estrés, falta de sueño, cafeína, ojo seco. Consultar si persiste semanas, afecta a la cara o cierra el ojo (blefaroespasmo).
export const T = {
  repente: 1.96, // repente
  final: 5.82, // final
  mioquimia: 9.09, // mioquimia
  musculo: 10.40, // músculo
  nervios: 14.51, // nervios
  excitables: 16.58, // excitables
  culpables: 19.05, // culpables
  estres: 20.66, // estrés
  cafe: 22.84, // café
  pantallas: 24.25, // pantallas
  desaparece: 26.62, // desaparece
  notas: 28.95, // notas
  yp: 32.15, // ¿Y
  semanas: 34.18, // semanas
  medico: 38.26, // médico
  eso: 39.13, // eso
  fin: 40.66, // FIN
};

const FONDO = "#1E2634";

// Ojo grande; `tic` 0..1 hace temblar el párpado inferior
const Ojo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly tic?: number; readonly musculo?: number; readonly cierre?: number }> = ({ x, y, s = 1, tic = 0, musculo = 0, cierre = 0 }) => {
  const d = tic * 14;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={300} ry={210} fill="none" stroke={C.red} strokeWidth={34} opacity={0.55 * musculo} />
      <path d={`M -240 0 Q 0 -190 240 0 Q 0 ${170 - d} -240 0 Z`} fill="#F4F0E8" />
      <circle cx={0} cy={-6} r={88} fill="#5A3A22" />
      <circle cx={0} cy={-6} r={42} fill="#111" />
      <circle cx={26} cy={-34} r={16} fill="#FFF" />
      <path d={`M -240 0 Q 0 ${-190 + 380 * cierre} 240 0 Q 0 -230 -240 0 Z`} fill="#E0B090" />
      <path d={`M -250 0 Q 0 ${180 - d} 250 0`} stroke="#B07A5A" strokeWidth={14} fill="none" />
      <path d="M -250 0 Q 0 -200 250 0" stroke="#3A2A1A" strokeWidth={12} fill="none" />
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Ojo x={540} y={1060} s={1.3} tic={Math.abs(Math.sin(t * 18)) * (Math.sin(t * 2) > 0 ? 1 : 0)} />
    <Texto x={900} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué te tiembla el párpado?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.repente], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. De repente da saltitos y no puedes pararlo + bucle abierto (cuándo preocuparse)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.repente, T.mioquimia], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Ojo x={540} y={1040} s={1.2} tic={Math.abs(Math.sin(t * 22))} />
      <Texto x={540} y={1400} size={44} color={C.yellow} op={aparece(t, T.repente + 0.6)}>
        tic, tic, tic...
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.mioquimia} texto="cuándo preocuparte: al final" />
    </Lienzo>
  );
};

// C. Mioquimia: el músculo que rodea el ojo se contrae solo; nervios demasiado excitables disparan señales sueltas
export const Musculo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mioquimia, T.culpables], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Ojo x={540} y={1060} s={1.1} tic={Math.abs(Math.sin(t * 20))} musculo={aparece(t, T.musculo)} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.mioquimia)}>
          {t < T.musculo ? "se llama mioquimia" : t < T.nervios ? "el músculo se contrae solo" : t < T.excitables ? "sus nervios..." : "disparan señales sueltas"}
        </Texto>
      </Lienzo>
      {t >= T.excitables && [0, 1, 2].map((i) => <Rayo key={i} t={t} d={T.excitables + i * 0.5} x1={140 + i * 40} y1={760} x2={300 + i * 120} y2={1060} semilla={`n${i}`} color={C.yellow} />)}
      <Destello t={t} d={T.mioquimia} x={540} y={650} tam={110} color={C.yellow} />
    </>
  );
};

// D. Culpables: estrés, dormir poco, café y pantallas; desaparece en días; los demás casi no lo ven
export const Culpables: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const items: readonly [string, number][] = [
    ["😫", T.estres],
    ["😴", T.estres + 0.6],
    ["☕", T.cafe],
    ["📱", T.pantallas],
  ];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.culpables, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.notas ? (
          <g>
            {items.map(([e, d], i) => (
              <Emoji key={e} x={i % 2 ? 760 : 320} y={i < 2 ? 900 : 1220} s={190} op={aparece(t, d) * (t >= T.desaparece ? 0.35 : 1)}>
                {e}
              </Emoji>
            ))}
          </g>
        ) : (
          <g>
            <Persona x={300} y={1260} s={1.8} color="#5A6A8A" />
            <Persona x={780} y={1260} s={1.8} color="#8A6A5A" />
            <Emoji x={300} y={960} s={90}>
              😣
            </Emoji>
            <Emoji x={780} y={960} s={90}>
              🙂
            </Emoji>
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.culpables)}>
          {t < T.desaparece ? "los culpables más comunes" : t < T.notas ? "se va en unos días si descansas" : "tú lo notas, los demás casi no"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.desaparece} x={540} y={1060} tam={120} color={C.cyan} />
    </>
  );
};

// E. ¿Y cuándo preocuparse? Si dura semanas, se extiende a la cara o cierra el ojo: médico
export const Medico: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Ojo x={540} y={1000} s={0.9} tic={Math.abs(Math.sin(t * 20))} cierre={interpolate(t, [T.semanas + 2.2, T.semanas + 2.8], [0, 0.9], clamp)} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.semanas ? "¿y cuándo preocuparse?" : "semanas, la cara o cierra el ojo"}
        </Texto>
        <Tarjeta x={240} y={1380} w={600} h={110} op={aparece(t, T.medico - 0.4)}>
          <Texto x={540} y={1450} size={46} color={C.yellow}>
            🩺 consulta al médico
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.semanas} x={540} y={1000} r={300} color={C.red} />
    </>
  );
};

// F. Cierre: por eso te tiembla el párpado (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
