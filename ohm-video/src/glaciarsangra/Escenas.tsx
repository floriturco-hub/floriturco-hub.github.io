import { interpolate, random } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/glaciarsangra/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Cataratas de Sangre (glaciar Taylor): salmuera subglacial ferrosa y anóxica; microbios quimiolitótrofos.
export const T = {
  glaciar: 0.58, // glaciar
  antartida: 2.11, // Antártida
  cascada: 4.80, // cascada
  herido: 6.54, // herido
  final: 7.56, // final
  cataratas: 10.54, // Cataratas
  taylor: 12.87, // Taylor
  lago: 14.62, // lago
  salada: 15.56, // salada
  congela: 16.51, // congela
  hierro: 17.67, // hierro
  oxigeno: 18.91, // oxígeno
  grieta: 21.05, // grieta
  aire: 21.96, // aire
  oxida: 23.09, // oxida
  clavo: 24.51, // clavo
  rojo: 25.75, // rojo
  sangre2: 27.75, // sangre
  vida2: 28.73, // vida
  microbios: 30.55, // microbios
  millon: 32.51, // millón
  respiran: 35.13, // respiran
  eso: 36.51, // eso
  fin: 38.11, // FIN
};

const HIELO = "#E8F4FF";
const OXIDO = "#B8342A";

// Glaciar visto de frente con la cascada roja; rojo 0..1
const Glaciar: React.FC<{ readonly t: number; readonly rojo?: number }> = ({ t, rojo = 1 }) => (
  <g>
    <rect x={-60} y={1260} width={1200} height={260} fill="#C8D8E8" />
    <path d="M -60 760 L 1140 720 L 1140 1260 L -60 1260 Z" fill={HIELO} />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <line key={i} x1={80 + i * 180} y1={740} x2={90 + i * 180} y2={1260} stroke="#B8D0E8" strokeWidth={6} />
    ))}
    <path d={`M 520 1000 Q ${540 + 10 * Math.sin(t * 3)} 1120 520 1260 L 600 1260 Q ${600 + 10 * Math.sin(t * 3 + 1)} 1120 580 1000 Z`} fill={OXIDO} opacity={rojo} />
    <ellipse cx={560} cy={1300} rx={180 * rojo} ry={30} fill={OXIDO} opacity={rojo * 0.8} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Glaciar t={t} />
    <Texto x={880} y={680} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué este glaciar sangra?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.antartida], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={OXIDO} />
    </>
  );
};

// B. En la Antártida, de un glaciar blanco sale una cascada roja + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.antartida, T.cataratas], [1, 1.05])}>
      <Glaciar t={t} rojo={interpolate(t, [T.cascada - 0.2, T.cascada + 0.6], [0, 1], clamp)} />
      <Texto x={540} y={1430} size={34} color="#1A1630" op={aparece(t, T.herido)}>
        como si estuviera herido
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.cataratas} texto="la vida escondida debajo: al final" />
    </Lienzo>
  );
};

// C. Cataratas de Sangre, glaciar Taylor
export const Nombre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cataratas, T.lago], [1, 1.05])}>
        <Glaciar t={t} />
        <Tarjeta x={190} y={600} w={700} h={150} op={aparece(t, T.cataratas - 0.1)}>
          <Texto x={540} y={668} size={46} color={OXIDO}>
            Cataratas de Sangre
          </Texto>
          <Texto x={540} y={722} size={30} color={C.white} op={aparece(t, T.taylor)}>
            glaciar Taylor
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.cataratas} x={540} y={670} tam={80} color={OXIDO} />
    </>
  );
};

// D. Bajo el hielo, un lago tan salado que no se congela, con hierro disuelto y sin oxígeno
export const Lago: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.lago, T.grieta], [1, 1.05])}>
      <rect x={-60} y={640} width={1200} height={460} fill={HIELO} />
      <rect x={-60} y={1240} width={1200} height={280} fill="#5A5060" />
      <path d="M 120 1100 Q 540 1060 960 1100 L 960 1240 L 120 1240 Z" fill="#3A5A7A" opacity={aparece(t, T.lago - 0.1)} />
      {new Array(14).fill(0).map((_, i) => (
        <g key={i} opacity={aparece(t, T.hierro)}>
          <circle cx={180 + random(`fe${i}`) * 720 + 8 * Math.sin(t * 2 + i)} cy={1130 + random(`fy${i}`) * 90} r={14} fill="#6A8A5A" />
          <Texto x={180 + random(`fe${i}`) * 720 + 8 * Math.sin(t * 2 + i)} y={1137 + random(`fy${i}`) * 90} size={14} color="#FFFFFF">
            Fe
          </Texto>
        </g>
      ))}
      <Texto x={540} y={780} size={36} color="#1A1630" op={aparece(t, T.salada)}>
        agua saladísima: no se congela
      </Texto>
      <Texto x={540} y={860} size={34} color="#3A5A3A" op={aparece(t, T.hierro)}>
        con hierro disuelto
      </Texto>
      <g opacity={aparece(t, T.oxigeno)}>
        <Texto x={540} y={960} size={34} color={C.cyan}>
          O₂
        </Texto>
        <Cruz x={540} y={948} s={36} />
      </g>
    </Lienzo>
  );
};

// E. Sale por una grieta, toca el aire y el hierro se oxida al instante, como un clavo viejo: rojo
export const Oxida: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ox = interpolate(t, [T.oxida, T.rojo + 0.3], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.grieta, T.vida2], [1, 1.05])}>
        <rect x={-60} y={640} width={700} height={700} fill={HIELO} />
        <path d="M 640 640 L 600 900 L 660 1100 L 620 1340" stroke="#9AB8D8" strokeWidth={8} fill="none" opacity={aparece(t, T.grieta)} />
        <path d={`M 640 1000 Q 720 1100 700 1340 L 760 1340 Q 790 1100 680 990 Z`} fill={ox > 0.5 ? OXIDO : "#6A8AA8"} opacity={aparece(t, T.aire - 0.2)} />
        <Texto x={880} y={900} size={34} color={C.cyan} op={aparece(t, T.aire)}>
          aire
        </Texto>
        <g opacity={aparece(t, T.clavo)} transform="translate(860 1180)">
          <rect x={-14} y={-120} width={28} height={200} fill={OXIDO} />
          <rect x={-40} y={-130} width={80} height={20} rx={6} fill={OXIDO} />
          <path d="M -14 80 L 0 120 L 14 80 Z" fill={OXIDO} />
        </g>
        <Texto x={540} y={1440} size={36} color={OXIDO} op={aparece(t, T.sangre2)}>
          por eso parece sangre
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.oxida} x={720} y={1150} tam={70} color={OXIDO} />
    </>
  );
};

// F. Viven microbios aislados hace más de un millón de años, sin luz ni oxígeno, que respiran hierro
export const Vida: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.vida2, T.eso], [1, 1.06])}>
        <rect x={140} y={900} width={800} height={460} rx={40} fill="#3A5A7A" opacity={0.8} />
        {new Array(10).fill(0).map((_, i) => (
          <g key={i} opacity={aparece(t, T.microbios + i * 0.05)} transform={`translate(${220 + random(`m${i}`) * 640 + 12 * Math.sin(t * 2 + i)} ${960 + random(`my${i}`) * 340}) rotate(${i * 37})`}>
            <rect x={-30} y={-12} width={60} height={24} rx={12} fill="#9ADA6A" />
          </g>
        ))}
        <Cifra x={540} y={760} texto="+1 millón" sub="de años aislados" op={aparece(t, T.millon - 0.3)} w={520} />
        <Texto x={540} y={1440} size={34} color="#9ADA6A" op={aparece(t, T.respiran)}>
          respiran hierro
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.respiran} x={540} y={1130} r={300} color="#9ADA6A" />
    </>
  );
};

// G. Cierre: por eso este glaciar sangra (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
