import { interpolate } from "remotion";
import { Destello, Onda, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/machupicchu/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Machu Picchu: sillería sin mortero («piedras que bailan»), vanos trapezoidales, muros inclinados;
// ~60 % de la obra bajo tierra (cimientos y drenaje).
export const T = {
  terremotos: 3.64, // terremotos
  quinientos: 5.75, // quinientos
  final: 7.56, // final
  incas: 10.04, // incas
  cemento: 13.67, // cemento
  saltan: 15.96, // saltan
  sitio: 18.11, // sitio
  bailan: 20.22, // bailan
  trapecio: 23.42, // trapecio
  muros: 24.36, // muros
  yp: 27.56, // ¿Y
  sesenta: 29.24, // sesenta
  cimientos: 31.75, // cimientos
  drenan: 33.34, // drenan
  eso: 34.66, // eso
  fin: 36.29, // FIN
};

const CIELO = "#A8C8E0";
const MONTE = "#4A7A4A";
const PIEDRA = "#A8A090";

// Muro de piedras poligonales; `salto` levanta las piedras (terremoto)
const Muro: React.FC<{ readonly x: number; readonly y: number; readonly salto?: number; readonly t?: number }> = ({ x, y, salto = 0, t = 0 }) => {
  const P = [
    "M 0 0 L 150 0 L 160 90 L 0 100 Z",
    "M 150 0 L 320 0 L 330 80 L 160 90 Z",
    "M 0 100 L 160 90 L 180 200 L 0 200 Z",
    "M 160 90 L 330 80 L 340 200 L 180 200 Z",
    "M 320 0 L 460 0 L 460 120 L 330 80 Z",
    "M 330 80 L 460 120 L 460 200 L 340 200 Z",
  ];
  return (
    <g transform={`translate(${x} ${y})`}>
      {P.map((d, i) => (
        <path key={i} d={d} fill={PIEDRA} stroke="#6A6458" strokeWidth={4} transform={`translate(0 ${-salto * Math.abs(Math.sin(t * 14 + i)) * 18})`} />
      ))}
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
    <path d="M 640 1100 Q 760 600 900 640 Q 980 700 1140 1100 Z" fill={MONTE} />
    <path d="M -60 1520 L -60 1100 L 1140 1100 L 1140 1520 Z" fill="#5A8A4A" />
    {[0, 1, 2].map((i) => (
      <rect key={i} x={-60} y={1160 + i * 110} width={1200} height={16} fill="#4A6A3A" />
    ))}
    <Muro x={200} y={950 + Math.sin(t * 2) * 2} />
    <Texto x={430} y={850} size={110} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué Machu Picchu sigue en pie?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.terremotos], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Zona con muchos terremotos, más de 500 años en pie + bucle abierto (lo que esconde bajo tierra)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.terremotos, T.incas], [1, 1.05])}>
        <g transform={`translate(${sacudida(t, T.terremotos).dx} 0)`}>
          <Inicio t={t} q={0} />
        </g>
        <g opacity={aparece(t, T.quinientos)}>
          <Cifra x={540} y={690} texto="+500 años" color={C.white} />
        </g>
        <BucleAbierto t={t} d={T.final} hasta={T.incas} texto="lo que esconde bajo tierra: al final" />
      </Lienzo>
      <Onda t={t} d={T.terremotos} x={540} y={1100} r={300} color={C.white} />
    </>
  );
};

// C. Piedras talladas que encajan sin cemento; en un terremoto saltan y vuelven a su sitio: piedras que bailan
export const Bailan: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const salto = interpolate(t, [T.saltan, T.saltan + 0.3, T.sitio, T.sitio + 0.5], [0, 1, 1, 0], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.incas, T.trapecio], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <g transform={`translate(${sacudida(t, T.saltan).dx * 1.5} 0) scale(1.6) translate(-140 -310)`}>
          <Muro x={200} y={880} salto={salto} t={t} />
        </g>
        <rect x={-60} y={1290} width={1200} height={230} fill="#5A8A4A" />
        <Texto x={540} y={660} size={42} color={C.white} op={aparece(t, T.cemento)}>
          sin cemento
        </Texto>
        <Tarjeta x={190} y={1340} w={700} h={100} op={aparece(t, T.bailan)}>
          <Texto x={540} y={1406} size={42} color={C.yellow}>
            piedras que bailan
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.sitio} x={540} y={1000} tam={80} color={C.yellow} />
    </>
  );
};

// D. Puertas y ventanas en trapecio, muros inclinados hacia dentro: se sostienen mejor
export const Trapecio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.trapecio, T.yp], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
      <path d="M 200 1350 L 260 760 L 820 760 L 880 1350 Z" fill={PIEDRA} stroke="#6A6458" strokeWidth={6} opacity={0.5 + 0.5 * aparece(t, T.muros)} />
      <path d="M 440 1350 L 480 980 L 600 980 L 640 1350 Z" fill="#2A2420" opacity={aparece(t, T.trapecio)} />
      <path d="M 300 1000 L 320 880 L 390 880 L 410 1000 Z" fill="#2A2420" opacity={aparece(t, T.trapecio)} />
      <path d="M 670 1000 L 690 880 L 760 880 L 780 1000 Z" fill="#2A2420" opacity={aparece(t, T.trapecio)} />
      <g opacity={aparece(t, T.muros)}>
        <Flecha x1={150} y1={1300} x2={230} y2={820} color={C.yellow} grosor={6} />
        <Flecha x1={930} y1={1300} x2={850} y2={820} color={C.yellow} grosor={6} />
      </g>
      <Texto x={540} y={660} size={42} color={C.white} op={aparece(t, T.trapecio)}>
        forma de trapecio
      </Texto>
      <rect x={-60} y={1350} width={1200} height={170} fill="#5A8A4A" />
    </Lienzo>
  );
};

// E. ¿Y bajo tierra? ~60 % de la obra está enterrado: cimientos y capas de piedra que drenan la lluvia
export const BajoTierra: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <rect x={-60} y={900} width={1200} height={620} fill="#5A4A3A" />
        <Muro x={310} y={700} />
        <g opacity={aparece(t, T.cimientos)}>
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={160} y={920 + i * 120} width={760} height={100} fill={i % 2 ? "#8A8070" : "#A89878"} stroke="#5A5040" strokeWidth={3} />
          ))}
        </g>
        <g opacity={aparece(t, T.drenan)}>
          {Array.from({ length: 10 }, (_, i) => (
            <circle key={i} cx={200 + (i % 5) * 170} cy={920 + ((t * 300 + i * 90) % 480)} r={10} fill="#5AA0E0" />
          ))}
        </g>
        <Texto x={540} y={640} size={44} color={C.yellow} op={aparece(t, T.yp)}>
          ¿y bajo tierra?
        </Texto>
        <g opacity={aparece(t, T.sesenta)}>
          <Cifra x={880} y={760} texto="60 %" sub="enterrado" color={C.yellow} />
        </g>
      </Lienzo>
      <Destello t={t} d={T.sesenta} x={880} y={740} tam={80} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso Machu Picchu sigue en pie (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
