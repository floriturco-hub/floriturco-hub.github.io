import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/rascar/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Zhao et al., Neuron 2014 (Universidad de Washington): serotonina y prurito en ratones.
export const T = {
  picor: 1.16, // picor
  pica: 2.18, // pica
  alivio: 4.00, // alivio
  antes: 6.04, // antes
  final: 6.91, // final
  dolor: 10.14, // dolor
  tapa: 12.22, // tapa
  alivio2: 14.76, // alivio
  calmar: 16.14, // calmar
  serotonina: 18.04, // serotonina
  ratones: 20.66, // ratones
  activa: 23.13, // activa
  medula: 24.87, // médula
  fuerte: 28.00, // fuerte
  circulo: 30.25, // círculo
  danas: 32.51, // dañas
  cortarlo: 35.27, // cortarlo
  frio: 36.58, // frío
  presiona: 37.20, // presiona
  hidrata: 38.91, // hidrata
  eso: 40.26, // eso
  fin: 41.74, // FIN
};

const PIEL = "#E8B48E";
const PICOR = "#FF6A8A";

const Brazo: React.FC<{ readonly x: number; readonly y: number; readonly picor: number; readonly rayas?: number; readonly t: number; readonly mano?: number }> = ({ x, y, picor, rayas = 0, t, mano = 1 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-400} y={-90} width={800} height={180} rx={90} fill={PIEL} />
    <circle cx={0} cy={0} r={70 + 15 * Math.sin(t * 6)} fill={PICOR} opacity={picor * 0.6} filter="url(#brillo)" />
    {[0, 1, 2].map((i) => (
      <line key={i} x1={-60 + i * 40} y1={-50} x2={-30 + i * 40} y2={50} stroke={C.red} strokeWidth={8} opacity={rayas} strokeLinecap="round" />
    ))}
    <g transform={`translate(${30 * Math.sin(t * 14) * mano} ${-130})`} opacity={mano}>
      <rect x={-60} y={-40} width={120} height={80} rx={30} fill="#D8A47E" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={-55 + i * 30} y={20} width={22} height={60} rx={11} fill="#D8A47E" />
      ))}
    </g>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Brazo x={540} y={1050} picor={1} t={t} />
    <Texto x={880} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué rascarte da más picor?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.pica], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={PICOR} />
    </>
  );
};

const Paso: React.FC<{ readonly x: number; readonly y: number; readonly txt: string; readonly col: string; readonly op: number }> = ({ x, y, txt, col, op }) => (
  <g opacity={op}>
    <rect x={x - 150} y={y - 50} width={300} height={100} rx={28} fill={C.card} stroke={col} strokeWidth={5} />
    <Texto x={x} y={y + 12} size={34} color={col}>
      {txt}
    </Texto>
  </g>
);

// B. Te pica, te rascas, alivio… y luego pica más + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.pica, T.dolor], [1, 1.05])}>
      <Paso x={540} y={720} txt="te pica" col={PICOR} op={aparece(t, T.pica)} />
      <Flecha x1={690} y1={760} x2={790} y2={940} color={C.white} op={aparece(t, T.pica + 0.4)} />
      <Paso x={780} y={1020} txt="te rascas" col={C.yellow} op={aparece(t, T.pica + 0.5)} />
      <Flecha x1={700} y1={1080} x2={560} y2={1230} color={C.white} op={aparece(t, T.alivio - 0.1)} />
      <Paso x={420} y={1280} txt="alivio" col="#3DFFA6" op={aparece(t, T.alivio)} />
      <Flecha x1={300} y1={1220} x2={380} y2={790} color={C.red} op={aparece(t, T.antes - 0.2)} />
      <Texto x={250} y={1000} size={30} color={C.red} op={aparece(t, T.antes)}>
        ¡más!
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.dolor} texto="cómo cortar el ciclo: al final" />
    </Lienzo>
  );
};

// C. Rascarte produce un dolor leve que tapa la picazón por un momento: por eso el alivio
export const Dolor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const tapa = interpolate(t, [T.tapa, T.tapa + 0.6], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.dolor, T.calmar], [1, 1.05])}>
      <Brazo x={540} y={820} picor={1 - tapa * 0.8} rayas={aparece(t, T.dolor)} t={t} />
      <rect x={200} y={1080} width={680} height={60} rx={30} fill="#2A2440" />
      <rect x={200} y={1080} width={680} height={60} rx={30} fill={PICOR} />
      <rect x={200} y={1080} width={680 * tapa} height={60} rx={30} fill={C.red} />
      <Texto x={540} y={1060} size={30} color={C.white} op={aparece(t, T.dolor)}>
        señal de picor
      </Texto>
      <Texto x={540} y={1220} size={36} color={C.red} op={aparece(t, T.tapa)}>
        un dolor leve la tapa
      </Texto>
      <Texto x={540} y={1300} size={36} color="#3DFFA6" op={aparece(t, T.alivio2)}>
        por un momento: alivio
      </Texto>
    </Lienzo>
  );
};

// D. Para calmar el dolor, el cerebro libera serotonina; en ratones (2014) activó las neuronas del picor en la médula
export const Serotonina: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const baja = interpolate(t, [T.activa - 0.3, T.medula + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.calmar, T.fuerte], [1, 1.05])}>
        <path d="M 340 760 Q 330 640 440 610 Q 520 580 600 610 Q 720 620 740 720 Q 750 800 680 830 Q 540 860 400 830 Z" fill="#E8A0B8" opacity={aparece(t, T.calmar - 0.1)} />
        <rect x={520} y={830} width={40} height={600} rx={20} fill="#F0D8C0" opacity={aparece(t, T.calmar - 0.1)} />
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} cx={540 + (i % 2 ? 26 : -26)} cy={840 + ((baja * 500 + i * 60) % 520)} r={14} fill={C.yellow} opacity={aparece(t, T.serotonina)} filter="url(#brillo)" />
        ))}
        <Texto x={780} y={720} size={34} color={C.yellow} op={aparece(t, T.serotonina)} anchor="start">
          serotonina
        </Texto>
        <Cifra x={250} y={1080} texto="2014" sub="ratones" op={aparece(t, T.ratones - 0.2)} w={320} />
        <g opacity={aparece(t, T.medula)}>
          <circle cx={540} cy={1340} r={40} fill={PICOR} filter="url(#brillo)" />
          <Texto x={780} y={1350} size={30} color={PICOR}>
            neuronas del picor
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.medula} x={540} y={1340} tam={70} color={PICOR} />
    </>
  );
};

// E. El picor vuelve más fuerte, te rascas otra vez: un círculo; si te rascas mucho, dañas la piel
export const Circulo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const giro = (t - T.fuerte) * 2.4;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.fuerte, T.cortarlo], [1, 1.05])}>
        <circle cx={540} cy={980} r={230} fill="none" stroke={PICOR} strokeWidth={14} strokeDasharray="40 22" strokeDashoffset={-giro * 60} opacity={aparece(t, T.circulo - 0.4)} />
        <circle cx={540 + Math.cos(giro) * 230} cy={980 + Math.sin(giro) * 230} r={30} fill={C.yellow} opacity={aparece(t, T.circulo - 0.4)} />
        <Texto x={540} y={960} size={40} color={PICOR} op={aparece(t, T.fuerte)}>
          más picor
        </Texto>
        <Texto x={540} y={1015} size={34} color={C.yellow} op={aparece(t, T.circulo)}>
          ↻ más rascado
        </Texto>
        <g opacity={aparece(t, T.danas)}>
          <rect x={240} y={1300} width={600} height={100} rx={50} fill={PIEL} />
          {[0, 1, 2, 3, 4].map((i) => (
            <line key={i} x1={300 + i * 110} y1={1310} x2={340 + i * 110} y2={1390} stroke={C.red} strokeWidth={10} />
          ))}
          <Texto x={540} y={1460} size={32} color={C.red}>
            la piel se daña y pica más
          </Texto>
        </g>
      </Lienzo>
      <Onda t={t} d={T.circulo} x={540} y={980} r={280} color={PICOR} />
    </>
  );
};

// F. Cómo cortarlo: algo frío, presionar o golpecitos, e hidratar la piel
export const Cortar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const tips: [string, number, string][] = [
    ["algo frío", T.frio, "#BFE8FF"],
    ["presiona o da golpecitos", T.presiona, C.yellow],
    ["hidrata la piel", T.hidrata, "#3DFFA6"],
  ];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cortarlo, T.eso], [1, 1.05])}>
        {tips.map(([txt, d, col], i) => (
          <g key={i} opacity={aparece(t, d)}>
            <rect x={160} y={720 + i * 190} width={760} height={140} rx={30} fill={C.card} stroke={col} strokeWidth={5} />
            <Visto x={250} y={790 + i * 190} s={34} />
            <Texto x={320} y={805 + i * 190} size={38} color={col} anchor="start">
              {txt}
            </Texto>
          </g>
        ))}
      </Lienzo>
      <Particulas t={t} d={T.frio} x={540} y={790} n={16} semilla="fr" velocidad={200} gravedad={0} vida={0.8} duracion={0.3} colores={["#BFE8FF", "#FFFFFF"]} />
    </>
  );
};

// G. Cierre: por eso rascarte da más picor (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
