import { interpolate } from "remotion";
import { Destello, Onda, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/zurdos/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). ~10 % de zurdos, estable desde el Paleolítico (manos en cuevas, herramientas); poligénico con
// gran componente aleatorio; hipótesis de la lucha (Raymond et al., 1996): ventaja dependiente de la frecuencia.
export const T = {
  diez: 3.13, // diez
  miles: 5.93, // miles
  final: 7.31, // final
  pinturas: 9.46, // pinturas
  genes: 13.16, // genes
  gemelos: 15.20, // gemelos
  diestro: 18.55, // diestro
  desaparecido: 21.09, // desaparecido
  pelea: 23.42, // pelea
  inesperados: 26.18, // inesperados
  mayoria: 27.42, // mayoría
  yp: 29.62, // ¿Y
  boxeo: 31.02, // boxeo
  mejores: 35.05, // mejores
  eso: 36.11, // eso
  fin: 37.60, // FIN
};

const FONDO = "#1E2A3A";

// Mano estampada (como en las cuevas); `espejo` -1 para mano izquierda
const ManoCueva: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly espejo?: number; readonly color?: string; readonly op?: number }> = ({
  x, y, s = 1, espejo = 1, color = "#C8502A", op = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s * espejo} ${s})`} opacity={op}>
    <ellipse cx={0} cy={0} rx={60} ry={70} fill={color} />
    {[-42, -14, 14, 42].map((dx, i) => (
      <rect key={dx} x={dx - 12} y={-150 + Math.abs(i - 1.5) * 14} width={24} height={100} rx={12} fill={color} />
    ))}
    <rect x={56} y={-40} width={24} height={80} rx={12} fill={color} transform="rotate(40 68 0)" />
  </g>
);

// Fila de 10 personas, la n-ésima resaltada como zurda
const Diez: React.FC<{ readonly t: number; readonly op?: number }> = ({ t, op = 1 }) => (
  <g opacity={op}>
    {Array.from({ length: 10 }, (_, i) => (
      <g key={i} opacity={aparece(t, T.diez - 0.8 + i * 0.08)}>
        <Persona x={130 + (i % 5) * 205} y={980 + Math.floor(i / 5) * 330} s={0.5} color={i === 6 ? C.yellow : "#7A8AA8"} />
      </g>
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <ManoCueva x={360} y={1200} s={1.6} espejo={-1} color={C.yellow} />
    <ManoCueva x={720} y={1200} s={1.6} color="#7A8AA8" />
    <Texto x={540} y={1460} size={36} color={C.white} op={0.6 + 0.4 * Math.sin(t * 3)}>
      izquierda · derecha
    </Texto>
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué existen los zurdos?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.diez], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Una de cada diez personas es zurda desde hace miles de años + bucle abierto (en qué deportes ganan más)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.diez, T.pinturas], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Diez t={t} />
      <Cifra x={540} y={740} texto="1 de cada 10" op={aparece(t, T.diez)} w={560} />
      <Tarjeta x={190} y={1400} w={700} h={90} op={aparece(t, T.miles)}>
        <Texto x={540} y={1460} size={40} color={C.yellow}>
          así desde hace miles de años
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.pinturas} texto="en qué deportes ganan: al final" />
    </Lienzo>
  );
};

// C. Las manos en las cuevas lo muestran; depende de muchos genes y del azar: hasta gemelos idénticos usan manos distintas
export const Cuevas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pinturas, T.diestro], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#8A6A4A" />
        <g opacity={1 - aparece(t, T.genes)}>
          {Array.from({ length: 10 }, (_, i) => (
            <ManoCueva key={i} x={160 + (i % 5) * 190} y={950 + Math.floor(i / 5) * 330} s={0.9} espejo={i === 3 ? -1 : 1} color={i === 3 ? C.yellow : "#C8502A"} op={aparece(t, T.pinturas + i * 0.12) * 0.85} />
          ))}
          <Texto x={540} y={650} size={44} color={C.white}>
            manos en las cuevas
          </Texto>
        </g>
        <g opacity={aparece(t, T.genes)}>
          <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
          <g opacity={1 - aparece(t, T.gemelos)}>
            {Array.from({ length: 5 }, (_, i) => (
              <path key={i} d={`M ${240 + i * 150} 860 ${Array.from({ length: 12 }, (_, k) => `Q ${240 + i * 150 + (k % 2 ? 40 : -40)} ${880 + k * 40} ${240 + i * 150} ${900 + k * 40}`).join(" ")}`} stroke={i % 2 ? C.cyan : C.orange} strokeWidth={8} fill="none" />
            ))}
            <Texto x={540} y={1460} size={60} color={C.yellow} op={aparece(t, T.genes + 1)}>
              genes + azar
            </Texto>
          </g>
          <g opacity={aparece(t, T.gemelos)}>
            <Persona x={360} y={1200} s={0.9} color={C.yellow} />
            <Persona x={720} y={1200} s={0.9} color="#7A8AA8" />
            <Texto x={360} y={1460} size={36} color={C.yellow}>
              zurdo
            </Texto>
            <Texto x={720} y={1460} size={36} color={C.white}>
              diestro
            </Texto>
          </g>
          <Texto x={540} y={650} size={44} color={C.white}>
            {t < T.gemelos ? "muchos genes" : "gemelos idénticos"}
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.gemelos} x={540} y={1000} tam={100} color={C.yellow} />
    </>
  );
};

// D. Si ser diestro fuera siempre mejor, los zurdos habrían desaparecido; en una pelea, el zurdo sorprende; si fueran mayoría, se perdería
export const Ventaja: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const s = sacudida(t, T.inesperados, 16);
  const golpe = Math.max(0, Math.sin((t - T.pelea) * 4));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.diestro, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <g opacity={1 - aparece(t, T.pelea)}>
          <Diez t={t + 10} />
          <Texto x={540} y={650} size={42} color={C.white} op={aparece(t, T.diestro)}>
            si ser diestro fuera mejor...
          </Texto>
          <Tarjeta x={190} y={760} w={700} h={100} op={aparece(t, T.desaparecido)}>
            <Texto x={540} y={826} size={40} color={C.red}>
              ya no habría zurdos
            </Texto>
          </Tarjeta>
        </g>
        <g opacity={aparece(t, T.pelea)} transform={`translate(${s.dx} ${s.dy})`}>
          <Persona x={330} y={1250} s={1} color={C.yellow} />
          <Persona x={760} y={1250} s={1} color="#7A8AA8" />
          <circle cx={430 + golpe * 170} cy={1010} r={36} fill={C.red} />
          <Texto x={540} y={650} size={44} color={C.white}>
            en una pelea
          </Texto>
          <Tarjeta x={140} y={760} w={800} h={100} op={aparece(t, T.inesperados) * (1 - aparece(t, T.mayoria))}>
            <Texto x={540} y={826} size={38} color={C.yellow}>
              golpes inesperados
            </Texto>
          </Tarjeta>
          <Tarjeta x={140} y={760} w={800} h={100} op={aparece(t, T.mayoria)}>
            <Texto x={540} y={826} size={38} color={C.cyan}>
              si fueran mayoría, se pierde
            </Texto>
          </Tarjeta>
        </g>
      </Lienzo>
      <Destello t={t} d={T.inesperados} x={640} y={1010} tam={110} color={C.yellow} />
    </>
  );
};

// E. ¿Y los deportes? Boxeo, esgrima, tenis o béisbol: muchos más zurdos entre los mejores
export const Deportes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const dep = ["boxeo", "esgrima", "tenis", "béisbol"];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {dep.map((d, i) => (
          <Tarjeta key={d} x={190} y={780 + i * 150} w={700} h={110} op={aparece(t, T.boxeo + i * 0.6)}>
            <Texto x={540} y={852 + i * 150} size={44} color={C.yellow}>
              {d}
            </Texto>
          </Tarjeta>
        ))}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          ¿y los deportes?
        </Texto>
        <Texto x={540} y={1440} size={40} color={C.cyan} op={aparece(t, T.mejores - 0.6)}>
          más zurdos entre los mejores
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.mejores - 0.6} x={540} y={1100} r={360} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso existen los zurdos (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
