import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha, Medidor, Persona, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/tunelazul/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Túnel de Lærdal (2000): 24,5 km; tres cavernas iluminadas cada ~6 km contra la monotonía.
export const T = {
  tunel: 0.66, // túnel
  noruega: 2.11, // Noruega
  cuevas: 3.42, // cuevas
  amarillo: 4.73, // amarillo
  final: 6.91, // final
  decoracion: 8.62, // decoración
  carretera: 11.78, // carretera
  largo: 12.65, // largo
  veinticuatro: 13.74, // veinticuatro
  ingenieros: 17.09, // ingenieros
  conductor: 18.91, // conductor
  igual: 21.31, // igual
  monotonia: 22.11, // monotonía
  sueno: 22.98, // sueño
  angustia: 25.78, // angustia
  tres: 27.60, // tres
  seis: 29.38, // seis
  amanecer: 32.98, // amanecer
  para: 33.96, // para
  rompen: 34.84, // Rompen
  despiertan: 36.07, // despiertan
  vuelta: 37.49, // vuelta
  eso: 39.20, // eso
  fin: 40.73, // FIN
};

const AZUL = "#2A6AE8";

// Túnel en perspectiva; cueva = 0..1 intensidad de la luz azul/amarilla
const Tunel: React.FC<{ readonly t: number; readonly cueva?: number }> = ({ t, cueva = 1 }) => (
  <g>
    <rect x={-60} y={560} width={1200} height={960} fill="#2A2420" />
    {new Array(6).fill(0).map((_, i) => {
      const k = ((i + (t * 0.6) % 1) / 6);
      const s = 0.15 + k * k * 1.4;
      return <path key={i} d={`M ${540 - 480 * s} ${1300} Q ${540 - 480 * s} ${1300 - 600 * s} 540 ${1300 - 640 * s} Q ${540 + 480 * s} ${1300 - 600 * s} ${540 + 480 * s} 1300`} stroke="#4A4038" strokeWidth={4 + 10 * k} fill="none" />;
    })}
    <path d="M 60 1300 Q 60 680 540 640 Q 1020 680 1020 1300 Z" fill={AZUL} opacity={0.55 * cueva} filter="url(#brillo)" />
    <path d="M 60 1300 Q 70 1150 120 1080 M 1020 1300 Q 1010 1150 960 1080" stroke={C.yellow} strokeWidth={24} fill="none" opacity={cueva} />
    <path d="M 400 1520 L 520 1300 L 560 1300 L 680 1520 Z" fill="#3A3A40" />
    {[0, 1, 2].map((i) => (
      <rect key={i} x={536} y={1320 + ((t * 200 + i * 70) % 200)} width={8} height={30} fill={C.yellow} />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Tunel t={t} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué este túnel es azul?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.noruega], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={AZUL} />
    </>
  );
};

// B. En Noruega, un túnel con cuevas iluminadas de azul y amarillo + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.noruega, T.carretera], [1, 1.05])}>
      <Tunel t={t} cueva={aparece(t, T.cuevas)} />
      <Tarjeta x={340} y={600} w={400} h={100} op={aparece(t, T.noruega - 0.1)}>
        <Texto x={540} y={665} size={42} color={C.white}>
          Noruega
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.carretera} texto="por qué no es solo decoración: al final" />
    </Lienzo>
  );
};

// C. Túnel de Lærdal: el de carretera más largo del mundo, 24,5 km
export const Largo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.carretera, T.ingenieros], [1, 1.05])}>
        <path d="M -60 1300 L 200 760 L 400 900 L 640 700 L 900 920 L 1140 820 L 1140 1300 Z" fill="#5A6A7A" />
        <line x1={60} y1={1200} x2={60 + 960 * interpolate(t, [T.largo, T.veinticuatro + 0.6], [0, 1], clamp)} y2={1200} stroke={C.yellow} strokeWidth={14} />
        <Tarjeta x={190} y={600} w={700} h={110} op={aparece(t, T.carretera - 0.3)}>
          <Texto x={540} y={670} size={46} color={C.white}>
            túnel de Lærdal
          </Texto>
        </Tarjeta>
        <Cifra x={540} y={1440} texto="24,5 km" op={aparece(t, T.veinticuatro - 0.2)} w={400} />
      </Lienzo>
      <Destello t={t} d={T.veinticuatro} x={540} y={1410} tam={70} color={C.yellow} />
    </>
  );
};

// D. Un túnel largo y siempre igual: la monotonía da sueño y bajo tierra puede dar angustia
export const Monotonia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.ingenieros, T.tres], [1, 1.05])}>
      <Tunel t={t} cueva={0} />
      <Persona x={540} y={1250} s={0.8} op={aparece(t, T.conductor)} />
      {[0, 1, 2].map((i) => (
        <Texto key={i} x={680 + i * 40} y={1000 - i * 40 - 10 * Math.sin(t * 2 + i)} size={40 + i * 10} color={C.white} op={aparece(t, T.sueno)}>
          z
        </Texto>
      ))}
      <Texto x={540} y={700} size={34} color={C.white} op={aparece(t, T.igual)}>
        largo y siempre igual
      </Texto>
      <Medidor x={230} y={1420} w={620} valor={0.8 * aparece(t, T.angustia)} color={C.red} etiqueta="angustia" op={aparece(t, T.angustia - 0.2)} />
    </Lienzo>
  );
};

// E. Tres cuevas gigantes, una cada ~6 km, con luces que imitan el amanecer
export const Cuevas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.tres, T.para], [1, 1.05])}>
        <Tunel t={t} cueva={aparece(t, T.amanecer - 0.3)} />
        <g opacity={aparece(t, T.tres) * (1 - aparece(t, T.amanecer - 0.3))}>
          <rect x={-60} y={560} width={1200} height={960} fill="#1A1630" opacity={0.85} />
          <line x1={100} y1={1000} x2={980} y2={1000} stroke={C.grey} strokeWidth={10} />
          {[0.25, 0.5, 0.75].map((m, i) => (
            <circle key={i} cx={100 + 880 * m} cy={1000} r={40} fill={AZUL} stroke={C.yellow} strokeWidth={6} opacity={aparece(t, T.tres + i * 0.2)} />
          ))}
          <Texto x={540} y={1120} size={34} color={C.white} op={aparece(t, T.seis)}>
            una cada 6 km
          </Texto>
        </g>
        <Texto x={540} y={1440} size={34} color={C.yellow} op={aparece(t, T.amanecer)}>
          luces que imitan el amanecer
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.amanecer} x={540} y={980} r={360} color={AZUL} />
    </>
  );
};

// F. Rompen la monotonía, te despiertan y dejan dar la vuelta o descansar
export const Para: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const tips: [string, number][] = [
    ["rompen la monotonía", T.rompen],
    ["te despiertan", T.despiertan],
    ["dar la vuelta o descansar", T.vuelta],
  ];
  return (
    <Lienzo zoom={interpolate(t, [T.para, T.eso], [1, 1.06])}>
      <rect x={-60} y={560} width={1200} height={960} fill={AZUL} opacity={0.25} />
      {tips.map(([txt, d], i) => (
        <g key={txt} opacity={aparece(t, d)}>
          <rect x={150} y={720 + i * 190} width={780} height={140} rx={30} fill={C.card} stroke={C.yellow} strokeWidth={4} />
          <Visto x={240} y={790 + i * 190} s={34} />
          <Texto x={310} y={805 + i * 190} size={36} color={C.white} anchor="start">
            {txt}
          </Texto>
        </g>
      ))}
      <Flecha x1={800} y1={1380} x2={800} y2={1300} color={C.yellow} op={0} />
    </Lienzo>
  );
};

// G. Cierre: por eso este túnel es azul (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
