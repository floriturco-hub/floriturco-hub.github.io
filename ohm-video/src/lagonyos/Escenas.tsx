import { interpolate } from "remotion";
import { Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/lagonyos/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Lago Nyos (Camerún), 21-8-1986: erupción límnica de CO2, ~1.746 muertos hasta ~25 km;
// desde 2001, tubos de desgasificación.
export const T = {
  camerun: 4.07, // Camerún
  noche: 7.56, // noche
  final: 8.58, // final
  nyos: 11.16, // Nyos
  volcan: 12.69, // volcán
  dioxido: 14.69, // dióxido
  botella: 18.62, // botella
  removio: 21.31, // removió
  gas: 22.84, // gas
  pesa: 25.71, // pesa
  valles: 27.42, // valles
  oxigeno: 28.51, // oxígeno
  durmio: 31.64, // durmió
  yp: 33.38, // ¿Y
  tubos: 35.20, // tubos
  fuente: 38.11, // fuente
  eso: 38.98, // eso
  fin: 40.80, // FIN
};

const NOCHE = "#0E1430";
const LAGO = "#2A5A7A";

// Paisaje nocturno: cráter con el lago entre montañas, luna y casitas en el valle
const Paisaje: React.FC<{ readonly t: number; readonly luces?: number }> = ({ t, luces = 1 }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={NOCHE} />
    <circle cx={880} cy={680} r={50} fill="#E8E6D0" />
    <path d="M -60 1100 L 200 820 L 380 960 L 700 960 L 860 800 L 1140 1060 L 1140 1520 L -60 1520 Z" fill="#1E2A20" />
    <ellipse cx={540} cy={975} rx={170} ry={26} fill={LAGO} />
    {[120, 250, 820, 950].map((x, i) => (
      <g key={x} transform={`translate(${x} ${1300 + (i % 2) * 60})`}>
        <rect x={-40} y={-50} width={80} height={60} fill="#3A2E2A" />
        <path d="M -50 -50 L 0 -90 L 50 -50 Z" fill="#5A3A2A" />
        <rect x={-12} y={-34} width={24} height={20} fill="#F8C848" opacity={luces * (0.7 + 0.3 * Math.sin(t * 3 + i))} />
      </g>
    ))}
  </>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Paisaje t={t} />
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿un lago puede matar gente?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.camerun], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Camerún, 1986: casi 1.800 muertos en una noche + bucle abierto (cómo lo desactivaron)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.camerun, T.nyos], [1, 1.05])}>
      <Paisaje t={t} luces={1 - aparece(t, T.noche)} />
      <Texto x={540} y={650} size={46} color={C.white} op={aparece(t, T.camerun)}>
        Camerún, 1986
      </Texto>
      <Cifra x={540} y={1180} texto="~1.800" sub="personas en una noche" op={aparece(t, T.camerun + 1.2)} color={C.red} />
      <BucleAbierto t={t} d={T.final} hasta={T.nyos} texto="cómo lo desactivaron: al final" />
    </Lienzo>
  );
};

// C. El lago Nyos sobre un volcán: el CO2 del fondo queda disuelto en el agua fría, como en una botella cerrada
export const Fondo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.nyos, T.removio], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#3A2A20" />
      <path d="M 60 720 L 1020 720 L 860 1260 L 220 1260 Z" fill={LAGO} />
      <path d="M 140 990 L 940 990 L 860 1260 L 220 1260 Z" fill="#1A3A5A" />
      <path d="M 540 1500 L 500 1260 M 540 1500 L 580 1260" stroke={C.orange} strokeWidth={10} opacity={aparece(t, T.volcan)} />
      <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.nyos)}>
        lago Nyos
      </Texto>
      <g opacity={aparece(t, T.dioxido)}>
        {Array.from({ length: 26 }, (_, i) => (
          <circle key={i} cx={260 + ((i * 89) % 560)} cy={1020 + ((i * 47) % 220)} r={9} fill="#CFE8FF" opacity={0.75} />
        ))}
        <Texto x={540} y={1380} size={40} color={C.cyan}>
          CO₂ disuelto en el fondo
        </Texto>
      </g>
      <g opacity={aparece(t, T.botella)} transform="translate(930 860)">
        <rect x={-45} y={-80} width={90} height={190} rx={22} fill="#3A8A4A" opacity={0.8} />
        <rect x={-18} y={-120} width={36} height={44} fill="#3A8A4A" opacity={0.8} />
        <rect x={-22} y={-136} width={44} height={20} rx={4} fill={C.red} />
      </g>
    </Lienzo>
  );
};

// D. Algo removió el agua: el gas sale de golpe, baja por los valles y desplaza el oxígeno hasta 25 km
export const Nube: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sube = interpolate(t, [T.gas, T.pesa], [0, 1], clamp);
  const baja = interpolate(t, [T.valles, T.oxigeno + 1], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.removio, T.yp], [1, 1.05])}>
        <Paisaje t={t} luces={1 - aparece(t, T.durmio)} />
        <g opacity={sube * (1 - 0.4 * baja)}>
          {Array.from({ length: 12 }, (_, i) => (
            <circle key={i} cx={460 + ((i * 37) % 160)} cy={960 - sube * (120 + (i % 4) * 40)} r={50 + sube * 40} fill="#B8C8D8" opacity={0.5} />
          ))}
        </g>
        <path d={`M 380 960 Q 200 ${1000 + baja * 100} -60 ${1060 + baja * 300} L -60 1520 L ${380 - baja * 300} 1520 Z`} fill="#B8C8D8" opacity={0.55 * baja} />
        <path d={`M 700 960 Q 880 ${1000 + baja * 100} 1140 ${1060 + baja * 300} L 1140 1520 L ${700 + baja * 300} 1520 Z`} fill="#B8C8D8" opacity={0.55 * baja} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.removio)}>
          algo removió el agua
        </Texto>
        <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.pesa) * (1 - aparece(t, T.oxigeno))}>
          <Texto x={540} y={1446} size={40} color={C.cyan}>
            pesa más que el aire
          </Texto>
        </Tarjeta>
        <Cifra x={540} y={1260} texto="25 km" sub="sin oxígeno" op={aparece(t, T.oxigeno)} color={C.red} />
      </Lienzo>
      <Onda t={t} d={T.gas} x={540} y={975} r={260} color={C.cyan} />
    </>
  );
};

// E. ¿Y cómo lo desactivaron? Tubos que sacan el gas del fondo poco a poco, como una fuente
export const Tubos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const chorro = aparece(t, T.fuente - 0.6);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#6A9AC8" />
        <rect x={-60} y={980} width={1200} height={540} fill={LAGO} />
        <rect x={-60} y={1250} width={1200} height={270} fill="#1A3A5A" />
        <rect x={525} y={900} width={30} height={560} fill="#C8C8D0" opacity={aparece(t, T.tubos)} />
        <path d={`M 540 900 Q 500 ${900 - 260 * chorro} 400 ${980 - 40 * chorro} M 540 900 Q 580 ${900 - 260 * chorro} 680 ${980 - 40 * chorro}`} stroke="#E8F4FF" strokeWidth={16} fill="none" opacity={chorro} />
        {Array.from({ length: 10 }, (_, i) => {
          const f = (t * 0.8 + i * 0.1) % 1;
          return <circle key={i} cx={540} cy={1440 - f * 520} r={8} fill="#E8F4FF" opacity={aparece(t, T.tubos)} />;
        })}
        <Texto x={540} y={650} size={44} color="#0E1430" op={aparece(t, T.yp)}>
          ¿cómo lo desactivaron?
        </Texto>
        <Tarjeta x={190} y={1340} w={700} h={100} op={aparece(t, T.fuente)}>
          <Texto x={540} y={1406} size={40} color={C.yellow}>
            sacan el gas poco a poco
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Particulas t={t} d={T.fuente} x={540} y={700} n={20} color="#E8F4FF" />
    </>
  );
};

// F. Cierre: por eso este lago pudo matar (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
