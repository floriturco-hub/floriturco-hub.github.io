import { interpolate } from "remotion";
import { Destello, Onda, Particulas, sacudida } from "../components/Efectos";
import { BucleAbierto, Cruz, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/tunguska/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Tunguska (Siberia), 30 jun 1908: ~80 millones de árboles en ~2150 km², caídos en patrón radial.
// Expedición de Leonid Kulik (1927): sin cráter. Explosión aérea de un cuerpo de ~50-60 m a 5-10 km. «Noches blancas» en Europa.
export const T = {
  novecientos: 3.06, // novecientos
  siberia: 4.87, // Siberia
  final: 8.80, // final
  tunguska: 11.93, // Tunguska
  ochenta: 14.62, // Ochenta
  apuntando: 17.24, // apuntando
  crater: 21.75, // cráter
  asteroide: 24.00, // asteroide
  estallo: 28.25, // estalló
  yp: 31.13, // ¿Y
  europa: 33.85, // Europa
  londres: 35.42, // Londres
  eso: 38.26, // eso
  fin: 40.80, // FIN
};


// Bosque visto desde arriba: árboles como palitos; `caidos` 0..1 los tumba en dirección radial desde el centro
const Bosque: React.FC<{ readonly cx: number; readonly cy: number; readonly caidos: number; readonly n?: number }> = ({ cx, cy, caidos, n = 70 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const a = i * 2.39996;
      const r = 70 + ((i * 37) % 360);
      const x = cx + r * Math.cos(a);
      const y = cy + r * Math.sin(a) * 0.9;
      const len = 40;
      const dx = Math.cos(a) * len * caidos;
      const dy = Math.sin(a) * len * caidos;
      return caidos > 0.05 ? (
        <line key={i} x1={x} y1={y} x2={x + dx} y2={y + dy} stroke="#7A5A3A" strokeWidth={7} strokeLinecap="round" />
      ) : (
        <circle key={i} cx={x} cy={y} r={18} fill="#2A6A3A" />
      );
    })}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill="#3A4A30" />
    <Bosque cx={540} cy={1080} caidos={1} />
    <circle cx={540} cy={1080} r={30} fill="#5A4A3A" />
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿qué derribó 80 millones de árboles?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.novecientos], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. 1908: una explosión en Siberia arrasó un bosque más grande que una ciudad + bucle abierto (el cielo de Europa)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.novecientos, T.tunguska], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#3A4A30" />
        <Bosque cx={540} cy={1080} caidos={interpolate(t, [T.siberia + 0.4, T.siberia + 1.2], [0, 1], clamp)} />
        <Texto x={540} y={650} size={56} color={C.white} op={aparece(t, T.novecientos)}>
          {t < T.siberia ? "1908" : "Siberia, 1908"}
        </Texto>
        <Emoji x={880} y={1380} s={90} op={aparece(t, T.siberia + 2)}>
          🏙️
        </Emoji>
        <BucleAbierto t={t} d={T.final} hasta={T.tunguska} texto="qué le pasó al cielo de Europa: al final" />
      </Lienzo>
      <Destello t={t} d={T.siberia + 0.4} x={540} y={1080} tam={240} color={C.orange} />
    </>
  );
};

// C. Tunguska: 80 millones de árboles caídos, todos apuntando hacia afuera; pero no había cráter
export const Arboles: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.tunguska, T.asteroide], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#3A4A30" />
        <Bosque cx={540} cy={1080} caidos={1} />
        {t >= T.apuntando &&
          [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const a = (i * Math.PI) / 4;
            return <line key={i} x1={540 + 60 * Math.cos(a)} y1={1080 + 60 * Math.sin(a)} x2={540 + 200 * Math.cos(a)} y2={1080 + 200 * Math.sin(a)} stroke={C.yellow} strokeWidth={6} opacity={aparece(t, T.apuntando)} />;
          })}
        <Cruz x={540} y={1080} s={60} op={aparece(t, T.crater)} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.tunguska)}>
          {t < T.ochenta ? "Tunguska, en Rusia" : t < T.apuntando ? "80 millones de árboles caídos" : t < T.crater ? "todos apuntando hacia afuera" : "pero no había cráter"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.apuntando} x={540} y={1080} r={380} color={C.yellow} />
    </>
  );
};

// D. Un asteroide o trozo de cometa de ~50 m entró en la atmósfera y estalló en el aire, a varios km de altura
export const Aereo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.asteroide, T.estallo], [0, 1], clamp);
  const dx = sacudida(t, T.estallo, 20, 0.8).dx;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.asteroide, T.yp], [1, 1.05])}>
        <g transform={`translate(${dx} 0)`}>
          <rect x={-60} y={560} width={1200} height={960} fill="#2A3A5A" />
          <rect x={-60} y={1320} width={1200} height={200} fill="#3A4A30" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <path key={i} d={`M ${120 + i * 140} 1320 l -18 -60 l 36 0 Z`} fill="#2A6A3A" transform={t >= T.estallo + 0.2 ? `rotate(${i < 3.5 ? -70 : 70} ${120 + i * 140} 1320)` : undefined} />
          ))}
          {t < T.estallo && (
            <g>
              <line x1={1000} y1={600} x2={interpolate(k, [0, 1], [1000, 560])} y2={interpolate(k, [0, 1], [600, 940])} stroke={C.orange} strokeWidth={14} opacity={0.6} />
              <circle cx={interpolate(k, [0, 1], [1000, 560])} cy={interpolate(k, [0, 1], [600, 940])} r={26} fill="#8A7A6A" stroke={C.orange} strokeWidth={6} />
            </g>
          )}
          <line x1={160} y1={940} x2={160} y2={1320} stroke={C.white} strokeWidth={4} strokeDasharray="10 10" opacity={aparece(t, T.estallo + 0.6)} />
          <Texto x={240} y={1120} size={36} color={C.white} op={aparece(t, T.estallo + 0.6)}>
            km
          </Texto>
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.asteroide)}>
          {t < T.estallo - 1.2 ? "un asteroide o trozo de cometa de 50 m" : t < T.estallo ? "entró en la atmósfera..." : "...y estalló en el aire"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.estallo} x={560} y={940} tam={280} color={C.white} />
      <Particulas t={t} d={T.estallo} x={560} y={940} colores={[C.orange, C.yellow]} />
    </>
  );
};

// E. ¿Y el cielo? Durante varias noches brilló tanto que en Londres se podía leer el periódico a medianoche
export const Cielo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#141A30" />
        <rect x={-60} y={560} width={1200} height={600} fill="#E8C8A0" opacity={0.55 * aparece(t, T.europa)} />
        {[[80, 200], [260, 280], [420, 180], [600, 320], [780, 220], [940, 260]].map(([x, h], i) => (
          <rect key={i} x={x - 70} y={1320 - h} width={130} height={h + 200} fill="#2A2A3A" />
        ))}
        <Emoji x={540} y={1240} s={140} op={aparece(t, T.londres)}>
          📰
        </Emoji>
        <Emoji x={860} y={760} s={90} op={aparece(t, T.londres + 0.8)}>
          🕛
        </Emoji>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.europa ? "¿y el cielo?" : t < T.londres ? "el cielo de Europa brilló" : "en Londres se leía a medianoche"}
        </Texto>
        <Tarjeta x={240} y={1400} w={600} h={90} op={aparece(t, T.londres)}>
          <Texto x={540} y={1458} size={40} color={C.yellow}>
            🌃 noches blancas
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.europa} x={540} y={800} r={360} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso cayeron 80 millones de árboles (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
