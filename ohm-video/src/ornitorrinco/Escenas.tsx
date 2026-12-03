import { interpolate } from "remotion";
import { Destello, Onda, Rayo } from "../components/Efectos";
import { BucleAbierto, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/ornitorrinco/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). George Shaw (1799) sospechó un fraude taxidérmico. Monotrema: pone huevos, leche por parches de la
// piel (sin pezones), electrorrecepción en el pico; cierra ojos, oídos y nariz al bucear. Espolón venenoso en machos.
export const T = {
  pico: 1.46, // Pico
  final: 5.38, // final
  disecado: 9.82, // disecado
  broma: 12.73, // broma
  real: 14.18, // real
  mamifero: 15.18, // mamífero
  huevos: 17.82, // huevos
  pezones: 18.98, // pezones
  piel: 20.87, // piel
  blando: 24.14, // blando
  electricas: 25.82, // eléctricas
  cerrados: 29.78, // cerrados
  yp: 30.55, // ¿Y
  espolon: 32.51, // espolón
  semanas: 35.38, // semanas
  eso: 37.20, // eso
  fin: 39.20, // FIN
};

const FONDO = "#1A2A30";

// Ornitorrinco de perfil (mirando a la derecha); `costuras` muestra «puntadas»
const Orni: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly costuras?: number; readonly espolon?: number }> = ({ x, y, s = 1, t, costuras = 0, espolon = 0 }) => (
  <g transform={`translate(${x} ${y + 5 * Math.sin(t * 2)}) scale(${s})`}>
    <ellipse cx={-250} cy={10} rx={110} ry={46} fill="#3A2A1A" />
    <ellipse cx={0} cy={0} rx={200} ry={90} fill="#7A5A3A" />
    <path d="M 170 -30 Q 340 -40 360 0 Q 340 40 170 30 Z" fill="#2A2A2A" />
    <circle cx={160} cy={-30} r={10} fill="#111" />
    {[-120, 120].map((px) => (
      <path key={px} d={`M ${px - 30} 70 L ${px + 40} 70 L ${px + 60} 110 L ${px - 50} 110 Z`} fill="#5A3A2A" />
    ))}
    <path d="M -130 100 l -20 30" stroke={C.red} strokeWidth={10} strokeLinecap="round" opacity={espolon} />
    <g opacity={costuras} stroke={C.white} strokeWidth={5}>
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1={160 + i * 0} y1={-40 + i * 25} x2={185} y2={-30 + i * 25} />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <line key={`b${i}`} x1={-190} y1={-20 + i * 20} x2={-165} y2={-10 + i * 20} />
      ))}
    </g>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Orni x={480} y={1100} t={t} s={1.2} />
    <Texto x={860} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿qué animal es este?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.pico], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Pico de pato, cola de castor y patas de nutria + bucle abierto (qué esconde en las patas traseras)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.pico, T.disecado], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Orni x={500} y={1140} t={t} s={1.1} />
      <Emoji x={880} y={860} s={110} op={aparece(t, T.pico)}>
        🦆
      </Emoji>
      <Emoji x={180} y={860} s={110} op={aparece(t, T.pico + 1)}>
        🦫
      </Emoji>
      <Emoji x={540} y={1400} s={110} op={aparece(t, T.pico + 2.2)}>
        🦦
      </Emoji>
      <BucleAbierto t={t} d={T.final} hasta={T.disecado} texto="qué esconde en las patas: al final" />
    </Lienzo>
  );
};

// C. Al llegar disecado a Inglaterra creyeron que era una broma cosida; es real: mamífero que pone huevos
export const Broma: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.disecado, T.pezones], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Orni x={460} y={1080} t={t} s={1.1} costuras={aparece(t, T.broma) * (t < T.real ? 1 : 0)} />
        {t >= T.huevos - 0.4 &&
          [0, 1].map((i) => <ellipse key={i} cx={720 + i * 90} cy={1300} rx={34} ry={44} fill="#F0E8D0" opacity={aparece(t, T.huevos - 0.4)} />)}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.disecado)}>
          {t < T.broma ? "Inglaterra, 1799" : t < T.real ? "¿una broma cosida?" : t < T.mamifero ? "pero es real" : t < T.huevos ? "un mamífero..." : "...que pone huevos"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.real} x={460} y={1080} tam={140} color={C.yellow} />
    </>
  );
};

// D. Sin pezones: la leche sale por la piel. El pico es blando y detecta electricidad; caza con los ojos cerrados
export const Pico: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pezones, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.blando ? (
          <g>
            <Orni x={540} y={1100} t={t} s={1.1} />
            {Array.from({ length: 6 }, (_, i) => (
              <circle key={i} cx={460 + i * 30} cy={1190 + ((t * 40 + i * 20) % 60)} r={9} fill="#FFFFFF" opacity={aparece(t, T.piel)} />
            ))}
          </g>
        ) : (
          <g>
            <rect x={-60} y={760} width={1200} height={760} fill="#1A4A5A" opacity={0.6} />
            <Orni x={340} y={1100} t={t} s={1} />
            <Emoji x={860} y={1180} s={100}>
              🦐
            </Emoji>
            {[0, 1, 2].map((i) => (
              <circle key={i} cx={860} cy={1180} r={60 + ((t * 120 + i * 60) % 180)} fill="none" stroke={C.yellow} strokeWidth={4} opacity={aparece(t, T.electricas) * (1 - ((t * 120 + i * 60) % 180) / 180)} />
            ))}
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.pezones)}>
          {t < T.piel ? "no tiene pezones" : t < T.blando ? "la leche sale por la piel" : t < T.electricas ? "su pico es blando" : t < T.cerrados ? "detecta electricidad" : "caza con los ojos cerrados"}
        </Texto>
      </Lienzo>
      {t >= T.electricas && <Rayo t={t} d={T.electricas} x1={860} y1={1180} x2={700} y2={1100} semilla="pico" color={C.yellow} />}
    </>
  );
};

// E. ¿Y las patas? Los machos tienen un espolón con veneno: semanas sin mover el brazo
export const Espolon: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Orni x={540} y={1060} t={t} s={1.3} espolon={aparece(t, T.espolon)} />
        <circle cx={540 - 130 * 1.3 - 10} cy={1060 + 120 * 1.3} r={50} fill="none" stroke={C.red} strokeWidth={6} opacity={aparece(t, T.espolon)} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.espolon ? "¿y las patas?" : "un espolón venenoso"}
        </Texto>
        <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.semanas)}>
          <Texto x={540} y={1446} size={42} color={C.yellow}>
            ☠️ semanas de dolor
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.espolon} x={360} y={1220} r={200} color={C.red} />
    </>
  );
};

// F. Cierre: por eso el ornitorrinco parece una broma (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
