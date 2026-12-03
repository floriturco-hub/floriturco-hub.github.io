import { interpolate } from "remotion";
import { Destello, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/lluviapeces/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Lluvia de peces de Yoro (Honduras), mayo-julio; el mar está a ~200 km; los peces son
// pequeños, pálidos y casi ciegos: la hipótesis más aceptada son ríos subterráneos desbordados.
export const T = {
  honduras: 2.76, // Honduras
  calles: 6.04, // calles
  final: 8.87, // final
  yoro: 10.76, // Yoro
  llueve: 12.84, // Llueve
  recoge: 16.14, // recoge
  tromba: 20.14, // tromba
  doscientos: 22.95, // doscientos
  investigadores: 24.66, // investigadores
  palidos: 28.40, // pálidos
  cuevas: 30.91, // cuevas
  yp: 31.66, // ¿Y
  rios: 34.33, // ríos
  inundacion: 35.64, // inundación
  superficie: 36.95, // superficie
  eso: 38.04, // eso
  fin: 40.22, // FIN
};

// Pececito plateado; `ojo` 0..1 (0 = casi ciego)
const Pez: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly ojo?: number; readonly color?: string; readonly op?: number }> = ({
  x, y, s = 1, t, ojo = 1, color = "#C8D0D8", op = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${8 * Math.sin(t * 6 + x)})`} opacity={op}>
    <ellipse cx={0} cy={0} rx={40} ry={16} fill={color} />
    <path d="M -38 0 L -62 -16 L -62 16 Z" fill={color} />
    <circle cx={24} cy={-4} r={4} fill="#1A1A1A" opacity={ojo} />
  </g>
);

// Calle del pueblo con casitas
const Calle: React.FC = () => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill="#6A7A8A" />
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <rect x={-20 + i * 290} y={820} width={250} height={300} fill={["#E8C8A0", "#C8E0D0", "#F0D8D8", "#E0D8B8"][i]} />
        <path d={`M ${-40 + i * 290} 820 L ${105 + i * 290} 730 L ${250 + i * 290} 820 Z`} fill="#A84A3A" />
        <rect x={80 + i * 290} y={1000} width={50} height={120} fill="#6A4A3A" />
      </g>
    ))}
    <rect x={-60} y={1120} width={1200} height={400} fill="#8A8478" />
  </>
);

const Lluvia: React.FC<{ readonly t: number; readonly op?: number }> = ({ t, op = 1 }) => (
  <g opacity={op}>
    {Array.from({ length: 26 }, (_, i) => {
      const y = 580 + ((t * 700 + i * 113) % 900);
      return <line key={i} x1={(i * 43) % 1080} y1={y} x2={(i * 43) % 1080 - 10} y2={y + 34} stroke="#CFE8FF" strokeWidth={4} opacity={0.7} />;
    })}
  </g>
);

const PecesSuelo: React.FC<{ readonly t: number; readonly op?: number }> = ({ t, op = 1 }) => (
  <g opacity={op}>
    {Array.from({ length: 10 }, (_, i) => (
      <Pez key={i} x={80 + ((i * 113) % 920)} y={1200 + ((i * 61) % 260)} s={0.9} t={t + i} />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Calle />
    <Lluvia t={t} />
    {[0, 1, 2, 3].map((i) => (
      <Pez key={i} x={200 + i * 220} y={600 + ((t * 300 + i * 200) % 600)} t={t + i} />
    ))}
    <PecesSuelo t={t} />
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿pueden llover peces del cielo?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.honduras], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Un pueblo de Honduras amanece con las calles llenas de peces vivos + bucle abierto (de dónde salen)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.honduras, T.yoro], [1, 1.05])}>
      <Calle />
      <PecesSuelo t={t} op={aparece(t, T.calles)} />
      <Texto x={540} y={650} size={46} color={C.white} op={aparece(t, T.honduras)}>
        Honduras
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.yoro} texto="de dónde salen: al final" />
    </Lienzo>
  );
};

// C. Yoro, de mayo a julio: llueve horas y al día siguiente la gente recoge cientos de pececitos
export const Tormenta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.yoro, T.tromba], [1, 1.05])}>
      <Calle />
      <rect x={-60} y={560} width={1200} height={960} fill="#1A2030" opacity={0.5 * aparece(t, T.llueve) * (1 - aparece(t, T.recoge))} />
      <Lluvia t={t} op={aparece(t, T.llueve) * (1 - aparece(t, T.recoge))} />
      <PecesSuelo t={t} op={aparece(t, T.recoge)} />
      <g opacity={aparece(t, T.recoge)} transform="translate(800 1300)">
        <path d="M -50 0 L 50 0 L 40 80 L -40 80 Z" fill="#5A7AA8" />
        <Pez x={-10} y={-6} s={0.6} t={t} />
        <Pez x={16} y={-14} s={0.6} t={t + 1} />
      </g>
      <Texto x={540} y={650} size={46} color={C.white} op={aparece(t, T.yoro)}>
        Yoro, mayo a julio
      </Texto>
      <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.recoge)}>
        <Texto x={540} y={1446} size={40} color={C.yellow}>
          cientos de pececitos
        </Texto>
      </Tarjeta>
    </Lienzo>
  );
};

// D. ¿Una tromba que los aspira del mar? El mar está a casi 200 km
export const Tromba: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.tromba, T.investigadores], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#5A6A7A" />
      <rect x={-60} y={1200} width={500} height={320} fill="#1A5A8A" />
      <rect x={440} y={1200} width={700} height={320} fill="#4A7A3A" />
      <path d={`M 180 620 Q ${210 + 20 * Math.sin(t * 5)} 900 200 1200 L 240 1200 Q ${250 + 20 * Math.sin(t * 5)} 900 300 620 Z`} fill="#A8B8C8" opacity={0.8 * aparece(t, T.tromba)} />
      <path d="M 120 620 Q 240 560 360 620" fill="#3A4A5A" opacity={aparece(t, T.tromba)} />
      <g transform="translate(900 1180)">
        <rect x={-30} y={-40} width={60} height={40} fill="#E8C8A0" />
        <path d="M -40 -40 L 0 -70 L 40 -40 Z" fill="#A84A3A" />
      </g>
      <Flecha x1={320} y1={1120} x2={860} y2={1120} color={C.white} grosor={6} op={aparece(t, T.doscientos)} />
      <Cifra x={600} y={960} texto="~200 km" op={aparece(t, T.doscientos)} />
      <Cruz x={240} y={900} s={80} op={aparece(t, T.doscientos + 0.8)} />
      <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.tromba)}>
        ¿una tromba marina?
      </Texto>
    </Lienzo>
  );
};

// E. Los investigadores ven algo raro: peces pequeños, pálidos y casi ciegos, como los de las cuevas
export const Ciegos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = aparece(t, T.palidos);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.investigadores, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#1A1A2A" />
        <circle cx={540} cy={1040} r={300} fill="#2A2A3A" stroke={C.white} strokeWidth={6} opacity={aparece(t, T.investigadores)} />
        <Pez x={540} y={1040} s={4} t={t * 0.3} ojo={1 - p} color={p > 0.5 ? "#F0E8E8" : "#C8D0D8"} op={aparece(t, T.investigadores)} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.investigadores)}>
          algo raro…
        </Texto>
        <Tarjeta x={140} y={1380} w={800} h={100} op={p}>
          <Texto x={540} y={1446} size={40} color={C.yellow}>
            pálidos y casi ciegos
          </Texto>
        </Tarjeta>
        <Texto x={540} y={760} size={40} color={C.cyan} op={aparece(t, T.cuevas)}>
          como los peces de cueva
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.palidos} x={630} y={1024} tam={70} color={C.white} />
    </>
  );
};

// F. ¿Y de dónde salen? Viven en ríos bajo tierra y la inundación los empuja a la superficie
export const Subterraneo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sube = interpolate(t, [T.inundacion, T.superficie + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={300} fill="#5A6A7A" />
        <Lluvia t={t} op={aparece(t, T.inundacion)} />
        <rect x={-60} y={860} width={1200} height={660} fill="#5A4030" />
        <path d={`M -60 1260 Q 300 ${1200 - 60 * sube} 540 1240 T 1140 1250 L 1140 ${1360} Q 540 1400 -60 1360 Z`} fill="#2A6A9A" opacity={aparece(t, T.rios)} />
        <path d="M 520 1250 L 500 1000 L 540 860 L 580 860 L 600 1000 L 580 1250 Z" fill="#2A6A9A" opacity={sube} />
        {[0, 1, 2].map((i) => (
          <Pez key={i} x={300 + i * 220 + 30 * Math.sin(t + i)} y={1300} s={0.8} t={t + i} ojo={0} color="#F0E8E8" op={aparece(t, T.rios) * (1 - sube)} />
        ))}
        {[0, 1, 2].map((i) => (
          <Pez key={i} x={460 + i * 80} y={interpolate(sube, [0, 1], [1260, 840])} s={0.8} t={t + i} ojo={0} color="#F0E8E8" op={sube} />
        ))}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          ¿de dónde salen?
        </Texto>
        <Texto x={540} y={1460} size={40} color={C.yellow} op={aparece(t, T.rios)}>
          ríos bajo tierra
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.superficie} x={540} y={860} n={22} color="#CFE8FF" />
    </>
  );
};

// G. Cierre: por eso parecen llover peces del cielo (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
