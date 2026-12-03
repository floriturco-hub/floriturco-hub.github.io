import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cielooscuro/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Paradoja de Olbers: en un universo infinito, eterno y estático lleno de estrellas, el cielo
// brillaría como el Sol; la edad finita (~13.800 millones de años) y la expansión lo resuelven. Poe lo intuyó en «Eureka» (1848).
export const T = {
  siglos: 3.46, // siglos
  final: 5.09, // final
  infinito: 8.51, // infinito
  chocando: 13.71, // chocando
  cielo: 15.64, // cielo
  olbers: 19.05, // Olbers
  edad: 22.33, // edad
  trece: 23.20, // trece
  lejanas: 26.98, // lejanas
  expande: 30.51, // expande
  invisible: 33.67, // invisible
  yp: 34.69, // ¿Y
  poe: 36.66, // Poe
  eso: 39.85, // eso
  fin: 41.38, // FIN
};

const NOCHE = "#05061A";

const Estrellas: React.FC<{ readonly t: number; readonly n?: number }> = ({ t, n = 60 }) => (
  <>
    {Array.from({ length: n }, (_, i) => (
      <circle key={i} cx={(i * 137) % 1140 - 30} cy={570 + ((i * 89) % 940)} r={2 + (i % 3)} fill="#FFFFFF" opacity={0.5 + 0.5 * Math.sin(t * 2 + i)} />
    ))}
  </>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
    <Estrellas t={t} />
    <path d="M -60 1400 Q 300 1340 540 1380 Q 800 1420 1140 1360 L 1140 1520 L -60 1520 Z" fill="#0A0A10" />
    <Persona x={540} y={1430} s={0.7} color="#1A1A2A" />
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué la noche es oscura?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.siglos], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Parece obvio, pero tardamos siglos en responderlo + bucle abierto (quién lo adivinó primero)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.siglos, T.infinito], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
      <Estrellas t={t} />
      <Tarjeta x={190} y={1000} w={700} h={100} op={aparece(t, T.siglos)}>
        <Texto x={540} y={1066} size={42} color={C.yellow}>
          siglos sin respuesta
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.infinito} texto="quién lo adivinó primero: al final" />
    </Lienzo>
  );
};

// C. Universo infinito y eterno lleno de estrellas: cada mirada acabaría en una estrella y el cielo brillaría como el Sol
export const Paradoja: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const brillo = interpolate(t, [T.cielo - 0.3, T.cielo + 1.2], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.infinito, T.edad], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
        <rect x={-60} y={560} width={1200} height={960} fill="#F8E8A8" opacity={brillo} />
        <Estrellas t={t} n={60 + Math.round(interpolate(t, [T.infinito, T.chocando], [0, 140], clamp))} />
        <circle cx={540} cy={1300} r={20} fill="#7FD0FF" />
        <g opacity={aparece(t, T.chocando) * (1 - brillo)}>
          {Array.from({ length: 9 }, (_, i) => {
            const a = -Math.PI * (0.1 + 0.8 * (i / 8));
            return <line key={i} x1={540} y1={1300} x2={540 + Math.cos(a) * 640} y2={1300 + Math.sin(a) * 640} stroke={C.yellow} strokeWidth={4} strokeDasharray="12 10" />;
          })}
        </g>
        <Texto x={540} y={650} size={44} color={brillo > 0.5 ? "#3A2A0A" : C.white} op={aparece(t, T.infinito)}>
          infinito y lleno de estrellas
        </Texto>
        <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.olbers)}>
          <Texto x={540} y={1446} size={40} color={C.yellow}>
            paradoja de Olbers
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.cielo} x={540} y={900} tam={160} color={C.white} />
    </>
  );
};

// D. El universo tiene una edad (~13.800 millones de años): la luz de las estrellas más lejanas aún no ha llegado
export const Edad: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.edad, T.expande], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
      <circle cx={540} cy={1120} r={300} fill="#0E1238" stroke="#5A6AC8" strokeWidth={4} strokeDasharray="14 10" opacity={aparece(t, T.lejanas)} />
      <Estrellas t={t} n={40} />
      <circle cx={540} cy={1120} r={16} fill="#7FD0FF" />
      {[0, 1, 2].map((i) => {
        const a = 0.6 + i * 1.9;
        const p = ((t - T.lejanas) * 0.4 + i * 0.3) % 1;
        return (
          <g key={i} opacity={aparece(t, T.lejanas)}>
            <circle cx={540 + Math.cos(a) * 460} cy={1120 + Math.sin(a) * 300} r={8} fill={C.yellow} />
            <circle cx={540 + Math.cos(a) * (460 - 150 * p)} cy={1120 + Math.sin(a) * (300 - 100 * p)} r={6} fill={C.yellow} opacity={0.7} />
          </g>
        );
      })}
      <Cifra x={540} y={760} texto="13.800" sub="millones de años" op={aparece(t, T.trece)} />
      <Texto x={540} y={1470} size={38} color={C.white} op={aparece(t, T.lejanas)}>
        su luz aún no llega
      </Texto>
    </Lienzo>
  );
};

// E. El universo se expande: la luz más antigua se estira hasta volverse invisible
export const Expande: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const e = interpolate(t, [T.expande, T.invisible + 0.5], [0, 1], clamp);
  const col = e < 0.4 ? C.yellow : e < 0.8 ? C.red : "#5A2A2A";
  return (
    <Lienzo zoom={interpolate(t, [T.expande, T.yp], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
      <path
        d={`M 80 1060 ${Array.from({ length: 160 }, (_, i) => `L ${80 + i * 5.8} ${1060 + 80 * Math.sin((i * 0.4) / (1 + 3 * e) - t * 3)}`).join(" ")}`}
        stroke={col}
        strokeWidth={8}
        fill="none"
        opacity={1 - 0.7 * aparece(t, T.invisible)}
      />
      <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.expande)}>
        el universo se expande
      </Texto>
      <Tarjeta x={190} y={1300} w={700} h={100} op={aparece(t, T.invisible)}>
        <Texto x={540} y={1366} size={40} color={C.cyan}>
          la luz se estira: invisible
        </Texto>
      </Tarjeta>
    </Lienzo>
  );
};

// F. ¿Y quién lo adivinó? Edgar Allan Poe, el escritor de terror, en el siglo XIX
export const Poe: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#1A1210" />
        <Estrellas t={t} n={20} />
        <g transform="translate(540 1180)" opacity={aparece(t, T.poe)}>
          <rect x={-260} y={-160} width={520} height={330} rx={14} fill="#E8D8B0" />
          <line x1={0} y1={-160} x2={0} y2={170} stroke="#B8A880" strokeWidth={6} />
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1={40} y1={-100 + i * 50} x2={220} y2={-100 + i * 50} stroke="#8A7A5A" strokeWidth={6} />
          ))}
          <path d={`M -160 120 Q -120 ${-40 + 6 * Math.sin(t * 3)} -60 -140`} stroke="#3A2A1A" strokeWidth={8} fill="none" />
          <path d="M -60 -140 Q -20 -170 -10 -120 Q -50 -110 -60 -140 Z" fill="#F0F0F0" />
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          ¿quién lo adivinó?
        </Texto>
        <Tarjeta x={190} y={760} w={700} h={110} op={aparece(t, T.poe)}>
          <Texto x={540} y={832} size={46} color={C.yellow}>
            Edgar Allan Poe
          </Texto>
        </Tarjeta>
        <Texto x={540} y={1440} size={38} color={C.white} op={aparece(t, T.poe + 1)}>
          escritor de terror, siglo XIX
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.poe} x={540} y={1180} r={300} color={C.yellow} />
    </>
  );
};

// G. Cierre: por eso la noche es oscura (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
