import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cruz, Persona, Reloj, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/comernadar/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Mito de esperar 1 h tras comer: la Cruz Roja Americana (2011) no halló ahogamientos
// atribuibles a nadar tras comer. El alcohol interviene en hasta un 70 % de las muertes en actividades acuáticas de adultos.
export const T = {
  hora: 2.84, // hora
  final: 5.64, // final
  digestion: 8.73, // digestión
  calambre: 11.35, // calambre
  estomago: 14.91, // estómago
  sobra: 16.62, // sobra
  cruz: 18.98, // Cruz
  llena: 23.13, // llena
  pesadez: 26.00, // pesadez
  yp: 28.00, // ¿Y
  alcohol: 30.07, // alcohol
  adultos: 32.80, // adultos
  eso: 33.53, // eso
  fin: 35.64, // FIN
};

const AGUA = "#2A8AC8";

const Piscina: React.FC<{ readonly t: number }> = ({ t }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill="#E8F0D8" />
    <rect x={-60} y={1040} width={1200} height={480} fill={AGUA} />
    {Array.from({ length: 6 }, (_, i) => (
      <path key={i} d={`M ${-60 + i * 220} ${1100 + (i % 2) * 120} q 50 ${-14 + 8 * Math.sin(t * 2 + i)} 100 0`} stroke="#8AD0F8" strokeWidth={5} fill="none" />
    ))}
  </>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Piscina t={t} />
    <Persona x={300} y={1000} s={1.3} color="#3A6AD8" />
    <Reloj x={760} y={840} r={110} frac={(t * 0.4) % 1} color={C.red} op={1} />
    <Texto x={540} y={720} size={110} color={C.red} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿de verdad hay que esperar?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.hora], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Te dijeron que esperaras una hora + bucle abierto (qué sí es peligroso)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.hora, T.digestion], [1, 1.05])}>
      <Inicio t={t} q={0} />
      <Tarjeta x={290} y={620} w={500} h={100} op={aparece(t, T.hora)}>
        <Texto x={540} y={686} size={48} color={C.red}>
          ¿1 hora?
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.digestion} texto="qué sí es peligroso: al final" />
    </Lienzo>
  );
};

// C. La idea: la digestión roba sangre a los músculos, calambre y te ahogas; llega más sangre al estómago, pero hay de sobra
export const Sangre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.digestion, T.cruz], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#1A2238" />
        <path d="M 540 780 L 540 1300" stroke="#3A3A4A" strokeWidth={130} strokeLinecap="round" />
        <circle cx={540} cy={760} r={80} fill="#3A3A4A" />
        <ellipse cx={540} cy={1060} rx={70} ry={50} fill={C.orange} opacity={aparece(t, T.digestion)} />
        <path d="M 470 860 L 300 1100 M 610 860 L 780 1100 M 500 1300 L 460 1460 M 580 1300 L 620 1460" stroke="#3A3A4A" strokeWidth={50} strokeLinecap="round" />
        {Array.from({ length: 10 }, (_, i) => {
          const p = ((t - T.digestion) * 0.6 + i / 10) % 1;
          const dest = t > T.sobra ? (i % 2 ? [320, 1080] : [540, 1060]) : [540, 1060];
          return <circle key={i} cx={interpolate(p, [0, 1], [540, dest[0]])} cy={interpolate(p, [0, 1], [880, dest[1]])} r={10} fill={C.red} opacity={aparece(t, T.digestion)} />;
        })}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.digestion)}>
          {t < T.calambre ? "la digestión se lleva la sangre..." : t < T.estomago ? "¿calambre y te ahogas?" : t < T.sobra ? "llega más al estómago" : "pero hay de sobra para ambos"}
        </Texto>
        <Visto x={880} y={1300} s={60} op={aparece(t, T.sobra)} />
      </Lienzo>
      <Destello t={t} d={T.sobra} x={540} y={1060} tam={110} color={"#3AE87A"} />
    </>
  );
};

// D. La Cruz Roja no encontró ahogamientos por nadar con la barriga llena; como mucho pesadez o un pequeño calambre
export const Datos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cruz, T.yp], [1, 1.05])}>
        <Piscina t={t} />
        <g opacity={aparece(t, T.cruz)}>
          <rect x={440} y={680} width={200} height={200} fill="#FFFFFF" />
          <rect x={510} y={700} width={60} height={160} fill={C.red} />
          <rect x={460} y={750} width={160} height={60} fill={C.red} />
        </g>
        <Tarjeta x={190} y={920} w={700} h={100} op={aparece(t, T.llena - 0.6)}>
          <Texto x={540} y={986} size={40} color={"#3A2A1A"}>
            0 ahogamientos por comer
          </Texto>
        </Tarjeta>
        <Persona x={540} y={1240} s={1} color="#3A6AD8" />
        <Texto x={540} y={1460} size={36} color={C.white} op={aparece(t, T.pesadez)}>
          como mucho, pesadez
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.llena} x={540} y={970} tam={110} color={C.yellow} />
    </>
  );
};

// E. ¿Y qué sí es peligroso? El alcohol: aparece en muchísimos ahogamientos de adultos
export const Alcohol: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <Piscina t={t} />
        <g opacity={aparece(t, T.alcohol)} transform="translate(540 960)">
          <path d="M -60 -160 L 60 -160 L 50 40 Q 50 80 0 80 Q -50 80 -50 40 Z" fill="#E8B83A" opacity={0.8} />
          <rect x={-60} y={-200} width={120} height={50} rx={10} fill="#FFFFFF" />
        </g>
        <Cruz x={760} y={880} s={70} op={aparece(t, T.alcohol + 0.4)} />
        <Texto x={540} y={650} size={44} color={"#1A2A3A"} op={aparece(t, T.yp)}>
          {t < T.alcohol ? "¿y qué sí es peligroso?" : "el alcohol"}
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.adultos - 0.6)}>
          <Texto x={540} y={1466} size={40} color={C.red}>
            en muchísimos ahogamientos
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.alcohol} x={540} y={900} r={300} color={C.red} />
    </>
  );
};

// F. Cierre: por eso no hace falta esperar para nadar (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
