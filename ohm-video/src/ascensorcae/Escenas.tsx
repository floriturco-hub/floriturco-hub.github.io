import { interpolate } from "remotion";
import { Destello, Onda, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Flecha, Medidor, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/ascensorcae/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Elisha Otis, freno de seguridad (1854).
export const T = {
  ascensor: 1.08, // ascensor
  dicen: 1.92, // Dicen
  saltes: 3.90, // saltes
  golpe: 5.12, // golpe
  final: 5.90, // final
  funcionaria: 6.96, // funcionaría
  problema: 8.10, // problema
  velocidad: 9.62, // velocidad
  pisos: 12.02, // pisos
  abajo: 12.80, // abajo
  salto: 15.28, // salto
  nada: 18.06, // nada
  ademas: 18.70, // Además
  instante: 20.18, // instante
  acostarte: 23.40, // acostarte
  repartir: 24.66, // repartir
  pero: 26.80, // Pero
  dificil: 28.30, // difícil
  otis: 31.96, // Otis
  freno: 32.86, // freno
  traban: 34.82, // traban
  saltar: 35.86, // Saltar
  fin: 37.18, // FIN
};

// Cabina con persona dentro; salta = 0..1
const Cabina: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly salta?: number; readonly acostado?: boolean }> = ({ x, y, s = 1, salta = 0, acostado = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <line x1={0} y1={-200} x2={0} y2={-700} stroke="#8A90A4" strokeWidth={6} />
    <rect x={-160} y={-200} width={320} height={400} rx={12} fill="#3A3F5C" stroke="#C8CED8" strokeWidth={8} />
    <line x1={0} y1={-190} x2={0} y2={190} stroke="#2A2F44" strokeWidth={4} />
    {acostado ? (
      <g transform="translate(0 170) rotate(-90)">
        <Persona x={0} y={60} s={0.75} color={C.purpleLight} />
      </g>
    ) : (
      <Persona x={0} y={130 - salta * 90} s={1} color={C.purpleLight} />
    )}
  </g>
);

const Hueco: React.FC = () => (
  <g>
    <rect x={300} y={540} width={480} height={980} fill="#15121E" />
    <rect x={300} y={540} width={14} height={980} fill="#5A6070" />
    <rect x={766} y={540} width={14} height={980} fill="#5A6070" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => {
  const u = (t % 1.8) / 1.8;
  return (
    <>
      <Hueco />
      <Cabina x={540} y={700 + 500 * u * u} s={0.9} salta={u > 0.7 ? 1 : 0} />
      <Texto x={890} y={760} size={150} color={C.yellow} op={q}>
        ?
      </Texto>
    </>
  );
};

// A. Gancho: ¿saltar te salva del ascensor?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.dicen], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.red} />
    </>
  );
};

// B. Dicen que saltes justo antes del golpe + bucle abierto (lo que sí funcionaría)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = interpolate(t, [T.dicen, T.golpe], [0, 1], clamp);
  const s = sacudida(t, T.golpe, 18, 0.5);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.dicen, T.problema], [1, 1.05])} dx={s.dx} dy={s.dy}>
        <Hueco />
        <Cabina x={540} y={700 + 560 * p * p} s={0.9} salta={aparece(t, T.saltes)} />
        <Texto x={540} y={1470} size={44} color={C.yellow} op={aparece(t, T.saltes)}>
          ¿saltar justo antes?
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.problema} texto="lo que sí funcionaría: al final" />
      </Lienzo>
      <Flash t={t} d={T.golpe} color={C.white} />
    </>
  );
};

// C. Caes a la misma velocidad: desde 10 pisos, más de 80 km/h; tu salto resta unos 10
export const Problema: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const v = Math.round(interpolate(t, [T.pisos - 0.3, T.abajo + 0.6], [0, 87], clamp));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.problema, T.ademas], [1, 1.05])}>
        <Hueco />
        <Cabina x={540} y={1000} s={0.9} />
        <Flecha x1={250} y1={800} x2={250} y2={1100} color={C.red} op={aparece(t, T.velocidad)} />
        <Flecha x1={830} y1={800} x2={830} y2={1100} color={C.red} op={aparece(t, T.velocidad)} />
        <Texto x={540} y={620} size={40} color={C.white} op={aparece(t, T.velocidad)}>
          caes a la misma velocidad
        </Texto>
        <Cifra x={540} y={1400} texto={`${v} km/h`} sub="desde 10 pisos" op={aparece(t, T.pisos)} color={C.red} w={460} />
        <g opacity={aparece(t, T.salto)}>
          <Medidor x={140} y={1180} w={260} valor={10 / 87} color={C.cyan} etiqueta="tu salto: −10" />
          <Texto x={270} y={1270} size={36} color={C.cyan} op={aparece(t, T.nada)}>
            casi nada
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// D. Tendrías que acertar el instante exacto sin ver el suelo
export const Instante: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cursor = ((t - T.ademas) * 0.7) % 1;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ademas, T.acostarte], [1, 1.05])}>
        <rect x={140} y={900} width={800} height={60} rx={30} fill="#2A2440" />
        <rect x={880} y={900} width={16} height={60} fill={C.yellow} filter="url(#brillo)" />
        <rect x={140 + 800 * cursor - 4} y={880} width={8} height={100} fill={C.white} opacity={aparece(t, T.instante)} />
        <Texto x={540} y={820} size={44} color={C.white} op={aparece(t, T.instante)}>
          el instante exacto
        </Texto>
        <g opacity={aparece(t, T.instante + 0.6)}>
          <rect x={340} y={1060} width={400} height={300} rx={20} fill="#05030F" stroke="#3A3448" strokeWidth={6} />
          <Texto x={540} y={1230} size={40} color={C.grey}>
            sin ver el suelo
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// E. Lo que más ayudaría: acostarte en el piso para repartir el golpe
export const Acostarte: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.acostarte, T.pero], [1, 1.06])}>
        <Hueco />
        <Cabina x={540} y={1050} s={1} acostado />
        <g opacity={aparece(t, T.repartir)}>
          {[-120, -60, 0, 60, 120].map((dx) => (
            <Flecha key={dx} x1={540 + dx} y1={1320} x2={540 + dx} y2={1250} color={C.cyan} grosor={6} />
          ))}
        </g>
        <Texto x={540} y={620} size={40} color={C.cyan} op={aparece(t, T.acostarte)}>
          mejor: acostarte en el piso
        </Texto>
        <Texto x={540} y={1440} size={36} color={C.white} op={aparece(t, T.repartir)}>
          reparte el golpe
        </Texto>
      </Lienzo>
    </>
  );
};

// F. Desde 1854, con el freno de Elisha Otis, los ascensores se traban solos
export const Freno: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const traba = aparece(t, T.traban - 0.2);
  const s = sacudida(t, T.traban, 12, 0.4);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pero, T.saltar], [1, 1.05])} dx={s.dx} dy={s.dy}>
        <Cifra x={540} y={680} texto="1854" sub="freno de Elisha Otis" op={aparece(t, T.otis - 0.4)} color={C.yellow} w={540} />
        {/* rieles dentados */}
        {[300, 780].map((x) => (
          <g key={x}>
            <rect x={x - 10} y={820} width={20} height={680} fill="#5A6070" />
            {new Array(14).fill(0).map((_, i) => (
              <path key={i} d={`M ${x + (x < 540 ? 10 : -10)} ${840 + i * 48} l ${x < 540 ? 24 : -24} 20 l ${x < 540 ? -24 : 24} 20 Z`} fill="#8A90A4" />
            ))}
          </g>
        ))}
        <g transform={`translate(0 ${(1 - traba) * 60})`}>
          <rect x={360} y={1000} width={360} height={300} rx={12} fill="#3A3F5C" stroke="#C8CED8" strokeWidth={8} />
          <path d={`M 360 1010 L ${360 - 40 * traba} ${990} L 360 990 Z`} fill={C.yellow} stroke={C.yellow} strokeWidth={10} />
          <path d={`M 720 1010 L ${720 + 40 * traba} ${990} L 720 990 Z`} fill={C.yellow} stroke={C.yellow} strokeWidth={10} />
        </g>
        <Texto x={540} y={1450} size={44} color={C.yellow} op={aparece(t, T.traban)}>
          ¡se traban solos!
        </Texto>
        <Texto x={540} y={600} size={36} color={C.white} op={aparece(t, T.dificil) * (1 - aparece(t, T.otis - 0.4))}>
          es muy difícil que caiga
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.traban} x={320} y={990} tam={90} color={C.yellow} />
      <Destello t={t} d={T.traban} x={760} y={990} tam={90} color={C.yellow} />
    </>
  );
};

// G. Cierre: saltar no te salva (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.saltar, T.fin + 0.5], [1, 1.12])}>
        <Inicio t={t} q={0} />
        <Cruz x={890} y={700} s={70} op={aparece(t, T.saltar + 0.3)} />
      </Lienzo>
      <Onda t={t} d={T.saltar + 0.3} x={890} y={700} r={160} color={C.red} />
    </>
  );
};
