import { interpolate } from "remotion";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/puntociego/narracion.wav (voz x1,10), sacados con Whisper.
// La franja y 230-330 queda libre para los subtítulos.
export const T = {
  zona: 2.72, // zona
  notado: 4.86, // notado
  final: 5.74, // final
  prueba: 6.40, // prueba
  fondo: 8.16, // fondo
  retina: 9.28, // retina
  sensores: 10.44, // sensores
  cables: 12.62, // cables
  juntan: 13.96, // juntan
  cerebro: 15.24, // cerebro
  nervio: 16.10, // nervio
  cabe: 18.24, // cabe
  ciego: 20.44, // ciego
  notas: 21.50, // notas
  cubren: 23.00, // cubren
  rellena: 24.84, // rellena
  hueco: 25.44, // hueco
  haz: 27.16, // haz
  tapate: 27.68, // tapate
  izquierdo: 28.72, // izquierdo
  cruz: 30.16, // cruz
  derecho: 30.68, // derecho
  acercate: 31.42, // acercate
  circulo: 34.46, // circulo
  desaparece: 34.86, // desaparece
  porEso: 35.86, // por
  fin: 37.54, // FIN
};

const IRIS = "#3A8AD8";

const Ojo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -170 0 Q 0 -130 170 0 Q 0 130 -170 0 Z" fill="#F4F4F4" />
    <circle cx={0} cy={0} r={70} fill={IRIS} />
    <circle cx={0} cy={0} r={32} fill="#0A0A10" />
    <circle cx={-18} cy={-20} r={12} fill="#FFFFFF" />
  </g>
);

// Campo de visión: un paisaje con un hueco gris (el punto ciego)
const Vision: React.FC<{ readonly t: number; readonly hueco: number; readonly relleno?: number }> = ({ t, hueco, relleno = 0 }) => (
  <g>
    <rect x={100} y={700} width={880} height={620} rx={30} fill="#5AB8F0" />
    <path d="M 100 1150 Q 400 1050 700 1140 T 980 1120 L 980 1320 L 100 1320 Z" fill="#3AA048" />
    <circle cx={800} cy={830} r={60} fill={C.yellow} />
    {[250, 450].map((x, k) => (
      <g key={x}>
        <rect x={x - 12} y={1060 - k * 10} width={24} height={90} fill="#6A4A2A" />
        <circle cx={x} cy={1040 - k * 10} r={60} fill="#2A8038" />
      </g>
    ))}
    <ellipse cx={620} cy={1000} rx={80 * hueco} ry={100 * hueco} fill={relleno > 0.5 ? "#4AA8E0" : "#1A1636"} opacity={hueco * (1 - relleno * 0.7)} />
    {relleno > 0 ? <ellipse cx={620} cy={1000} rx={84} ry={104} fill="none" stroke={C.yellow} strokeWidth={5} strokeDasharray="12 10" opacity={relleno * (0.6 + 0.4 * Math.sin(t * 5))} /> : null}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Vision t={t} hueco={1} />
    <Ojo x={540} y={1460} s={0.6} />
    <Texto x={880} y={620} size={130} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿tienes un agujero en la vista?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.zona], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Cada ojo tiene una zona donde no ve nada, y nunca lo has notado + bucle
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.zona, T.fondo], [1, 1.04])}>
      <Vision t={t} hueco={aparece(t, T.zona)} />
      <Texto x={540} y={1450} size={38} color={C.yellow} op={aparece(t, T.zona)}>
        una zona donde no ves nada
      </Texto>
      <g opacity={aparece(t, T.final)}>
        <Texto x={540} y={470} color={C.white} size={34}>
          la prueba en pantalla: al final
        </Texto>
        <rect x={290} y={495} width={500} height={16} rx={8} fill="#2A2440" />
        <rect x={290} y={495} width={500 * interpolate(t, [T.final, T.fondo], [0, 1], clamp)} height={16} rx={8} fill={C.yellow} />
      </g>
    </Lienzo>
  );
};

// C. La retina tiene sensores de luz; sus cables se juntan y salen hacia el cerebro: el nervio óptico. Ahí no cabe ningún sensor
export const Retina: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const junta = interpolate(t, [T.juntan, T.juntan + 1], [0, 1], clamp);
  const sens = new Array(18).fill(0).map((_, k) => {
    const a = Math.PI * 0.35 + (k / 17) * Math.PI * 1.3;
    return [Math.cos(a) * 300, Math.sin(a) * 300];
  });
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.fondo, T.notas], [1, 1.04])}>
        <g transform="translate(470 1000)">
          <circle cx={0} cy={0} r={330} fill="#F4F4F4" />
          <path d="M -330 0 A 330 330 0 0 1 330 0" fill="none" />
          <circle cx={-330} cy={0} r={70} fill={IRIS} />
          <circle cx={0} cy={0} r={300} fill="none" stroke="#E87A8A" strokeWidth={18} opacity={aparece(t, T.retina)} />
          {sens.map(([x, y], k) => (
            <g key={k} opacity={aparece(t, T.sensores)}>
              <circle cx={x} cy={y} r={11} fill={C.yellow} />
              <line x1={x} y1={y} x2={x + (300 - x) * junta * 0.95} y2={y + (0 - y) * junta * 0.95} stroke={C.cyan} strokeWidth={3} opacity={aparece(t, T.cables)} />
            </g>
          ))}
          <path d="M 300 0 Q 420 0 520 -120" stroke={C.cyan} strokeWidth={30} fill="none" opacity={aparece(t, T.nervio)} />
          <circle cx={300} cy={0} r={34} fill="#1A1636" opacity={aparece(t, T.cabe)} stroke={C.red} strokeWidth={6} />
        </g>
        <Texto x={540} y={620} size={40} color="#E87A8A" op={aparece(t, T.retina) * (1 - aparece(t, T.nervio))}>
          la retina: sensores de luz
        </Texto>
        <Texto x={540} y={620} size={40} color={C.cyan} op={aparece(t, T.nervio) * (1 - aparece(t, T.ciego))}>
          el nervio óptico
        </Texto>
        <Texto x={540} y={620} size={44} color={C.yellow} op={aparece(t, T.ciego)}>
          ¡el punto ciego!
        </Texto>
        <Texto x={760} y={1420} size={32} color={C.red} op={aparece(t, T.cabe)}>
          aquí no cabe ningún sensor
        </Texto>
      </Lienzo>
      <Flash t={t} d={T.ciego} color={C.yellow} />
    </>
  );
};

// D. No lo notas: tus dos ojos se cubren entre sí y el cerebro rellena el hueco
export const Relleno: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const rell = aparece(t, T.rellena);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.notas, T.haz], [1, 1.04])}>
        <g opacity={1 - rell}>
          <circle cx={420} cy={1000} r={260} fill={C.cyan} opacity={0.25} />
          <circle cx={660} cy={1000} r={260} fill={C.yellow} opacity={0.25} />
          <Ojo x={420} y={1380} s={0.45} />
          <Ojo x={660} y={1380} s={0.45} />
          <Texto x={540} y={620} size={38} color={C.white} op={aparece(t, T.cubren)}>
            tus dos ojos se cubren entre sí
          </Texto>
        </g>
        <g opacity={rell}>
          <Vision t={t} hueco={1} relleno={aparece(t, T.hueco)} />
          <Texto x={540} y={620} size={38} color={C.yellow}>
            el cerebro rellena el hueco
          </Texto>
        </g>
      </Lienzo>
      <Flash t={t} d={T.rellena} color={C.yellow} />
    </>
  );
};

// E. La prueba: tápate el ojo izquierdo, mira la cruz con el derecho y acércate: el círculo desaparece
export const Prueba: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.haz, T.porEso], [1, 1])}>
      <rect x={60} y={680} width={960} height={680} rx={30} fill="#F4F4F4" />
      <g transform="translate(150 1020)">
        <rect x={-50} y={-10} width={100} height={20} fill="#0A0A10" />
        <rect x={-10} y={-50} width={20} height={100} fill="#0A0A10" />
      </g>
      <circle cx={930} cy={1020} r={40} fill="#0A0A10" />
      <Texto x={540} y={600} size={40} color={C.yellow} op={aparece(t, T.tapate)}>
        tapa tu ojo izquierdo
      </Texto>
      <Texto x={540} y={1450} size={36} color={C.white} op={aparece(t, T.cruz)}>
        mira fijo la cruz con el derecho
      </Texto>
      <Texto x={540} y={1510} size={34} color={C.cyan} op={aparece(t, T.acercate)}>
        y acércate despacio a la pantalla
      </Texto>
    </Lienzo>
  );
};

// F. Cierre: vuelve a la imagen del inicio (bucle)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [T.fin, T.fin + 0.4], [1, 0], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.porEso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={q} />
    </Lienzo>
  );
};
