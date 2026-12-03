import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Persona, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/tierraplanacolon/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). La esfericidad era conocimiento común entre eruditos medievales (Beda, Sacrobosco).
// Eratóstenes (~240 a. C.) estimó la circunferencia con las sombras de Siena y Alejandría. Colón subestimó la distancia
// a Asia; los expertos de Salamanca tenían razón. El mito lo popularizó Washington Irving (1828).
export const T = {
  contaron: 2.22, // contaron
  final: 5.56, // final
  culta: 9.82, // culta
  esfera: 11.71, // esfera
  eratostenes: 14.40, // Eratóstenes
  sombras: 16.29, // sombras
  forma: 20.00, // forma
  tamano: 21.16, // tamaño
  asia: 22.98, // Asia
  expertos: 25.89, // expertos
  razon: 29.05, // razón
  yp: 29.75, // ¿Y
  irving: 32.66, // Irving
  novelada: 34.04, // novelada
  eso: 35.42, // eso
  fin: 37.82, // FIN
};

const MAR = "#1A3A5A";

// Tierra: `plana` 0 = esfera, 1 = disco
const Tierra: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly plana?: number; readonly t: number }> = ({ x, y, r, plana = 0, t }) => (
  <g transform={`translate(${x} ${y}) scale(1 ${1 - 0.8 * plana})`}>
    <circle cx={0} cy={0} r={r} fill="#2A6AA8" />
    <path d={`M ${-r * 0.5 + 20 * Math.sin(t)} ${-r * 0.4} q ${r * 0.3} ${-r * 0.2} ${r * 0.5} ${r * 0.1} q ${-r * 0.1} ${r * 0.4} ${-r * 0.4} ${r * 0.3} Z`} fill="#4A9A4A" />
    <path d={`M ${r * 0.2} ${r * 0.1} q ${r * 0.4} 0 ${r * 0.4} ${r * 0.3} q ${-r * 0.2} ${r * 0.3} ${-r * 0.4} ${r * 0.1} Z`} fill="#4A9A4A" />
  </g>
);

const Barco: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -80 0 L 80 0 L 60 40 L -60 40 Z" fill="#7A4A2A" />
    <rect x={-4} y={-120} width={8} height={120} fill="#5A3A1A" />
    <path d="M 4 -110 Q 60 -70 4 -20 Z" fill="#F0ECE0" />
    <path d="M -4 -100 Q -50 -60 -4 -24 Z" fill="#F0ECE0" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill="#0E1428" />
    <Tierra x={540} y={1040} r={280} plana={0.5 + 0.5 * Math.sin(t * 1.2)} t={t} />
    <Texto x={880} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿creían que la Tierra era plana?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.contaron], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Te contaron que Colón demostró que era redonda + bucle abierto (quién inventó la historia)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.contaron, T.culta], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#8AC8E8" />
      <rect x={-60} y={1180} width={1200} height={340} fill={MAR} />
      <Barco x={540 + 40 * Math.sin(t)} y={1180} s={1.6} />
      <BucleAbierto t={t} d={T.final} hasta={T.culta} texto="quién inventó esa historia: al final" />
    </Lienzo>
  );
};

// C. Cualquier persona culta sabía que era una esfera; hace 2.000 años Eratóstenes midió su tamaño con sombras
export const Esfera: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.culta, T.forma], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#0E1428" />
        {t < T.eratostenes ? (
          <g>
            <Tierra x={540} y={1060} r={260} t={t} />
            <Visto x={840} y={820} s={60} op={aparece(t, T.esfera)} />
          </g>
        ) : (
          <g>
            <path d="M 140 1300 A 400 400 0 0 1 940 1300" fill="#C8A86A" />
            {[[380, 0], [700, 7]].map(([x, ang]) => (
              <g key={x} transform={`rotate(${(x - 540) / 10} 540 1700)`}>
                <rect x={530} y={880} width={20} height={240} fill="#F0ECE0" />
                <path d={`M 550 1120 L ${550 + ang * 12} 1120`} stroke="#1A1A1A" strokeWidth={12} opacity={aparece(t, T.sombras)} />
              </g>
            ))}
            <circle cx={540} cy={680} r={50} fill={C.yellow} />
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.culta) * (t < T.eratostenes ? 1 : 0)}>
          todo culto sabía: es una esfera
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.eratostenes)}>
          <Texto x={540} y={1466} size={40} color={C.yellow}>
            Eratóstenes, ~240 a. C.
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.sombras} x={540} y={1120} tam={110} color={C.yellow} />
    </>
  );
};

// D. La discusión no era sobre la forma sino sobre el tamaño: Colón creía Asia cerca; los expertos tenían razón
export const Tamano: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const real = t >= T.expertos;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.forma, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#F0E8D0" />
        <rect x={80} y={900} width={160} height={300} rx={20} fill="#8AA86A" />
        <Texto x={160} y={1250} size={36} color="#3A2A1A">
          Europa
        </Texto>
        <rect x={real ? 840 : 420} y={900} width={160} height={300} rx={20} fill="#C8A86A" opacity={aparece(t, T.asia - 0.4)} />
        <Texto x={real ? 920 : 500} y={1250} size={36} color="#3A2A1A" op={aparece(t, T.asia - 0.4)}>
          Asia
        </Texto>
        <path d={`M 260 1050 L ${real ? 820 : 400} 1050`} stroke={real ? C.cyan : C.red} strokeWidth={8} strokeDasharray="24 16" opacity={aparece(t, T.asia)} />
        <Texto x={540} y={650} size={44} color="#2A2A3A" op={aparece(t, T.forma)}>
          {t < T.tamano ? "no era sobre la forma..." : t < T.asia ? "sino sobre el tamaño" : !real ? "Colón: Asia está cerca" : "expertos: mucho más lejos"}
        </Texto>
        <Tarjeta x={290} y={1360} w={500} h={100} op={aparece(t, T.razon)}>
          <Texto x={540} y={1426} size={44} color={C.yellow}>
            ¡tenían razón!
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.expertos} x={920} y={1050} tam={110} color={C.cyan} />
    </>
  );
};

// E. ¿Y quién inventó el mito? Washington Irving, en una biografía novelada de Colón
export const Irving: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#2A1E1A" />
        <Persona x={320} y={1240} s={1.5} color="#3A3A4A" op={aparece(t, T.irving - 0.6)} />
        <g opacity={aparece(t, T.novelada - 0.4)} transform="translate(560 860)">
          <rect x={0} y={0} width={360} height={460} rx={8} fill="#7A2A2A" />
          <rect x={30} y={60} width={300} height={8} fill={C.yellow} />
          <Texto x={180} y={200} size={40} color={C.yellow}>
            Colón
          </Texto>
          <Texto x={180} y={280} size={30} color="#F0E8D0">
            1828
          </Texto>
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.irving - 0.6 ? "¿y quién inventó el mito?" : "Washington Irving, escritor"}
        </Texto>
        <Texto x={540} y={1440} size={40} color={C.orange} op={aparece(t, T.novelada)}>
          una biografía novelada
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.novelada} x={740} y={1090} r={280} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso crees que creían que la Tierra era plana (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
