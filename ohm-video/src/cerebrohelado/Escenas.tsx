import { interpolate } from "remotion";
import { Destello, Onda, Particulas, Rayo } from "../components/Efectos";
import { BucleAbierto, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cerebrohelado/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Ganglioneuralgia esfenopalatina («cerebro congelado»).
export const T = {
  duele: 0.76, // duele
  granizado: 2.02, // granizado
  punzada: 3.94, // punzada
  frente: 4.66, // frente
  final: 5.50, // final
  frio: 7.74, // frío
  paladar: 8.86, // paladar
  vasos: 10.16, // vasos
  contraen: 12.36, // contraen
  dilatan: 14.56, // dilatan
  brusco: 16.42, // brusco
  nervio: 17.50, // nervio
  trigemino: 18.62, // trigémino
  frente2: 20.94, // frente
  confunde: 22.18, // confunde
  boca: 24.84, // boca
  congelado: 26.72, // congelado
  enfria: 28.52, // enfría
  minuto: 29.94, // minuto
  truco2: 30.94, // truco
  pega: 31.58, // Pega
  tibio: 33.36, // tibio
  calientas: 34.04, // calientas
  eso: 36.56, // eso
  fin: 37.74, // FIN
};

const PIEL = "#E8B48E";
const HIELO = "#8AD8FF";

// Cabeza de perfil mirando a la derecha; dolor = rayo en la frente
const Cabeza: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly corte?: number }> = ({ x, y, s = 1, corte = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -180 60 Q -200 -200 0 -220 Q 180 -220 200 -60 L 230 0 L 200 20 L 210 70 Q 200 130 150 140 L 150 230 L -60 230 Q -170 180 -180 60 Z" fill={PIEL} />
    <path d="M -180 -40 Q -160 -230 40 -230 Q 160 -220 190 -120 Q 60 -170 -60 -120 Z" fill="#3A2A20" />
    <circle cx={120} cy={-50} r={12} fill="#2A2020" />
    <g opacity={corte}>
      <path d="M 40 60 Q 120 40 200 60 L 200 90 Q 120 80 40 100 Z" fill="#A84050" />
      <path d="M 40 60 Q 120 30 200 50" stroke="#F2A0A8" strokeWidth={14} fill="none" />
    </g>
  </g>
);

const Vaso: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -70 -110 L 70 -110 L 55 120 L -55 120 Z" fill={HIELO} opacity={0.85} />
    <ellipse cx={0} cy={-110} rx={70} ry={20} fill="#BFF0FF" />
    <rect x={10} y={-220} width={14} height={140} rx={7} fill={C.red} transform="rotate(12 17 -150)" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Cabeza x={420} y={1060} s={1.3} />
    <Vaso x={820} y={1180} s={1} />
    <path d="M 500 830 L 540 790 L 530 840 L 580 810" stroke={C.yellow} strokeWidth={10} fill="none" opacity={0.6 + 0.4 * Math.sin(t * 8)} strokeLinecap="round" />
    <Texto x={820} y={800} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué el helado duele?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.granizado], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={HIELO} />
    </>
  );
};

// B. Un granizado muy rápido: punzada en la frente + bucle abierto (el truco de la lengua)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.granizado, T.frio], [1, 1.05])}>
        <Cabeza x={420} y={1080} s={1.3} />
        <Vaso x={720} y={1180} s={0.9} />
        <Texto x={540} y={1440} size={44} color={C.yellow} op={aparece(t, T.punzada)}>
          ¡punzada en la frente!
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.frio} texto="el truco de la lengua: al final" />
      </Lienzo>
      <Rayo t={t} d={T.punzada} x1={460} y1={760} x2={600} y2={880} color={C.yellow} semilla="cp" />
      <Destello t={t} d={T.frente} x={560} y={820} tam={110} color={C.yellow} />
    </>
  );
};

// C. El frío toca el paladar: los vasos se contraen y luego se dilatan de golpe
export const Paladar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ancho = interpolate(t, [T.contraen - 0.2, T.contraen + 0.4, T.dilatan - 0.1, T.dilatan + 0.4], [12, 4, 4, 22], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.frio, T.brusco], [1, 1.05])}>
        <Cabeza x={420} y={1060} s={1.4} corte={aparece(t, T.paladar - 0.2)} />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M ${500 + i * 40} ${1130 - i * 6} q 30 -30 60 0 q 30 30 60 0`} stroke={C.red} strokeWidth={ancho} fill="none" opacity={aparece(t, T.vasos)} strokeLinecap="round" />
        ))}
        <Texto x={540} y={680} size={40} color={HIELO} op={aparece(t, T.paladar)}>
          el frío toca el paladar
        </Texto>
        <Texto x={540} y={1440} size={38} color={C.red} op={aparece(t, T.contraen)}>
          {t < T.dilatan ? "los vasos se contraen..." : "...y se dilatan de golpe"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.dilatan} x={640} y={1120} r={200} color={C.red} />
    </>
  );
};

// D. Lo detecta el nervio trigémino, que también lleva las sensaciones de la frente
export const Nervio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = ((t - T.nervio) * 0.8) % 1;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.brusco, T.confunde], [1, 1.05])}>
        <Cabeza x={420} y={1060} s={1.4} corte={1} />
        <path d="M 600 1130 Q 520 1000 560 900 Q 600 820 680 800" stroke={C.yellow} strokeWidth={10} fill="none" opacity={aparece(t, T.nervio)} filter="url(#brillo)" />
        {t > T.nervio ? <circle cx={600 - 40 * Math.sin(p * 3)} cy={1130 - 330 * p} r={16} fill="#FFFFFF" filter="url(#brillo)" /> : null}
        <Tarjeta x={190} y={620} w={700} h={100} op={aparece(t, T.trigemino - 0.3)}>
          <Texto x={540} y={685} size={42} color={C.yellow}>
            nervio trigémino
          </Texto>
        </Tarjeta>
        <Texto x={760} y={760} size={32} color={C.white} op={aparece(t, T.frente2)}>
          ← también la frente
        </Texto>
      </Lienzo>
    </>
  );
};

// E. El cerebro se confunde: dolor en la frente. «Cerebro congelado», aunque no se enfría. Dura < 1 min
export const Confunde: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.confunde, T.truco2], [1, 1.05])}>
        <g transform="translate(540 1000)">
          <ellipse rx={230} ry={170} fill="#F2A0B8" />
          <path d="M -170 -20 Q -100 -100 -20 -30 Q 60 -110 150 -20 M -150 60 Q -60 10 20 60 Q 100 20 170 60" stroke="#C86A8A" strokeWidth={10} fill="none" />
          <Texto x={0} y={30} size={100} color="#7A2A4A" op={aparece(t, T.confunde)}>
            ?
          </Texto>
        </g>
        <Texto x={540} y={680} size={38} color={C.white} op={aparece(t, T.boca)}>
          duele la frente, no la boca
        </Texto>
        <Tarjeta x={190} y={1230} w={700} h={100} op={aparece(t, T.congelado - 0.2)}>
          <Texto x={540} y={1295} size={40} color={HIELO}>
            «cerebro congelado»
          </Texto>
        </Tarjeta>
        <Visto x={860} y={860} s={44} op={aparece(t, T.enfria)} />
        <Texto x={540} y={1430} size={34} color={C.white} op={aparece(t, T.minuto)}>
          dura menos de un minuto
        </Texto>
      </Lienzo>
    </>
  );
};

// F. El truco: lengua al paladar o algo tibio; calientas la zona y el dolor se va antes
export const Truco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const calor = aparece(t, T.calientas);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.truco2, T.eso], [1, 1.06])}>
        <Cabeza x={400} y={1060} s={1.4} corte={1} />
        <path d="M 470 1140 Q 560 1060 650 1110" stroke="#F28AA0" strokeWidth={34} fill="none" strokeLinecap="round" opacity={aparece(t, T.pega)} />
        <circle cx={600} cy={1100} r={60 + 30 * calor} fill={C.orange} opacity={0.35 * calor} filter="url(#brillo)" />
        <g opacity={aparece(t, T.tibio)}>
          <rect x={790} y={1120} width={150} height={170} rx={20} fill="#E9EEF5" />
          <path d="M 940 1160 Q 990 1180 940 1240" stroke="#E9EEF5" strokeWidth={14} fill="none" />
          {[0, 1].map((i) => {
            const u = (t * 0.6 + i / 2) % 1;
            return <path key={i} d={`M ${840 + i * 40} ${1100 - u * 120} q 15 -25 0 -50`} stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={1 - u} />;
          })}
        </g>
        <Texto x={540} y={680} size={40} color={C.yellow} op={aparece(t, T.pega)}>
          lengua al paladar
        </Texto>
        <Texto x={540} y={1440} size={36} color={C.orange} op={aparece(t, T.calientas)}>
          el dolor se va antes
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.calientas} x={600} y={1100} n={20} semilla="tb" velocidad={220} gravedad={0} vida={0.8} duracion={0.3} colores={[C.orange, C.yellow]} />
    </>
  );
};

// G. Cierre: por eso el helado duele (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
