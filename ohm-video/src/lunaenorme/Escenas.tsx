import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Persona, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/lunaenorme/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Ilusión lunar: tamaño angular ~0,5° constante; explicaciones aún debatidas.
export const T = {
  enorme: 1.13, // enorme
  horizonte: 2.58, // horizonte
  gigante: 3.56, // gigante
  arriba: 5.38, // arriba
  pequena: 6.18, // pequeña
  final: 7.24, // final
  tamano: 10.11, // tamaño
  fotografias: 10.98, // fotografías
  mismo: 13.46, // mismo
  ilusion: 14.40, // ilusión
  discuten: 16.33, // discuten
  idea: 18.40, // idea
  arboles: 21.53, // árboles
  juzga: 22.91, // juzga
  otra: 24.14, // Otra
  cupula: 26.18, // cúpula
  lejos: 28.73, // lejos
  agranda: 29.96, // agranda
  prueba2: 31.78, // prueba
  estira: 32.44, // Estira
  menique: 34.40, // meñique
  igual: 35.34, // igual
  eso: 37.09, // eso
  fin: 38.69, // FIN
};

const LUNA = "#F4EBC8";

const Luna: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly op?: number }> = ({ x, y, r, op = 1 }) => (
  <g opacity={op}>
    <circle cx={x} cy={y} r={r * 1.25} fill={LUNA} opacity={0.15} />
    <circle cx={x} cy={y} r={r} fill={LUNA} />
    <circle cx={x - r * 0.3} cy={y - r * 0.2} r={r * 0.18} fill="#D8CCA0" />
    <circle cx={x + r * 0.35} cy={y + r * 0.25} r={r * 0.13} fill="#D8CCA0" />
  </g>
);

const Ciudad: React.FC<{ readonly y: number; readonly op?: number }> = ({ y, op = 1 }) => (
  <g opacity={op}>
    {[
      [100, 160], [190, 260], [290, 200], [390, 320], [520, 180], [620, 280], [740, 220], [850, 300], [950, 170],
    ].map(([x, h], i) => (
      <rect key={i} x={x - 45} y={y - h} width={90} height={h} fill="#1A1630" />
    ))}
    <rect x={-60} y={y} width={1200} height={300} fill="#120F24" />
  </g>
);

const Inicio: React.FC<{ readonly q: number }> = ({ q }) => (
  <>
    <Luna x={540} y={1120} r={240} />
    <Ciudad y={1300} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué la Luna sale enorme?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.horizonte], [1.12, 1])}>
        <Inicio q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={LUNA} />
    </>
  );
};

// B. En el horizonte parece gigante; horas después, arriba, pequeña + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sube = interpolate(t, [T.arriba - 0.4, T.pequena + 0.4], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.horizonte, T.tamano], [1, 1.05])}>
      <Luna x={540 + 150 * sube} y={1120 - 450 * sube} r={240 - 160 * sube} />
      <Ciudad y={1300} />
      <Texto x={540} y={1440} size={36} color={LUNA} op={aparece(t, T.gigante) * (1 - sube)}>
        en el horizonte: ¡gigante!
      </Texto>
      <Texto x={540} y={1440} size={36} color={C.grey} op={sube}>
        arriba: pequeña
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.tamano} texto="la prueba con tu dedo: al final" />
    </Lienzo>
  );
};

// C. No cambia de tamaño: en fotos mide lo mismo; es una ilusión y aún se discute
export const Foto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.tamano, T.idea], [1, 1.05])}>
        {[300, 780].map((x, i) => (
          <g key={x} opacity={aparece(t, T.fotografias + i * 0.4)}>
            <rect x={x - 180} y={700} width={360} height={420} rx={14} fill="#F4F0E8" />
            <rect x={x - 160} y={720} width={320} height={320} fill="#0B091D" />
            <Luna x={x} y={i ? 820 : 960} r={50} />
            {i === 0 ? <rect x={x - 160} y={1000} width={320} height={40} fill="#1A1630" /> : null}
            <Texto x={x} y={1090} size={28} color="#2A2448">
              {i ? "arriba" : "al salir"}
            </Texto>
          </g>
        ))}
        <Visto x={540} y={1220} s={44} op={aparece(t, T.mismo)} />
        <Texto x={540} y={1310} size={36} color={C.yellow} op={aparece(t, T.mismo)}>
          mide lo mismo
        </Texto>
        <Tarjeta x={290} y={1360} w={500} h={100} op={aparece(t, T.ilusion)}>
          <Texto x={540} y={1425} size={44} color={C.cyan}>
            ilusión
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.ilusion} x={540} y={1410} tam={70} color={C.cyan} />
    </>
  );
};

// D. Una idea: cerca del horizonte la compara con árboles y edificios y la juzga enorme
export const Comparacion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.idea, T.otra], [1, 1.05])}>
      <Luna x={540} y={1060} r={140} />
      <g opacity={aparece(t, T.arboles)}>
        {[300, 780].map((x) => (
          <g key={x}>
            <rect x={x - 15} y={1080} width={30} height={140} fill="#3A2A1A" />
            <circle cx={x} cy={1050} r={60} fill="#1E4A2E" />
          </g>
        ))}
        <rect x={380} y={1120} width={60} height={100} fill="#1A1630" />
        <rect x={640} y={1100} width={70} height={120} fill="#1A1630" />
        <rect x={-60} y={1220} width={1200} height={200} fill="#120F24" />
      </g>
      <Texto x={540} y={760} size={36} color={C.white} op={aparece(t, T.idea)}>
        idea 1: la comparas
      </Texto>
      <Texto x={540} y={1360} size={36} color={LUNA} op={aparece(t, T.juzga)}>
        junto a árboles y edificios: enorme
      </Texto>
    </Lienzo>
  );
};

// E. Otra: imaginas el cielo como cúpula aplanada; el horizonte parece lejos y el cerebro la agranda
export const Cupula: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const g = aparece(t, T.agranda);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.otra, T.prueba2], [1, 1.05])}>
        <Texto x={540} y={680} size={36} color={C.white} op={aparece(t, T.otra)}>
          idea 2: cielo aplanado
        </Texto>
        <path d="M 100 1250 Q 120 850 540 820 Q 960 850 980 1250" stroke={C.cyan} strokeWidth={8} fill="none" strokeDasharray="20 14" opacity={aparece(t, T.cupula)} />
        <line x1={60} y1={1250} x2={1020} y2={1250} stroke={C.grey} strokeWidth={4} />
        <Persona x={540} y={1250} s={0.5} />
        <Luna x={560} y={850} r={34} op={aparece(t, T.cupula)} />
        <Luna x={150} y={1190} r={34 + 30 * g} op={aparece(t, T.lejos)} />
        <Texto x={300} y={1340} size={30} color={C.cyan} op={aparece(t, T.lejos)}>
          horizonte: «más lejos»
        </Texto>
        <Texto x={540} y={1420} size={34} color={LUNA} op={g}>
          lo lejano, el cerebro lo agranda
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.agranda} x={150} y={1190} r={140} color={LUNA} />
    </>
  );
};

// F. La prueba: estira el brazo; la punta del meñique la tapa igual abajo que arriba
export const Dedo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const arriba = interpolate(t, [T.igual, T.igual + 0.8], [0, 1], clamp);
  const ly = 1180 - 420 * arriba;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.prueba2, T.eso], [1, 1.06])}>
        <Luna x={600} y={ly} r={44} />
        <Ciudad y={1300} op={1 - arriba * 0.7} />
        <g opacity={aparece(t, T.estira)} transform={`translate(0 ${-420 * arriba})`}>
          <path d="M 1100 1500 L 640 1230" stroke="#E8B48E" strokeWidth={70} strokeLinecap="round" />
          <rect x={578} y={1150} width={44} height={110} rx={22} fill="#E8B48E" />
        </g>
        <Texto x={540} y={700} size={38} color={C.yellow} op={aparece(t, T.menique)}>
          la punta del meñique la tapa
        </Texto>
        <Texto x={540} y={1450} size={36} color={C.white} op={aparece(t, T.igual)}>
          igual abajo que arriba
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.menique} x={600} y={1180} tam={70} color={C.yellow} />
    </>
  );
};

// G. Cierre: por eso la Luna sale enorme (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio q={0} />
    </Lienzo>
  );
};
