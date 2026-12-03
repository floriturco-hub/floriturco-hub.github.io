import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/holandamar/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Países Bajos: ~1/4 bajo el nivel del mar; diques, molinos, pólderes, bombeo; inundación de 1953;
// barrera Maeslant (brazos de ~210 m, cierre automático).
export const T = {
  cuarta: 2.40, // cuarta
  mar: 5.67, // mar
  final: 6.54, // final
  diques: 10.62, // diques
  molinos: 13.74, // molinos
  polderes: 16.00, // pólderes
  baja: 20.00, // baja
  bombas: 23.20, // bombas
  anio: 24.66, // 1953
  tormenta: 26.40, // tormenta
  murieron: 27.93, // murieron
  yp: 30.04, // ¿Y
  roterdam: 31.42, // Róterdam
  eiffel: 34.95, // Eiffel
  solos: 36.07, // solos
  eso: 37.74, // eso
  fin: 39.71, // FIN
};

const CIELO = "#8AB8E0";
const MAR = "#2A6AAA";
const PRADO = "#6AA84A";
const DIQUE = "#8A7A5A";

// Corte: mar a la derecha (nivel `nm`), dique y pólder bajo a la izquierda
const Corte: React.FC<{ readonly t: number; readonly nm?: number; readonly agua?: number; readonly roto?: number }> = ({ t, nm = 1050, agua = 0, roto = 0 }) => (
  <g>
    <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
    <rect x={620} y={nm + 6 * Math.sin(t * 2)} width={520} height={1520 - nm} fill={MAR} />
    <rect x={-60} y={1220} width={640} height={300} fill={PRADO} />
    <rect x={-60} y={1220 - 200 * agua} width={640} height={200 * agua + 10} fill={MAR} opacity={agua} />
    <path d={roto > 0 ? "M 520 1520 L 560 980 L 590 980 L 600 1160 L 640 1160 L 660 980 L 720 1520 Z" : "M 520 1520 L 580 980 L 660 980 L 720 1520 Z"} fill={DIQUE} />
    <line x1={-60} y1={1050} x2={1140} y2={1050} stroke={C.white} strokeWidth={3} strokeDasharray="14 10" />
  </g>
);

const Molino: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly s?: number }> = ({ x, y, t, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -40 0 L -25 -200 L 25 -200 L 40 0 Z" fill="#7A4A2A" />
    <g transform={`translate(0 -190) rotate(${t * 90})`}>
      {[0, 90, 180, 270].map((a) => (
        <rect key={a} x={-10} y={-150} width={20} height={150} fill="#E8E0D0" transform={`rotate(${a})`} />
      ))}
    </g>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Corte t={t} />
    <Molino x={240} y={1220} t={t} />
    <Texto x={300} y={820} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué Holanda no se inunda?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.cuarta], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Una cuarta parte bajo el nivel del mar + bucle abierto (la barrera que se cierra sola)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cuarta, T.diques], [1, 1.05])}>
        <Corte t={t} />
        <g opacity={aparece(t, T.cuarta)}>
          <Cifra x={540} y={700} texto="1/4" sub="del país, bajo el mar" color={C.yellow} />
        </g>
        <g opacity={aparece(t, T.mar)}>
          <Flecha x1={260} y1={1050} x2={260} y2={1210} color="#FF6A5A" />
          <Texto x={260} y={1300} size={34} color={C.white}>
            bajo el mar
          </Texto>
        </g>
        <BucleAbierto t={t} d={T.final} hasta={T.diques} texto="la barrera que se cierra sola: al final" />
      </Lienzo>
      <Destello t={t} d={T.cuarta} x={540} y={680} tam={80} color={C.yellow} />
    </>
  );
};

// C. Diques alrededor de lagos y molinos que sacan el agua: nacen los pólderes
export const Polder: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const seco = interpolate(t, [T.molinos, T.polderes + 1], [1, 0], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.diques, T.baja], [1, 1.05])}>
      <Corte t={t} agua={seco} />
      <Molino x={200} y={1220} t={t} s={aparece(t, T.molinos)} />
      <Molino x={400} y={1220} t={t + 0.3} s={0.8 * aparece(t, T.molinos)} />
      <Texto x={620} y={930} size={34} color={C.white} op={aparece(t, T.diques)}>
        dique
      </Texto>
      <Tarjeta x={90} y={640} w={600} h={100} op={aparece(t, T.polderes)}>
        <Texto x={390} y={706} size={42} color={C.yellow}>
          pólder: tierra seca
        </Texto>
      </Tarjeta>
    </Lienzo>
  );
};

// D. El suelo seco baja: hay que bombear sin parar, hoy con bombas eléctricas
export const Bombeo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.baja, T.anio], [1, 1.05])}>
        <Corte t={t} />
        <g opacity={aparece(t, T.bombas)}>
          <rect x={340} y={1120} width={120} height={100} rx={10} fill="#C8C8D0" />
          <path d="M 460 1150 Q 560 1150 580 1000" fill="none" stroke="#5A9AD8" strokeWidth={14} />
          <Texto x={400} y={1100} size={30} color={C.white}>
            bomba
          </Texto>
        </g>
        <g opacity={aparece(t, T.baja)}>
          <Flecha x1={140} y1={1160} x2={140} y2={1280} color="#FF6A5A" />
          <Texto x={540} y={660} size={42} color={C.white}>
            el suelo seco baja
          </Texto>
        </g>
      </Lienzo>
      <Particulas t={t} d={T.bombas} x={580} y={1000} n={14} color="#7AC0FF" semilla="bomba" />
    </>
  );
};

// E. 1953: una tormenta rompió los diques; murieron casi dos mil personas
export const Tormenta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const rot = aparece(t, T.tormenta + 0.5);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.anio, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#3A4458" />
        <Corte t={t * 3} nm={980} agua={interpolate(t, [T.tormenta + 0.5, T.murieron], [0, 1], clamp)} roto={rot} />
        <rect x={-60} y={560} width={1200} height={400} fill="#3A4458" opacity={0.8} />
        <g opacity={aparece(t, T.anio)}>
          <Cifra x={540} y={720} texto="1953" color={C.white} />
        </g>
        <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.murieron)}>
          <Texto x={540} y={1446} size={42} color="#FF8A7A">
            casi 2.000 muertos
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.tormenta + 0.5} x={620} y={1080} tam={90} color={C.white} />
    </>
  );
};

// F. ¿Y la barrera? Cerca de Róterdam, dos brazos de acero tan largos como la torre Eiffel que se cierran solos
export const Barrera: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.solos - 0.4, T.solos + 1], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={PRADO} />
        <path d="M 380 560 L 700 560 L 700 1520 L 380 1520 Z" fill={MAR} />
        {[0, 1].map((i) => {
          const lado = i ? 1 : -1;
          const a = (lado * (90 - 90 * k));
          return (
            <g key={i} transform={`translate(${i ? 760 : 320} 1040) rotate(${180 * i + a})`} opacity={aparece(t, T.roterdam)}>
              <rect x={0} y={-16} width={210} height={32} fill="#D8D8E0" />
              <path d="M 0 -16 L 120 -80 M 0 16 L 120 80" stroke="#A8A8B0" strokeWidth={8} />
            </g>
          );
        })}
        <Texto x={540} y={650} size={44} color={C.yellow} op={aparece(t, T.yp)}>
          ¿y la barrera?
        </Texto>
        <Texto x={540} y={1440} size={36} color={C.white} op={aparece(t, T.eiffel)}>
          cada brazo, tan largo como la torre Eiffel
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.solos + 1} x={540} y={1040} r={220} color={C.white} />
    </>
  );
};

// G. Cierre: por eso Holanda no se inunda (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
