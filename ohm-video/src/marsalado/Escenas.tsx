import { interpolate } from "remotion";
import { Destello, Onda, Particulas, Rayos } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/marsalado/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Sal del mar: meteorización de rocas por lluvia ácida, los ríos la llevan y la evaporación la concentra (~35 g/L).
export const T = {
  rios: 2.11, // ríos
  salado: 6.11, // salado
  final: 7.05, // final
  lluvia: 9.82, // lluvia
  rocas: 12.80, // rocas
  minerales: 15.64, // minerales
  arrastran: 18.07, // arrastran
  evapora: 21.24, // evapora
  queda: 24.29, // queda
  millones: 25.45, // millones
  litro: 28.87, // litro
  treinta: 30.11, // treinta
  yp: 32.00, // ¿Y
  poca: 34.62, // poca
  renueva: 35.93, // renueva
  eso: 40.33, // eso
  fin: 41.82, // FIN
};

const MAR = "#1E5A9A";
const CIELO = "#7AB0E0";
const ROCA = "#7A6A5A";

// Paisaje: montaña a la izquierda, río que baja y mar a la derecha
const Paisaje: React.FC<{ readonly t: number; readonly sal?: number }> = ({ t, sal = 0 }) => (
  <g>
    <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
    <path d="M -60 1300 L 180 760 L 420 1300 Z" fill={ROCA} />
    <rect x={-60} y={1300} width={1200} height={220} fill="#8AB05A" />
    <path d="M 200 1300 Q 400 1380 620 1340 T 1140 1380" fill="none" stroke="#5AA0E0" strokeWidth={26} />
    <rect x={720} y={1260} width={420} height={260} fill={MAR} />
    {Array.from({ length: 30 }, (_, i) => (
      <rect key={i} x={740 + ((i * 53) % 380)} y={1290 + ((i * 31) % 200)} width={8} height={8} fill={C.white} opacity={sal * (0.5 + 0.5 * Math.sin(t * 2 + i))} />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={MAR} />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M -60 ${820 + i * 200} q 150 ${-40 + 10 * Math.sin(t * 2 + i)} 300 0 t 300 0 t 300 0 t 300 0`} fill="none" stroke="#5A9AD8" strokeWidth={10} />
    ))}
    <g transform="translate(540 1060)">
      <rect x={-90} y={-130} width={180} height={240} rx={40} fill={C.white} />
      <rect x={-90} y={-170} width={180} height={60} rx={20} fill="#C8C8D0" />
      <Texto x={0} y={20} size={60} color={MAR}>
        SAL
      </Texto>
    </g>
    <Texto x={800} y={880} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué el mar es salado?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.rios], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Los ríos llevan agua dulce y el mar sigue salado + bucle abierto (por qué los ríos no lo son)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.rios, T.lluvia], [1, 1.05])}>
      <Paisaje t={t} sal={aparece(t, T.salado)} />
      <g opacity={aparece(t, T.rios)}>
        <Texto x={420} y={1450} size={34} color={C.white}>
          agua dulce
        </Texto>
      </g>
      <Texto x={930} y={1230} size={36} color={C.white} op={aparece(t, T.salado)}>
        salado
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.lluvia} texto="por qué los ríos no son salados: al final" />
    </Lienzo>
  );
};

// C. La lluvia es un poco ácida: disuelve las rocas y les arranca minerales como el sodio
export const Rocas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.lluvia, T.arrastran], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#5A6A80" />
        {Array.from({ length: 24 }, (_, i) => (
          <line key={i} x1={80 + ((i * 47) % 920)} y1={600 + ((t * 600 + i * 70) % 500)} x2={70 + ((i * 47) % 920)} y2={640 + ((t * 600 + i * 70) % 500)} stroke="#AED6FF" strokeWidth={4} opacity={aparece(t, T.lluvia)} />
        ))}
        <path d={`M 160 1450 Q 160 ${1150 + 40 * aparece(t, T.rocas + 1)} 540 ${1100 + 50 * aparece(t, T.rocas + 1)} Q 920 1150 920 1450 Z`} fill={ROCA} />
        <Texto x={540} y={660} size={40} color={C.white} op={aparece(t, T.lluvia)}>
          lluvia un poco ácida
        </Texto>
        <g opacity={aparece(t, T.minerales)}>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(${340 + i * 100} ${1120 - 60 * ((t * 0.6 + i * 0.2) % 1)})`}>
              <circle r={22} fill="#FFD84A" />
              <Texto x={0} y={9} size={22} color="#5A4A00">
                Na
              </Texto>
            </g>
          ))}
        </g>
      </Lienzo>
      <Particulas t={t} d={T.rocas} x={540} y={1110} n={16} color="#C8B8A8" semilla="roca" />
    </>
  );
};

// D. Los ríos los arrastran al mar; el sol evapora el agua, pero la sal se queda
export const Evapora: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.arrastran, T.millones], [1, 1.05])}>
        <Paisaje t={t} sal={aparece(t, T.queda)} />
        <circle cx={940} cy={680} r={70} fill="#FFD84A" opacity={aparece(t, T.evapora)} />
        <Rayos x={940} y={680} t={t} n={10} largo={40} color="#FFD84A" id="solmar" />
        <g opacity={aparece(t, T.arrastran) * (1 - aparece(t, T.evapora))}>
          {[0, 1, 2].map((i) => {
            const k = (t * 0.4 + i / 3) % 1;
            return <circle key={i} cx={200 + 700 * k} cy={1330 + 30 * Math.sin(k * 6)} r={14} fill="#FFD84A" />;
          })}
        </g>
        <g opacity={aparece(t, T.evapora)}>
          {[0, 1, 2].map((i) => (
            <Flecha key={i} x1={800 + i * 120} y1={1240} x2={800 + i * 120} y2={1240 - 80 - 40 * ((t + i * 0.3) % 1)} color={C.white} grosor={5} op={0.7} />
          ))}
        </g>
        <Tarjeta x={190} y={600} w={600} h={100} op={aparece(t, T.queda)}>
          <Texto x={490} y={666} size={42} color={C.yellow}>
            la sal se queda
          </Texto>
        </Tarjeta>
      </Lienzo>
    </>
  );
};

// E. Millones de años acumulando: hoy cada litro tiene ~35 g de sal
export const Litro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.millones, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={MAR} />
        <Texto x={540} y={660} size={40} color={C.white} op={aparece(t, T.millones)}>
          millones de años
        </Texto>
        <g opacity={aparece(t, T.litro)}>
          <rect x={300} y={820} width={200} height={460} rx={30} fill="#7AB8F0" opacity={0.5} stroke={C.white} strokeWidth={6} />
          <Texto x={400} y={1340} size={34} color={C.white}>
            1 litro
          </Texto>
        </g>
        <g opacity={aparece(t, T.treinta)}>
          <path d="M 600 1280 L 900 1280 L 750 1080 Z" fill={C.white} />
          <Cifra x={750} y={960} texto="35 g" sub="de sal" color={C.yellow} />
        </g>
      </Lienzo>
      <Destello t={t} d={T.treinta} x={750} y={940} tam={90} color={C.yellow} />
    </>
  );
};

// F. ¿Y los ríos? Llevan poca sal: su agua se renueva sin parar y no se concentra
export const Rios: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <Paisaje t={t} sal={1} />
        {Array.from({ length: 14 }, (_, i) => (
          <line key={i} x1={40 + ((i * 37) % 400)} y1={600 + ((t * 500 + i * 60) % 400)} x2={34 + ((i * 37) % 400)} y2={630 + ((t * 500 + i * 60) % 400)} stroke="#2A4A8A" strokeWidth={4} opacity={aparece(t, T.renueva)} />
        ))}
        <Texto x={540} y={650} size={44} color={C.yellow} op={aparece(t, T.yp)}>
          ¿y los ríos?
        </Texto>
        <Tarjeta x={190} y={1040} w={700} h={100} op={aparece(t, T.poca)}>
          <Texto x={540} y={1106} size={40} color={C.white}>
            muy poca sal: el agua se renueva
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.renueva} x={420} y={1340} r={160} color="#AED6FF" />
    </>
  );
};

// G. Cierre: por eso el mar es salado (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
