import { interpolate } from "remotion";
import { Destello, Particulas, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pulga/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Salto de la pulga: almohadilla de resilina con pestillo (Sutton y Burrows, 2011); ~100 g.
export const T = {
  pulga: 1.16, // pulga
  milimetros: 2.54, // milímetros
  cien: 4.25, // cien
  instante: 5.60, // instante
  final: 6.69, // final
  musculo: 9.74, // músculo
  tiron: 12.73, // tirón
  catapulta: 16.80, // catapulta
  aprieta: 18.50, // aprieta
  almohadilla: 18.98, // almohadilla
  pestillo: 22.62, // pestillo
  suelta: 23.64, // suelta
  milisegundo: 26.69, // milisegundo
  aceleracion: 29.09, // aceleración
  gravedad: 31.20, // gravedad
  proteina2: 32.22, // proteína
  resilina: 33.67, // resilina
  elastica2: 35.93, // elástica
  asi: 36.84, // Así
  fin: 38.47, // FIN
};

const PULGA = "#8A4A2A";

const Pulga: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly r?: number; readonly op?: number }> = ({ x, y, s = 1, r = 0, op = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={op}>
    <ellipse cx={0} cy={0} rx={60} ry={40} fill={PULGA} />
    <circle cx={-55} cy={-10} r={20} fill={PULGA} />
    <path d="M 20 30 L 60 80 L 100 60 M -10 30 L 0 70 M -30 30 L -40 66" stroke={PULGA} strokeWidth={8} fill="none" strokeLinecap="round" />
    <circle cx={-62} cy={-14} r={4} fill="#1A1A1A" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => {
  const u = (t * 0.6) % 1;
  return (
    <>
      <rect x={-60} y={1300} width={1200} height={220} fill="#5A4A3A" />
      <path d="M 200 1300 Q 540 500 880 1300" stroke={C.yellow} strokeWidth={4} strokeDasharray="12 10" fill="none" opacity={0.5} />
      <Pulga x={200 + 680 * u} y={1300 - 3200 * u * (1 - u) + 30} s={1} r={360 * u} />
      <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
        ?
      </Texto>
    </>
  );
};

// A. Gancho: ¿cómo salta tanto una pulga?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.milimetros], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.yellow} />
    </>
  );
};

// B. Mide un par de milímetros pero salta más de cien veces su tamaño + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sube = interpolate(t, [T.cien - 0.2, T.instante + 0.3], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.milimetros, T.musculo], [1, 1.05])}>
      <rect x={-60} y={1300} width={1200} height={220} fill="#5A4A3A" />
      <Pulga x={400} y={1300 - 650 * sube} s={0.7} />
      <g opacity={aparece(t, T.milimetros)}>
        <line x1={320} y1={1380} x2={480} y2={1380} stroke={C.yellow} strokeWidth={6} />
        <Texto x={400} y={1440} size={30} color={C.yellow}>
          2 mm
        </Texto>
      </g>
      <g opacity={aparece(t, T.cien)}>
        <line x1={700} y1={1300} x2={700} y2={650} stroke={C.white} strokeWidth={4} strokeDasharray="12 8" />
        <Texto x={840} y={980} size={40} color={C.white}>
          ×100
        </Texto>
      </g>
      <BucleAbierto t={t} d={T.final} hasta={T.musculo} texto="la proteína que funciona como resorte: al final" />
    </Lienzo>
  );
};

// C. Ningún músculo es tan rápido: los usa para cargar una catapulta
export const Musculo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.musculo, T.aprieta], [1, 1.05])}>
      <g opacity={aparece(t, T.musculo)} transform="translate(300 900)">
        <path d="M -120 0 Q 0 -80 120 0 Q 0 80 -120 0 Z" fill={C.red} />
        <Cruz x={0} y={0} s={60} op={aparece(t, T.tiron)} />
        <Texto x={0} y={140} size={30} color={C.white}>
          músculo: muy lento
        </Texto>
      </g>
      <g opacity={aparece(t, T.catapulta)} transform="translate(760 960)">
        <rect x={-120} y={80} width={240} height={30} fill="#8A6A4A" />
        <line x1={-40} y1={80} x2={0} y2={0} stroke="#8A6A4A" strokeWidth={14} />
        <line x1={40} y1={80} x2={0} y2={0} stroke="#8A6A4A" strokeWidth={14} />
        <line x1={0} y1={0} x2={-120} y2={-120} stroke="#6A4A2A" strokeWidth={16} />
        <circle cx={-130} cy={-130} r={26} fill="#5A5A6A" />
        <Texto x={0} y={200} size={30} color={C.yellow}>
          ¡una catapulta!
        </Texto>
      </g>
    </Lienzo>
  );
};

// D. Aprieta poco a poco una almohadilla elástica y la deja trabada con un pestillo
export const Carga: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.aprieta, T.almohadilla + 1], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.aprieta, T.suelta], [1, 1.05])}>
        <Pulga x={540} y={1000} s={4} op={0.25} />
        <path d={`M 380 1000 ${new Array(8).fill(0).map((_, i) => `L ${400 + i * (40 - 20 * k)} ${1000 + (i % 2 ? -50 : 50)}`).join(" ")}`} stroke={C.yellow} strokeWidth={12} fill="none" opacity={aparece(t, T.almohadilla - 0.3)} />
        <rect x={420 + 320 * (1 - 0.5 * k)} y={930} width={30} height={140} rx={8} fill="#C8C8D8" opacity={aparece(t, T.pestillo)} />
        <Texto x={540} y={760} size={34} color={C.yellow} op={aparece(t, T.almohadilla)}>
          almohadilla elástica, apretada
        </Texto>
        <Texto x={540} y={1260} size={34} color="#C8C8D8" op={aparece(t, T.pestillo)}>
          trabada con un pestillo
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.pestillo} x={600} y={1000} tam={60} color="#C8C8D8" />
    </>
  );
};

// E. Al soltar el pestillo, la energía se libera en menos de un milisegundo: aceleración más de 100 veces la gravedad
export const Suelta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const s = sacudida(t, T.suelta, 18);
  const vuela = interpolate(t, [T.suelta, T.suelta + 0.8], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.suelta, T.proteina2], [1, 1.05])} dx={s.dx} dy={s.dy}>
        <rect x={-60} y={1300} width={1200} height={220} fill="#5A4A3A" />
        <Pulga x={300 + 500 * vuela} y={1300 - 600 * vuela} s={1} r={-30 * vuela} />
        <Cifra x={540} y={760} texto="< 1 ms" op={aparece(t, T.milisegundo - 0.2)} w={340} />
        <Cifra x={540} y={1060} texto="×100 g" sub="de aceleración" op={aparece(t, T.gravedad - 0.4)} color={C.orange} w={420} />
      </Lienzo>
      <Particulas t={t} d={T.suelta} x={300} y={1300} n={16} semilla="pg" velocidad={300} gravedad={400} vida={0.6} duracion={0.2} colores={[C.yellow, "#FFFFFF"]} />
    </>
  );
};

// F. La proteína es la resilina: casi perfectamente elástica
export const Resilina: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const rebote = Math.abs(Math.sin(t * 4));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.proteina2, T.asi], [1, 1.06])}>
        <Tarjeta x={290} y={640} w={500} h={120} op={aparece(t, T.resilina - 0.1)}>
          <Texto x={540} y={720} size={56} color={C.yellow}>
            resilina
          </Texto>
        </Tarjeta>
        <path d={`M 540 1300 ${new Array(8).fill(0).map((_, i) => `L ${540 + (i % 2 ? 60 : -60)} ${1300 - (i + 1) * (25 + 15 * rebote)}`).join(" ")}`} stroke={C.yellow} strokeWidth={12} fill="none" />
        <circle cx={540} cy={1300 - 8 * (25 + 15 * rebote) - 30} r={30} fill={C.orange} />
        <Texto x={540} y={1420} size={34} color={C.white} op={aparece(t, T.elastica2)}>
          casi perfectamente elástica
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.resilina} x={540} y={700} tam={80} color={C.yellow} />
    </>
  );
};

// G. Cierre: así salta tanto una pulga (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
