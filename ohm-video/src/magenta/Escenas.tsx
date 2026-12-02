import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cruz, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/magenta/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Magenta: color extraespectral (rojo + azul sin verde), cierra el círculo cromático.
export const T = {
  color: 0.29, // color
  magenta: 1.89, // magenta
  rojo: 3.71, // rojo
  violeta: 4.33, // violeta
  aparece: 6.04, // aparece
  final: 7.09, // final
  longitud: 11.13, // longitud
  existe: 13.16, // existe
  tres: 16.47, // tres
  rojo2: 19.13, // rojo
  verde: 20.14, // verde
  azul: 21.31, // azul
  roja: 22.91, // roja
  verde2: 24.87, // verde
  extremos: 27.42, // extremos
  medio: 29.45, // medio
  inventa: 30.62, // inventa
  magenta2: 31.71, // magenta
  circulo: 34.40, // círculo
  ninguna: 36.51, // ninguna
  este: 37.53, // Este
  fin: 39.85, // FIN
};

const MAG = "#FF2AD8";
const ESPECTRO = ["#FF3030", "#FF8A20", "#FFE030", "#40E060", "#30B0FF", "#3050FF", "#8A40FF"];

const Espectro: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h?: number; readonly op?: number }> = ({ x, y, w, h = 90, op = 1 }) => (
  <g opacity={op}>
    {ESPECTRO.map((c, i) => (
      <rect key={i} x={x + (i * w) / 7} y={y} width={w / 7 + 1} height={h} fill={c} />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <circle cx={540} cy={1030} r={230 + 10 * Math.sin(t * 2)} fill={MAG} filter="url(#brillo)" />
    <Texto x={860} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿este color existe?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.magenta], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={MAG} />
    </>
  );
};

// B. Busca el magenta en un arcoíris: va del rojo al violeta y no aparece + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const lupa = 160 + ((t - T.rojo) * 220) % 760;
  return (
    <Lienzo zoom={interpolate(t, [T.magenta, T.longitud], [1, 1.05])}>
      <Espectro x={160} y={950} w={760} op={aparece(t, T.magenta)} />
      <Texto x={200} y={1120} size={32} color="#FF6A6A" op={aparece(t, T.rojo)}>
        rojo
      </Texto>
      <Texto x={880} y={1120} size={32} color="#AA7AFF" op={aparece(t, T.violeta)}>
        violeta
      </Texto>
      <g opacity={aparece(t, T.rojo) * (1 - aparece(t, T.aparece))} transform={`translate(${lupa} 990)`}>
        <circle cx={0} cy={0} r={70} fill="none" stroke={C.white} strokeWidth={10} />
        <line x1={50} y1={50} x2={110} y2={110} stroke={C.white} strokeWidth={14} strokeLinecap="round" />
      </g>
      <circle cx={540} cy={1300} r={60} fill={MAG} opacity={aparece(t, T.aparece)} />
      <Cruz x={540} y={1300} s={60} op={aparece(t, T.aparece)} />
      <BucleAbierto t={t} d={T.final} hasta={T.longitud} texto="dónde está en el arcoíris: al final" />
    </Lienzo>
  );
};

// C. Cada color es luz de una longitud de onda distinta; no existe luz magenta
export const OndaLuz: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.longitud, T.tres], [1, 1.05])}>
      {[0, 3, 6].map((ci, k) => {
        const f = 0.8 + k * 0.6;
        const pts = new Array(70).fill(0).map((_, i) => `${180 + i * 10},${760 + k * 160 + 40 * Math.sin(i * f * 0.3 - t * 5)}`);
        return <polyline key={ci} points={pts.join(" ")} fill="none" stroke={ESPECTRO[ci]} strokeWidth={8} opacity={aparece(t, T.longitud + k * 0.3)} />;
      })}
      <Texto x={540} y={680} size={34} color={C.white} op={aparece(t, T.longitud)}>
        cada color: una onda distinta
      </Texto>
      <g opacity={aparece(t, T.existe)}>
        <circle cx={540} cy={1330} r={70} fill={MAG} />
        <Cruz x={540} y={1330} s={70} />
        <Texto x={540} y={1460} size={34} color={MAG}>
          no hay luz magenta
        </Texto>
      </g>
    </Lienzo>
  );
};

const Cono: React.FC<{ readonly x: number; readonly y: number; readonly c: string; readonly on: number; readonly txt: string; readonly op?: number }> = ({ x, y, c, on, txt, op = 1 }) => (
  <g opacity={op}>
    <path d={`M ${x - 50} ${y + 120} L ${x} ${y - 100} L ${x + 50} ${y + 120} Z`} fill={c} opacity={0.3 + 0.7 * on} filter={on > 0.5 ? "url(#brillo)" : undefined} />
    <circle cx={x} cy={y + 150} r={32} fill={c} opacity={0.3 + 0.7 * on} />
    <Texto x={x} y={y + 240} size={30} color={c}>
      {txt}
    </Texto>
  </g>
);

// D. Tres sensores en tus ojos: rojo, verde y azul
export const Conos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.tres, T.roja], [1, 1.05])}>
      <Texto x={540} y={700} size={38} color={C.white} op={aparece(t, T.tres)}>
        3 tipos de sensores
      </Texto>
      <Cono x={280} y={1000} c="#FF4040" on={aparece(t, T.rojo2)} txt="rojo" op={aparece(t, T.tres)} />
      <Cono x={540} y={1000} c="#40E060" on={aparece(t, T.verde)} txt="verde" op={aparece(t, T.tres)} />
      <Cono x={800} y={1000} c="#3060FF" on={aparece(t, T.azul)} txt="azul" op={aparece(t, T.tres)} />
    </Lienzo>
  );
};

// E. Luz roja y azul a la vez, sin verde: extremos sin color en medio; el cerebro inventa el magenta
export const Mezcla: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.roja, T.circulo], [1, 1.05])}>
        <Flecha x1={150} y1={700} x2={420} y2={930} color="#FF4040" op={aparece(t, T.roja)} />
        <Flecha x1={930} y1={700} x2={660} y2={930} color="#3060FF" op={aparece(t, T.roja + 0.2)} />
        <Cono x={360} y={980} c="#FF4040" on={1} txt="" op={aparece(t, T.roja)} />
        <Cono x={540} y={980} c="#40E060" on={0} txt="sin verde" op={aparece(t, T.verde2)} />
        <Cono x={720} y={980} c="#3060FF" on={1} txt="" op={aparece(t, T.roja)} />
        <Texto x={540} y={760} size={34} color={C.white} op={aparece(t, T.extremos)}>
          dos extremos, sin nada en medio
        </Texto>
        <circle cx={540} cy={1290} r={80} fill={MAG} opacity={aparece(t, T.inventa)} filter="url(#brillo)" />
        <Texto x={540} y={1440} size={40} color={MAG} op={aparece(t, T.magenta2)}>
          ¡magenta!
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.inventa} x={540} y={1290} tam={90} color={MAG} />
    </>
  );
};

// F. Gracias a eso los colores forman un círculo; en el arcoíris, en ninguna parte
export const Circulo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cols = [...ESPECTRO, MAG];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.circulo, T.este], [1, 1.06])}>
        {cols.map((c, i) => {
          const a0 = (i / 8) * Math.PI * 2 - Math.PI / 2;
          const a1 = ((i + 1) / 8) * Math.PI * 2 - Math.PI / 2;
          const R = 260;
          const r = 150;
          const d = `M ${540 + Math.cos(a0) * R} ${1000 + Math.sin(a0) * R} A ${R} ${R} 0 0 1 ${540 + Math.cos(a1) * R} ${1000 + Math.sin(a1) * R} L ${540 + Math.cos(a1) * r} ${1000 + Math.sin(a1) * r} A ${r} ${r} 0 0 0 ${540 + Math.cos(a0) * r} ${1000 + Math.sin(a0) * r} Z`;
          return <path key={i} d={d} fill={c} opacity={i === 7 ? aparece(t, T.circulo + 0.4) : aparece(t, T.circulo)} />;
        })}
        <Texto x={540} y={1015} size={34} color={C.white} op={aparece(t, T.circulo)}>
          círculo
        </Texto>
        <Texto x={540} y={1380} size={36} color={MAG} op={aparece(t, T.ninguna)}>
          en el arcoíris: en ninguna parte
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.circulo + 0.4} x={540} y={1000} r={300} color={MAG} />
    </>
  );
};

// G. Cierre: este color existe solo en tu cerebro (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.este, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
