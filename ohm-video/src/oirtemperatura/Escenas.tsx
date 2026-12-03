import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/oirtemperatura/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Velasco, Jones, King y Spence (2013): la gente distingue agua fría y caliente al oírla verter.
// La viscosidad del agua cae ~3 veces de 5 °C a 70 °C. «Efecto chocolate caliente» (Crawford, 1982): las burbujas bajan
// la velocidad del sonido y el tono de la taza sube al escapar.
export const T = {
  sirve: 1.75, // Sirve
  final: 6.04, // final
  experimentos: 9.89, // experimentos
  adivina: 11.56, // adivina
  viscosidad: 16.36, // viscosidad
  espesa: 18.40, // espesa
  grave: 21.02, // grave
  fluida: 23.42, // fluida
  agudas: 26.84, // agudas
  cerebro: 27.67, // cerebro
  yp: 30.62, // ¿Y
  remover: 31.86, // remover
  frenan: 34.47, // frenan
  golpeas: 35.76, // golpeas
  sube: 37.16, // sube
  eso: 38.91, // eso
  fin: 40.66, // FIN
};

const FONDO = "#1E2238";
const FRIO = "#5AB8E8";
const CALIENTE = "#E8784A";

// Vaso con chorro; `col` color del agua; `vapor` para el caliente
const Vaso: React.FC<{ readonly x: number; readonly y: number; readonly col: string; readonly t: number; readonly vapor?: boolean; readonly op?: number }> = ({ x, y, col, t, vapor = false, op = 1 }) => (
  <g opacity={op} transform={`translate(${x} ${y})`}>
    <rect x={-8} y={-360} width={16} height={260} fill={col} opacity={0.8} />
    <path d="M -110 -120 L 110 -120 L 90 160 L -90 160 Z" fill="#E8F0F8" opacity={0.25} stroke="#C8D8E8" strokeWidth={6} />
    <path d={`M -100 ${-20 + 6 * Math.sin(t * 6)} L 100 ${-20 - 6 * Math.sin(t * 6)} L 90 160 L -90 160 Z`} fill={col} opacity={0.8} />
    {vapor &&
      [-40, 0, 40].map((dx, i) => (
        <path key={dx} d={`M ${dx} ${-140 - ((t * 60 + i * 40) % 120)} q 20 -30 0 -60`} stroke="#F0F0F0" strokeWidth={8} fill="none" opacity={0.5} />
      ))}
  </g>
);

// Onda sonora: `f` frecuencia relativa, `a` amplitud
const OndaSonora: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly f: number; readonly a: number; readonly col: string; readonly t: number; readonly op?: number }> = ({ x, y, w, f, a, col, t, op = 1 }) => (
  <path
    d={`M ${x} ${y} ${Array.from({ length: 80 }, (_, i) => `L ${x + (i * w) / 79} ${y + a * Math.sin(i * 0.25 * f + t * 8)}`).join(" ")}`}
    stroke={col}
    strokeWidth={6}
    fill="none"
    opacity={op}
  />
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Vaso x={320} y={1160} col={FRIO} t={t} />
    <Vaso x={760} y={1160} col={CALIENTE} t={t} vapor />
    <Texto x={540} y={760} size={110} color={C.yellow} op={q}>
      ¿?
    </Texto>
  </>
);

// A. Gancho: ¿puedes oír la temperatura?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.sirve], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Agua caliente y fría suenan distinto + bucle abierto (el tono de la taza de chocolate)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.sirve, T.experimentos], [1, 1.05])}>
      <Inicio t={t} q={0} />
      <OndaSonora x={180} y={1420} w={280} f={0.8} a={30} col={FRIO} t={t} />
      <OndaSonora x={620} y={1420} w={280} f={2} a={20} col={CALIENTE} t={t} />
      <BucleAbierto t={t} d={T.final} hasta={T.experimentos} texto="la taza de chocolate: al final" />
    </Lienzo>
  );
};

// C. En experimentos, la mayoría adivina la temperatura solo al oír el agua; la clave: la viscosidad
export const Experimento: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.experimentos, T.espesa], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <g opacity={aparece(t, T.experimentos)}>
          <circle cx={540} cy={1000} r={130} fill="#F0C8A0" />
          <path d="M 400 960 Q 360 900 400 860 L 420 1060 Q 380 1060 400 960 Z" fill="#2A2A3A" />
          <path d="M 680 960 Q 720 900 680 860 L 660 1060 Q 700 1060 680 960 Z" fill="#2A2A3A" />
          <path d="M 400 880 Q 540 760 680 880" stroke="#2A2A3A" strokeWidth={20} fill="none" />
        </g>
        <Tarjeta x={190} y={1220} w={700} h={110} op={aparece(t, T.adivina)}>
          <Texto x={540} y={1294} size={44} color={C.yellow}>
            ¿fría o caliente? ¡acierta!
          </Texto>
        </Tarjeta>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.experimentos)}>
          {t < T.viscosidad ? "solo con oírla caer" : "la clave: la viscosidad"}
        </Texto>
        <Texto x={540} y={1440} size={40} color={C.cyan} op={aparece(t, T.viscosidad)}>
          viscosidad = lo «espesa» que es
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.viscosidad} x={540} y={1440} tam={110} color={C.cyan} />
    </>
  );
};

// D. Fría: más espesa, menos burbujas, suena grave; caliente: más fluida, salpica, burbujas diminutas agudas; el cerebro aprendió
export const Burbujas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const caliente = t >= T.fluida - 0.4;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.espesa, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Vaso x={540} y={1080} col={caliente ? CALIENTE : FRIO} t={t} vapor={caliente} />
        {Array.from({ length: caliente ? 18 : 4 }, (_, i) => (
          <circle key={i} cx={460 + ((i * 37) % 160)} cy={1220 - ((t * 120 + i * 50) % 200)} r={caliente ? 6 : 16} fill="#FFFFFF" opacity={0.6} />
        ))}
        <OndaSonora x={190} y={1400} w={700} f={caliente ? 2.4 : 0.7} a={caliente ? 22 : 40} col={caliente ? CALIENTE : FRIO} t={t} op={aparece(t, caliente ? T.agudas - 0.6 : T.grave - 0.4)} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.espesa)}>
          {t < T.grave - 0.4 ? "fría: más espesa, menos burbujas" : !caliente ? "suena grave y apagada" : t < T.agudas - 0.6 ? "caliente: fluida, salpica" : t < T.cerebro ? "burbujas diminutas: agudo" : "tu cerebro lo aprendió solo"}
        </Texto>
      </Lienzo>
      {caliente && <Particulas t={t} d={T.fluida} x={540} y={1060} color={C.orange} />}
      <Destello t={t} d={T.cerebro} x={540} y={900} tam={110} color={C.yellow} />
    </>
  );
};

// E. ¿Y el chocolate? Las burbujas del polvo frenan el sonido; al golpear la taza, el tono sube según se escapan
export const Chocolate: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const tono = interpolate(t, [T.golpeas, T.eso], [0.6, 2.4], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#2A1E1A" />
        <g transform="translate(540 1060)">
          <path d="M -200 -120 L 200 -120 L 170 160 Q 0 200 -170 160 Z" fill="#E8E0D0" />
          <path d="M 200 -60 Q 300 -40 280 40 Q 260 100 180 80" stroke="#E8E0D0" strokeWidth={30} fill="none" />
          <ellipse cx={0} cy={-120} rx={200} ry={30} fill="#5A2E1A" />
          {Array.from({ length: 14 }, (_, i) => (
            <circle key={i} cx={-160 + ((i * 53) % 320)} cy={-120 + ((i * 7) % 20) - 8} r={6} fill="#C8A888" opacity={aparece(t, T.remover) * (1 - aparece(t, T.sube))} />
          ))}
          <g opacity={aparece(t, T.golpeas - 0.3)} transform={`rotate(${-20 + 20 * Math.abs(Math.sin(t * 5))} 260 -260)`}>
            <rect x={240} y={-300} width={16} height={200} fill="#C8C8D0" />
            <ellipse cx={248} cy={-90} rx={30} ry={20} fill="#C8C8D0" />
          </g>
        </g>
        <OndaSonora x={190} y={1380} w={700} f={tono} a={26} col={C.yellow} t={t} op={aparece(t, T.golpeas)} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.remover ? "¿y el chocolate?" : t < T.golpeas ? "las burbujas frenan el sonido" : "el tono sube al escaparse"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.sube} x={540} y={1000} r={300} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso puedes oír la temperatura (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
