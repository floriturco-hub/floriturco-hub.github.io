import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/volcanbasura/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11).
export const T = {
  volcan: 1.16, // volcán
  perfecta: 2.70, // perfecta
  mil: 4.52, // mil
  derrite: 5.40, // derrite
  final: 6.58, // final
  primero: 9.26, // Primero
  lagos: 11.16, // lagos
  pocos: 13.06, // pocos
  costaria: 15.90, // costaría
  segundo: 17.62, // Segundo
  destruye: 19.36, // destruye
  hierro: 20.54, // hierro
  plastico: 22.56, // plástico
  toxicos: 24.20, // tóxicos
  ademas: 25.20, // Además
  densa: 26.56, // densa
  flotando: 28.18, // flotando
  haria2: 29.78, // haría
  agua: 31.64, // agua
  vapor: 33.72, // vapor
  explosiones: 35.40, // explosiones
  eso: 37.42, // eso
  fin: 39.30, // FIN
};

const LAVA = "#F86A1E";

const Volcan: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    <path d="M 40 1500 L 380 900 L 700 900 L 1040 1500 Z" fill="#4A3A38" />
    <path d="M 380 900 L 450 960 L 520 920 L 600 970 L 700 900 Z" fill="#3A2A28" />
    <ellipse cx={540} cy={905} rx={160} ry={30} fill={LAVA} filter="url(#brillo)" opacity={0.85 + 0.15 * Math.sin(t * 3)} />
  </g>
);

const Bolsa: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M -60 -40 Q -80 60 -50 80 L 50 80 Q 80 60 60 -40 Q 0 -60 -60 -40 Z" fill="#2A2A30" />
    <path d="M -20 -48 L 0 -80 L 20 -48" stroke="#2A2A30" strokeWidth={10} fill="none" />
    <path d="M -30 0 Q 0 10 30 0" stroke="#4A4A55" strokeWidth={4} fill="none" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Volcan t={t} />
    <Bolsa x={540} y={700 + 14 * Math.sin(t * 2)} s={1} />
    <Texto x={860} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿y si tiramos la basura al volcán?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.perfecta], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={LAVA} />
    </>
  );
};

// B. Lava a más de mil grados que lo derrite todo + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.perfecta, T.primero], [1, 1.05])}>
        <Volcan t={t} />
        <Cifra x={540} y={720} texto="+1000 °C" sub="la lava" op={aparece(t, T.mil - 0.2)} color={LAVA} w={420} />
        <BucleAbierto t={t} d={T.final} hasta={T.primero} texto="qué haría el volcán con la basura: al final" />
      </Lienzo>
    </>
  );
};

// C. Casi no hay lagos de lava abiertos: pocos y remotos; llevar la basura costaría muchísimo
export const Lagos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.primero, T.segundo], [1, 1.05])}>
        <ellipse cx={540} cy={1000} rx={440} ry={240} fill="#1E4A80" />
        {[[-260, -60], [-120, 40], [80, -80], [220, 60], [-40, 120]].map(([dx, dy], i) => (
          <ellipse key={i} cx={540 + dx} cy={1000 + dy} rx={90} ry={50} fill="#3DBE6A" opacity={0.8} />
        ))}
        {[[-250, -40], [230, 70], [60, -100]].map(([dx, dy], i) => (
          <circle key={`v${i}`} cx={540 + dx} cy={1000 + dy} r={16} fill={LAVA} filter="url(#brillo)" opacity={aparece(t, T.pocos + i * 0.2)} />
        ))}
        <Texto x={540} y={680} size={40} color={LAVA} op={aparece(t, T.lagos)}>
          casi no hay lagos de lava
        </Texto>
        <g opacity={aparece(t, T.costaria)}>
          <rect x={300} y={1300} width={220} height={100} rx={12} fill="#8A90A4" />
          <rect x={520} y={1330} width={90} height={70} rx={10} fill="#5A6070" />
          <circle cx={360} cy={1410} r={24} fill="#2A2F3A" />
          <circle cx={560} cy={1410} r={24} fill="#2A2F3A" />
          <Texto x={780} y={1380} size={60} color={C.yellow}>
            $$$
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// D. No lo destruye todo: el hierro ni se derrite; el plástico suelta gases tóxicos
export const Destruye: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.segundo, T.ademas], [1, 1.05])}>
        <rect x={100} y={1200} width={880} height={240} rx={30} fill={LAVA} filter="url(#brillo)" />
        <g opacity={aparece(t, T.hierro - 0.2)}>
          <ellipse cx={330} cy={1190} rx={110} ry={30} fill="#3A3A40" />
          <rect x={430} y={1180} width={120} height={20} rx={8} fill="#3A3A40" />
          <Texto x={330} y={1110} size={32} color={C.white}>
            el hierro, intacto
          </Texto>
        </g>
        <g opacity={aparece(t, T.plastico - 0.2)}>
          <rect x={720} y={1130} width={80} height={80} rx={10} fill={C.cyan} opacity={0.8} />
          {[0, 1, 2].map((i) => {
            const u = (t * 0.5 + i / 3) % 1;
            return <circle key={i} cx={760 + 30 * Math.sin(t + i)} cy={1100 - u * 400} r={40 + u * 60} fill="#6A8A4A" opacity={(1 - u) * 0.7 * aparece(t, T.toxicos)} />;
          })}
          <Texto x={760} y={760} size={36} color="#9AE84A" op={aparece(t, T.toxicos)}>
            gases tóxicos
          </Texto>
        </g>
        <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.destruye)}>
          no lo destruye todo
        </Texto>
      </Lienzo>
    </>
  );
};

// E. La lava es tan densa que casi todo quedaría flotando encima
export const Flota: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cae = interpolate(t, [T.densa - 0.4, T.flotando], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ademas, T.haria2], [1, 1.05])}>
        <rect x={100} y={1160} width={880} height={300} rx={30} fill={LAVA} filter="url(#brillo)" />
        {[0, 1, 2].map((i) => (
          <Bolsa key={i} x={320 + i * 220} y={760 + (1110 - 760) * Math.min(1, cae * (1 + i * 0.2)) + 8 * Math.sin(t * 2 + i)} s={0.8} r={10 * Math.sin(t + i)} />
        ))}
        <Texto x={540} y={680} size={44} color={C.white} op={aparece(t, T.densa)}>
          la lava es muy densa
        </Texto>
        <Texto x={540} y={1440} size={36} color="#3A1A08" op={aparece(t, T.flotando)}>
          todo flotaría encima
        </Texto>
      </Lienzo>
    </>
  );
};

// F. Si la basura lleva agua, se vuelve vapor de golpe: explosiones que lanzan lava
export const Explosion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const s = sacudida(t, T.explosiones, 18, 0.5);
  const cae = interpolate(t, [T.agua, T.vapor], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.haria2, T.eso], [1, 1.06])} dx={s.dx} dy={s.dy}>
        <Volcan t={t} />
        <g opacity={1 - aparece(t, T.vapor)}>
          <rect x={510} y={680 + 200 * cae} width={60} height={110} rx={14} fill="#6AB8FF" opacity={0.85} />
        </g>
        {new Array(14).fill(0).map((_, i) => {
          const a = -Math.PI / 2 + (random(`va${i}`) - 0.5) * 1.6;
          const v = 300 + random(`vv${i}`) * 400;
          const dt = Math.max(0, t - T.explosiones);
          return t > T.explosiones ? <circle key={i} cx={540 + Math.cos(a) * v * dt} cy={900 + Math.sin(a) * v * dt + 500 * dt * dt} r={18} fill={LAVA} filter="url(#brillo)" opacity={Math.max(0, 1 - dt)} /> : null;
        })}
        <Texto x={540} y={660} size={40} color="#6AB8FF" op={aparece(t, T.agua)}>
          si lleva agua...
        </Texto>
        <Texto x={540} y={1460} size={44} color={LAVA} op={aparece(t, T.explosiones)}>
          ¡explosiones de vapor!
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.explosiones} x={540} y={880} tam={160} color={LAVA} />
      <Particulas t={t} d={T.vapor} x={540} y={880} n={30} semilla="vp" velocidad={400} gravedad={0} vida={0.9} duracion={0.2} colores={["#FFFFFF", "#BFE8FF"]} />
      <Onda t={t} d={T.explosiones} x={540} y={900} r={360} color={LAVA} />
    </>
  );
};

// G. Cierre: por eso no tiramos la basura al volcán (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
      <Cruz x={760} y={680} s={60} op={aparece(t, T.eso + 1)} />
    </Lienzo>
  );
};
