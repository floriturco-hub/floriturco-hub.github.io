import { interpolate } from "remotion";
import { Destello, Onda, Particulas, Rayo, sacudida } from "../components/Efectos";
import { BucleAbierto, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/anosinverano/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Tambora (Sumbawa, abril de 1815), VEI 7, la mayor erupción registrada; aerosoles de sulfato en la
// estratosfera. 1816, «año sin verano»: nevadas en junio en Nueva Inglaterra. Villa Diodati (Ginebra): Mary Shelley escribió Frankenstein.
export const T = {
  ochocientos: 2.33, // ochocientos
  junio: 4.11, // junio
  final: 6.47, // final
  indonesia: 10.54, // Indonesia
  tambora: 12.51, // Tambora
  azufre: 17.38, // azufre
  reflejaron: 22.22, // reflejaron
  cosechas: 24.33, // cosechas
  hambre: 25.99, // hambre
  yp: 27.64, // ¿Y
  mary: 29.78, // Mary
  suiza: 32.95, // Suiza
  frankenstein: 36.87, // Frankenstein
  eso: 38.15, // eso
  fin: 39.85, // FIN
};

const FONDO = "#2A3040";

// Copos de nieve cayendo
const Nieve: React.FC<{ readonly t: number; readonly op?: number }> = ({ t, op = 1 }) => (
  <g opacity={op}>
    {Array.from({ length: 30 }, (_, i) => (
      <circle key={i} cx={(i * 97 + 30 * Math.sin(t + i)) % 1080} cy={560 + ((t * 90 + i * 53) % 960)} r={5 + (i % 3) * 2} fill="#FFFFFF" opacity={0.85} />
    ))}
  </g>
);

const Volcan: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -320 0 L -70 -300 L 70 -300 L 320 0 Z" fill="#5A4A3A" />
    <path d="M -70 -300 L 70 -300 L 40 -260 L -40 -260 Z" fill="#E05A2A" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <rect x={-60} y={1300} width={1200} height={220} fill="#E8EEF4" />
    <Emoji x={400} y={1160} s={220}>
      ☀️
    </Emoji>
    <Emoji x={720} y={1200} s={180}>
      ⛄
    </Emoji>
    <Nieve t={t} />
    <Texto x={860} y={780} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo pudo nevar en pleno verano?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.ochocientos], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. 1816: nevó en junio en EE. UU. y Europa + bucle abierto (qué monstruo nació ese verano)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.ochocientos, T.indonesia], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <rect x={-60} y={1300} width={1200} height={220} fill="#E8EEF4" />
      <rect x={290} y={880} width={500} height={360} rx={20} fill="#E8E0D0" opacity={aparece(t, T.junio)} />
      <rect x={290} y={880} width={500} height={90} rx={20} fill={C.red} opacity={aparece(t, T.junio)} />
      <Texto x={540} y={940} size={50} color={C.white} op={aparece(t, T.junio)}>
        JUNIO 1816
      </Texto>
      <Texto x={540} y={1140} size={120} color="#3A3A3A" op={aparece(t, T.junio)}>
        ❄️
      </Texto>
      <Nieve t={t} op={aparece(t, T.junio)} />
      <BucleAbierto t={t} d={T.final} hasta={T.indonesia} texto="qué monstruo nació ese verano: al final" />
    </Lienzo>
  );
};

// C. Un año antes estalló el Tambora (Indonesia), la mayor erupción registrada: ceniza y azufre a lo alto de la atmósfera
export const Tambora: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const dx = sacudida(t, T.tambora, 20, 0.8).dx;
  const nube = interpolate(t, [T.tambora, T.reflejaron], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.indonesia, T.reflejaron], [1, 1.05])}>
        <g transform={`translate(${dx} 0)`}>
          <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
          <rect x={-60} y={1300} width={1200} height={220} fill="#2A5A80" />
          <Volcan x={540} y={1300} />
          {t >= T.tambora &&
            Array.from({ length: 9 }, (_, i) => (
              <circle key={i} cx={540 + (i - 4) * 70 * nube} cy={1000 - 380 * nube + (i % 3) * 30} r={60 + 40 * nube} fill="#6A6A6A" opacity={0.75} />
            ))}
          {t >= T.azufre && <rect x={-60} y={560} width={1200} height={120} fill="#C8C060" opacity={0.4 * aparece(t, T.azufre)} />}
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.indonesia)}>
          {t < T.tambora ? "1815, Indonesia" : t < T.azufre - 2 ? "volcán Tambora: la mayor erupción" : "ceniza y azufre a la atmósfera"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.tambora} x={540} y={1000} tam={260} color={C.orange} />
      <Particulas t={t} d={T.tambora} x={540} y={1000} colores={[C.orange, C.red, C.yellow]} />
      {t >= T.tambora && <Rayo t={t} d={T.tambora + 0.6} x1={420} y1={760} x2={500} y2={960} semilla="tambora" color={C.purple} />}
    </>
  );
};

// D. Las partículas reflejaron parte de la luz del Sol; las cosechas se helaron y hubo hambre en medio mundo
export const Frio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.reflejaron, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.cosechas ? (
          <g>
            <Emoji x={200} y={800} s={130}>
              ☀️
            </Emoji>
            <rect x={-60} y={940} width={1200} height={50} fill="#C8C060" opacity={0.5} />
            <circle cx={540} cy={1500} r={420} fill="#3A7AC0" />
            {[0, 1, 2].map((i) => {
              const k = ((t - T.reflejaron) * 1.4 + i * 0.33) % 1;
              const x = 260 + k * 300;
              const y = k < 0.5 ? 840 + k * 220 : 950 - (k - 0.5) * 300;
              return <circle key={i} cx={x + i * 40} cy={y} r={12} fill={C.yellow} />;
            })}
          </g>
        ) : (
          <g>
            <rect x={-60} y={1240} width={1200} height={280} fill="#E8EEF4" />
            {[0, 1, 2, 3, 4].map((i) => (
              <Emoji key={i} x={140 + i * 200} y={1200} s={100} rot={t >= T.cosechas + 0.6 ? 40 : 0}>
                🌾
              </Emoji>
            ))}
            <Emoji x={540} y={900} s={130} op={aparece(t, T.hambre)}>
              🍽️
            </Emoji>
            <Nieve t={t} op={0.7} />
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.reflejaron)}>
          {t < T.cosechas ? "reflejaron parte de la luz del Sol" : t < T.hambre ? "las cosechas se helaron" : "hambre en medio mundo"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.cosechas} x={540} y={1200} r={300} color={C.cyan} />
    </>
  );
};

// E. ¿Y el monstruo? Por las tormentas, Mary Shelley y sus amigos, encerrados en Suiza, compitieron escribiendo terror: Frankenstein
export const Monstruo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#1A1E2A" />
        <rect x={260} y={980} width={560} height={340} fill="#4A3A3A" />
        <path d="M 230 980 L 540 820 L 850 980 Z" fill="#2A2020" />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={310 + i * 180} y={1060} width={100} height={110} fill="#F0C060" opacity={0.85} />
        ))}
        <Emoji x={360} y={1260} s={70} op={aparece(t, T.mary)}>
          ✍️
        </Emoji>
        {t >= T.frankenstein - 0.4 && (
          <Emoji x={540} y={1230} s={170}>
            🧟
          </Emoji>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.mary ? "¿y el monstruo?" : t < T.suiza ? "Mary Shelley y sus amigos" : t < T.frankenstein ? "encerrados en Suiza, escribiendo terror" : "ella escribió Frankenstein"}
        </Texto>
        <Tarjeta x={240} y={1390} w={600} h={100} op={aparece(t, T.frankenstein)}>
          <Texto x={540} y={1456} size={44} color={C.yellow}>
            📖 Frankenstein, 1818
          </Texto>
        </Tarjeta>
      </Lienzo>
      {t >= T.yp && <Rayo t={t} d={T.yp + 0.5} x1={120} y1={600} x2={220} y2={900} semilla="tormenta" color={C.white} />}
      <Destello t={t} d={T.frankenstein} x={540} y={1230} tam={150} color={C.purple} />
    </>
  );
};

// F. Cierre: por eso pudo nevar en pleno verano (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
