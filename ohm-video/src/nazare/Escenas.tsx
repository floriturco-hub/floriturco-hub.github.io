import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/nazare/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Cañón de Nazaré (~230 km, hasta ~5 km); récord Guinness: Sebastian Steudtner, 26,21 m (2020).
export const T = {
  nazare: 0.36, // Nazaré
  portugal: 3.06, // Portugal
  invierno: 3.85, // invierno
  pisos: 7.05, // pisos
  final: 8.14, // final
  canon: 11.71, // cañón
  doscientos: 13.60, // doscientos
  cinco: 15.93, // cinco
  playa: 19.13, // playa
  rapido: 21.09, // rápido
  lados: 25.05, // lados
  doblan: 26.44, // doblan
  juntan: 27.13, // juntan
  suman: 28.80, // suman
  corriente: 30.25, // corriente
  record2: 33.53, // récord
  aleman: 34.84, // alemán
  veintiseis: 36.18, // veintiséis
  y2020: 37.45, // 2020
  eso: 38.69, // eso
  fin: 40.95, // FIN
};

const MAR = "#1A5A9A";

const OlaGigante: React.FC<{ readonly t: number; readonly alto?: number; readonly surf?: number }> = ({ t, alto = 1, surf = 1 }) => (
  <g>
    <rect x={-60} y={1260} width={1200} height={260} fill={MAR} />
    <path d={`M -60 1260 L 200 1260 Q 520 ${1260 - 40 * alto} 620 ${1260 - 600 * alto} Q 700 ${1260 - 680 * alto} 820 ${1260 - 560 * alto} Q 760 ${1260 - 540 * alto} 760 ${1260 - 460 * alto} Q 900 1260 1140 1260 L 1140 1520 L -60 1520 Z`} fill="#2A7AC8" />
    <path d={`M 620 ${1260 - 600 * alto} Q 700 ${1260 - 690 * alto} 830 ${1260 - 560 * alto}`} stroke="#FFFFFF" strokeWidth={18} fill="none" strokeLinecap="round" />
    <g opacity={surf} transform={`translate(${500 + 10 * Math.sin(t * 2)} ${1260 - 320 * alto})`}>
      <ellipse cx={0} cy={0} rx={34} ry={7} fill={C.yellow} transform="rotate(-30)" />
      <circle cx={-6} cy={-44} r={9} fill="#E8B48E" />
      <path d="M -6 -36 L -6 -10 M -6 -26 L -24 -16 M -6 -26 L 12 -34" stroke="#1A1630" strokeWidth={5} />
    </g>
  </g>
);

const Edificio: React.FC<{ readonly x: number; readonly base: number; readonly pisos: number; readonly h: number; readonly op?: number }> = ({ x, base, pisos, h, op = 1 }) => (
  <g opacity={op}>
    <rect x={x - 70} y={base - h} width={140} height={h} fill="#8C88A8" />
    {new Array(pisos).fill(0).map((_, i) => (
      <line key={i} x1={x - 70} y1={base - (h / pisos) * i} x2={x + 70} y2={base - (h / pisos) * i} stroke="#5A5678" strokeWidth={3} />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <OlaGigante t={t} alto={1 + 0.03 * Math.sin(t * 2)} />
    <Texto x={300} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué Nazaré tiene olas gigantes?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.portugal], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#FFFFFF" />
    </>
  );
};

// B. En un pueblo de Portugal, en invierno, olas más altas que un edificio de ocho pisos + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.portugal, T.canon], [1, 1.05])}>
      <OlaGigante t={t} surf={0} />
      <Edificio x={200} base={1260} pisos={8} h={540} op={aparece(t, T.pisos - 0.2)} />
      <Tarjeta x={560} y={600} w={420} h={100} op={aparece(t, T.portugal - 0.1)}>
        <Texto x={770} y={665} size={40} color={C.white}>
          Portugal
        </Texto>
      </Tarjeta>
      <Texto x={200} y={690} size={30} color={C.white} op={aparece(t, T.pisos)}>
        8 pisos
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.canon} texto="el récord: al final" />
    </Lienzo>
  );
};

// C. Bajo el mar, un cañón de más de 200 km y hasta 5 km de profundidad, que apunta a la playa
export const Canon: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.canon, T.rapido], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={MAR} />
        <rect x={900} y={560} width={240} height={960} fill="#E8C878" />
        <path d="M -60 1000 Q 400 980 880 1040 L 900 1060 Q 400 1080 -60 1120 Z" fill="#0A2A5A" opacity={aparece(t, T.canon - 0.1)} />
        <Texto x={400} y={960} size={34} color={C.white} op={aparece(t, T.canon)}>
          cañón submarino
        </Texto>
        <Cifra x={350} y={1300} texto="+200 km" sub="de largo" op={aparece(t, T.doscientos - 0.2)} w={360} />
        <Cifra x={350} y={760} texto="5 km" sub="de profundidad" op={aparece(t, T.cinco - 0.2)} w={340} />
        <Flecha x1={700} y1={1050} x2={890} y2={1050} color={C.yellow} op={aparece(t, T.playa)} />
        <Texto x={1000} y={1000} size={28} color="#5A3A10" op={aparece(t, T.playa)}>
          playa
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.playa} x={880} y={1050} tam={60} color={C.yellow} />
    </>
  );
};

// D. Sobre el cañón las olas van más rápido que a los lados: se doblan, se juntan en un punto y se suman
export const Suman: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const dob = interpolate(t, [T.doblan - 0.3, T.juntan + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.rapido, T.corriente], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={MAR} />
        <rect x={-60} y={980} width={1200} height={160} fill="#0A2A5A" opacity={0.6} />
        <rect x={960} y={560} width={180} height={960} fill="#E8C878" />
        {[0, 1, 2, 3].map((i) => {
          const x = 200 + i * 170 + ((t * 40) % 170);
          return <path key={i} d={`M ${x - 80 * dob} 640 Q ${x + 60} 1060 ${x - 80 * dob} 1480`} stroke="#FFFFFF" strokeWidth={8} fill="none" opacity={aparece(t, T.rapido)} />;
        })}
        <Texto x={420} y={1060} size={30} color={C.yellow} op={aparece(t, T.rapido)}>
          más rápido en lo profundo
        </Texto>
        <circle cx={900} cy={1060} r={40 + 30 * aparece(t, T.suman)} fill={C.yellow} opacity={0.5 * aparece(t, T.juntan)} filter="url(#brillo)" />
        <Texto x={540} y={680} size={34} color={C.white} op={aparece(t, T.suman)}>
          se juntan en un punto y se suman
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.suman} x={900} y={1060} r={180} color={C.yellow} />
    </>
  );
};

// E. Una corriente que sale de la playa las empuja hacia arriba
export const Corriente: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.corriente, T.record2], [1, 1.05])}>
      <OlaGigante t={t} surf={0} alto={interpolate(t, [T.corriente, T.record2], [0.7, 1], clamp)} />
      <Flecha x1={1060} y1={1380} x2={780} y2={1380} color={C.cyan} op={aparece(t, T.corriente)} />
      <Flecha x1={700} y1={1200} x2={700} y2={900} color={C.yellow} op={aparece(t, T.corriente + 0.4)} />
      <Texto x={540} y={660} size={34} color={C.cyan} op={aparece(t, T.corriente)}>
        una corriente sale de la playa
      </Texto>
    </Lienzo>
  );
};

// F. Récord: un surfista alemán bajó una ola de 26 metros en 2020
export const Record: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.record2, T.eso], [1, 1.06])}>
        <OlaGigante t={t} surf={aparece(t, T.aleman)} />
        <Cifra x={300} y={760} texto="26 m" sub={t > T.y2020 ? "2020" : ""} op={aparece(t, T.veintiseis - 0.2)} w={340} />
      </Lienzo>
      <Particulas t={t} d={T.veintiseis} x={720} y={700} n={22} semilla="nz" velocidad={320} gravedad={500} vida={1} duracion={0.3} colores={["#FFFFFF", "#BFE8FF"]} />
      <Destello t={t} d={T.veintiseis} x={300} y={740} tam={80} color={C.yellow} />
    </>
  );
};

// G. Cierre: por eso Nazaré tiene olas gigantes (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
