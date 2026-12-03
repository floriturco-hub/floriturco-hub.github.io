import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/platanocurvo/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Gravitropismo negativo (y fototropismo) del fruto: crece primero hacia abajo y luego
// curva la punta hacia arriba. La Cavendish, triploide y estéril, se propaga por clones (hijuelos).
export const T = {
  fruta: 2.69, // fruta
  final: 5.09, // final
  racimos: 9.74, // racimos
  suelo: 13.89, // suelo
  gravedad: 16.58, // gravedad
  luz: 17.60, // luz
  gira: 20.29, // gira
  dobla: 22.18, // dobla
  selva: 23.93, // selva
  sol: 27.20, // sol
  yp: 28.58, // ¿Y
  cavendish: 33.45, // Cavendish
  clones: 34.62, // clones
  eso: 36.29, // eso
  fin: 37.74, // FIN
};

const FONDO = "#1E3A2A";
const AMARILLO = "#F0D040";

// Plátano: `c` curvatura 0 (recto hacia abajo) .. 1 (curvo con punta hacia arriba)
const Platano: React.FC<{ readonly x: number; readonly y: number; readonly c: number; readonly s?: number; readonly color?: string; readonly rot?: number }> = ({ x, y, c, s = 1, color = AMARILLO, rot = 0 }) => {
  const px = 40 + 120 * c;
  const py = 260 - 260 * c;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
      <path d={`M 0 0 Q ${20 + 60 * c} ${160 - 20 * c} ${px} ${py}`} stroke={color} strokeWidth={46} fill="none" strokeLinecap="round" />
      <path d={`M 0 0 Q ${20 + 60 * c} ${160 - 20 * c} ${px} ${py}`} stroke="#000" strokeOpacity={0.08} strokeWidth={14} fill="none" strokeLinecap="round" transform="translate(8 4)" />
      <circle cx={px} cy={py} r={10} fill="#5A4A2A" />
      <rect x={-8} y={-30} width={16} height={34} fill="#6A8A3A" />
    </g>
  );
};

const Racimo: React.FC<{ readonly c: number; readonly color?: string }> = ({ c, color }) => (
  <g>
    <path d="M 540 600 Q 520 760 540 900" stroke="#5A7A3A" strokeWidth={30} fill="none" />
    {Array.from({ length: 6 }, (_, i) => (
      <Platano key={i} x={440 + (i % 3) * 70} y={820 + Math.floor(i / 3) * 140} c={c} s={0.8} color={color} rot={-10 + (i % 3) * 10} />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <g transform={`rotate(${4 * Math.sin(t * 1.5)} 540 1080)`}>
      <Platano x={420} y={900} c={1} s={1.8} />
    </g>
    <Texto x={820} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué el plátano es curvo?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.fruta], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Casi ninguna otra fruta tiene esa forma de media luna + bucle abierto (por qué todos son casi iguales)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.fruta, T.racimos], [1, 1.05])}>
      <Inicio t={t} q={0} />
      <Tarjeta x={290} y={620} w={500} h={100} op={aparece(t, T.fruta + 0.8)}>
        <Texto x={540} y={686} size={44} color={C.yellow}>
          media luna
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.racimos} texto="por qué son todos iguales: al final" />
    </Lienzo>
  );
};

// C. Racimos colgando: cada fruto empieza apuntando al suelo; luego crece contra la gravedad y hacia la luz, la punta gira y se dobla
export const Curva: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const c = interpolate(t, [T.gira - 0.4, T.dobla + 0.8], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.racimos, T.selva], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <circle cx={940} cy={700} r={60} fill={C.yellow} opacity={aparece(t, T.luz)} />
        <g opacity={aparece(t, T.racimos)}>
          <Racimo c={c} color="#7AB84A" />
        </g>
        <Flecha x1={200} y1={1100} x2={200} y2={1360} color={C.red} op={aparece(t, T.suelo) * (1 - aparece(t, T.gravedad))} />
        <Flecha x1={200} y1={1360} x2={200} y2={1100} color={"#3AE87A"} op={aparece(t, T.gravedad)} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.racimos)}>
          {t < T.suelo ? "racimos colgando" : t < T.gravedad ? "primero apuntan al suelo" : t < T.gira ? "luego, contra la gravedad" : "la punta gira hacia arriba"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.dobla} x={540} y={960} tam={130} color={C.yellow} />
    </>
  );
};

// D. En la selva, esa curva le ayudaba a buscar el sol entre las hojas
export const Selva: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.selva, T.yp], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#0E2A1A" />
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d={`M ${-60 + i * 160} 560 q 80 ${200 + (i % 3) * 60} 200 ${100 + (i % 2) * 80}`} stroke="#2A6A3A" strokeWidth={60} fill="none" />
      ))}
      <path d="M 820 560 L 760 1100" stroke={C.yellow} strokeWidth={60} opacity={0.25 + 0.1 * Math.sin(t * 2)} />
      <Racimo c={1} color="#7AB84A" />
      <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.sol - 0.4)}>
        <Texto x={540} y={1466} size={42} color={C.yellow}>
          buscando el sol entre las hojas
        </Texto>
      </Tarjeta>
    </Lienzo>
  );
};

// E. ¿Y por qué son todos iguales? Casi todos son Cavendish: clones sin semillas
export const Clones: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {Array.from({ length: 9 }, (_, i) => (
          <g key={i} opacity={aparece(t, T.cavendish + i * 0.1)}>
            <Platano x={220 + (i % 3) * 260} y={820 + Math.floor(i / 3) * 200} c={1} s={0.7} />
          </g>
        ))}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.cavendish ? "¿y por qué son todos iguales?" : "variedad Cavendish"}
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.clones)}>
          <Texto x={540} y={1466} size={44} color={C.yellow}>
            clones sin semillas
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.clones} x={540} y={1050} r={340} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso el plátano es curvo (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
