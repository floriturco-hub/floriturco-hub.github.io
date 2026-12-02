import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/apio/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Masticar chicle: ~11 kcal/h (Levine y col., 1999).
export const T = {
  negativas: 1.08, // negativas
  masticarlo: 2.54, // masticarlo
  energia: 4.52, // energía
  final: 6.10, // final
  tallo: 9.00, // tallo
  seis: 10.10, // 6
  agua: 11.98, // agua
  digerir: 13.16, // Digerir
  diez: 15.96, // 10
  menos: 19.28, // menos
  ganas: 21.36, // ganas
  ningun: 22.42, // ningún
  masticarlo2: 25.10, // masticarlo
  estudio: 26.34, // estudio
  once: 28.58, // 11
  minuto: 31.58, // minuto
  llega: 32.38, // llega
  ligero: 34.86, // ligero
  apio2: 35.80, // apio
  fin: 37.54, // FIN
};

const VERDE = "#8BC34A";

const Apio: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly r?: number; readonly mordido?: number }> = ({ x, y, s = 1, r = 0, mordido = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d={`M -40 300 L -30 ${-200 + 120 * mordido} Q 0 ${-215 + 120 * mordido} 30 ${-200 + 120 * mordido} L 40 300 Q 0 320 -40 300 Z`} fill={VERDE} />
    {[-20, 0, 20].map((dx) => (
      <line key={dx} x1={dx} y1={290} x2={dx * 0.8} y2={-190 + 120 * mordido} stroke="#689F38" strokeWidth={5} />
    ))}
    {mordido < 0.5 ? (
      <g>
        <path d="M -30 -200 Q -90 -280 -60 -340 Q -20 -300 -10 -210 Z" fill="#7CB342" />
        <path d="M 30 -200 Q 90 -290 50 -350 Q 10 -300 10 -210 Z" fill="#9CCC65" />
        <path d="M 0 -210 Q -10 -320 20 -380 Q 40 -300 10 -210 Z" fill="#8BC34A" />
      </g>
    ) : null}
  </g>
);

const Balanza: React.FC<{ readonly entra: number; readonly sale: number; readonly op?: number }> = ({ entra, sale, op = 1 }) => {
  const ang = Math.max(-16, Math.min(16, (sale - entra) * 3));
  return (
    <g opacity={op} transform="translate(540 1120)">
      <path d="M -40 200 L 40 200 L 10 0 L -10 0 Z" fill="#8A90A4" />
      <g transform={`rotate(${ang})`}>
        <rect x={-340} y={-10} width={680} height={20} rx={10} fill="#C8CED8" />
        <g transform="translate(-280 -10)">
          <path d="M -90 0 L 90 0 L 60 50 L -60 50 Z" fill="#5A6070" />
          <Texto x={0} y={-30} size={40} color={VERDE}>
            {`+${entra.toFixed(0)} kcal`}
          </Texto>
        </g>
        <g transform="translate(280 -10)">
          <path d="M -90 0 L 90 0 L 60 50 L -60 50 Z" fill="#5A6070" />
          <Texto x={0} y={-30} size={40} color={C.red}>
            {`−${sale.toFixed(1)} kcal`}
          </Texto>
        </g>
      </g>
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Apio x={440} y={1060} s={1.1} r={-10 + 3 * Math.sin(t * 2)} />
    <Texto x={760} y={1060} size={90} color={C.red}>
      −kcal
    </Texto>
    <Texto x={760} y={800} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿el apio tiene calorías negativas?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.masticarlo], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={VERDE} />
    </>
  );
};

// B. Dicen que masticarlo y digerirlo gasta más energía de la que da + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const mord = Math.min(1, Math.max(0, (t - T.masticarlo) * 0.5));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.masticarlo, T.tallo], [1, 1.05])}>
        <Apio x={540} y={1100} s={0.9} mordido={mord} />
        <Texto x={540} y={700} size={40} color={C.white} op={aparece(t, T.masticarlo)}>
          «gastas más de lo que te da»
        </Texto>
        <g opacity={aparece(t, T.energia)}>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${760 + i * 40} ${900 - 30 * Math.sin(t * 6 + i)} q 20 -60 0 -120 q 40 40 30 120 z`} fill={C.orange} opacity={0.8} />
          ))}
        </g>
        <BucleAbierto t={t} d={T.final} hasta={T.tallo} texto="cuánto gastas al masticarlo: al final" />
      </Lienzo>
    </>
  );
};

// C. Un tallo: unas 6 kcal, casi todo agua y fibra
export const Tallo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.tallo, T.digerir], [1, 1.05])}>
        <Apio x={300} y={1080} s={0.9} />
        <Cifra x={700} y={820} texto="6 kcal" sub="un tallo de apio" op={aparece(t, T.seis - 0.2)} color={VERDE} w={420} />
        <g opacity={aparece(t, T.agua)}>
          {new Array(6).fill(0).map((_, i) => (
            <path key={i} d={`M ${600 + (i % 3) * 90} ${1080 + Math.floor(i / 3) * 110} q -30 50 0 70 q 30 -20 0 -70 z`} fill="#6AB8FF" />
          ))}
          <Texto x={690} y={1360} size={36} color="#6AB8FF">
            agua y fibra
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.seis} x={880} y={760} tam={70} color={VERDE} />
    </>
  );
};

// D. Digerir gasta ~10 %: con un tallo, menos de una caloría
export const Digerir: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.diez - 0.3, T.diez + 0.6], [0, 0.1], clamp);
  const a = k * Math.PI * 2;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.digerir, T.ganas], [1, 1.05])}>
        <Texto x={540} y={680} size={44} color={C.white} op={aparece(t, T.digerir)}>
          digerir gasta...
        </Texto>
        <g opacity={aparece(t, T.digerir + 0.2)}>
          <circle cx={540} cy={1000} r={220} fill="#3A3458" />
          <path d={`M 540 1000 L 540 780 A 220 220 0 0 1 ${540 + 220 * Math.sin(a)} ${1000 - 220 * Math.cos(a)} Z`} fill={C.orange} />
          <Texto x={540} y={1030} size={90} color={C.orange}>
            {`${Math.round(k * 100)} %`}
          </Texto>
        </g>
        <Texto x={540} y={1360} size={40} color={C.yellow} op={aparece(t, T.menos)}>
          con un tallo: menos de 1 kcal
        </Texto>
      </Lienzo>
    </>
  );
};

// E. Siempre ganas algo: ningún alimento tiene calorías negativas
export const Ganas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ganas, T.masticarlo2], [1, 1.05])}>
        <Balanza entra={6} sale={0.6} op={aparece(t, T.ganas - 0.3)} />
        <Texto x={540} y={680} size={44} color={VERDE} op={aparece(t, T.ganas)}>
          siempre ganas algo
        </Texto>
        <Texto x={540} y={1440} size={36} color={C.white} op={aparece(t, T.ningun)}>
          ningún alimento tiene calorías negativas
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.ningun} x={540} y={1100} r={300} color={VERDE} />
    </>
  );
};

// F. Masticar chicle gasta ~11 kcal por hora; un tallo se come en un minuto: ni una caloría
export const Masticar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const frac = interpolate(t, [T.minuto - 0.3, T.minuto + 1.2], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.masticarlo2, T.apio2], [1, 1.06])}>
        <Cifra x={540} y={720} texto="11 kcal/hora" sub="masticar chicle" op={aparece(t, T.once - 0.3)} color={C.yellow} w={560} />
        <Reloj x={330} y={1120} r={150} frac={frac} op={aparece(t, T.minuto - 0.3)} color={C.cyan} />
        <Texto x={330} y={1340} size={34} color={C.cyan} op={aparece(t, T.minuto)}>
          1 minuto
        </Texto>
        <Apio x={760} y={1150} s={0.6} mordido={frac} />
        <Texto x={540} y={1460} size={40} color={C.white} op={aparece(t, T.llega)}>
          ni una caloría
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.llega} x={760} y={1050} n={20} semilla="ap" velocidad={240} gravedad={300} vida={0.8} duracion={0.2} colores={[VERDE, "#FFFFFF"]} />
    </>
  );
};

// G. Cierre: el apio no tiene calorías negativas (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.apio2, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
      <Cruz x={760} y={1030} s={80} op={aparece(t, T.apio2 + 0.8)} />
    </Lienzo>
  );
};
