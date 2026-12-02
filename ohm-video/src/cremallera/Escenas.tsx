import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cremallera/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). «Cierre» = cremallera.
export const T = {
  cierre: 0.74, // cierre
  corredera: 1.96, // corredera
  trabados: 3.48, // trabados
  final: 5.06, // final
  japonesa: 6.06, // japonesa
  diente: 9.20, // diente
  saliente: 9.92, // saliente
  hueco: 11.22, // hueco
  desplazados: 13.18, // desplazados
  corredera2: 15.94, // corredera
  forma: 16.60, // forma
  junta: 18.66, // junta
  angulo: 19.82, // ángulo
  rompecabezas: 24.10, // rompecabezas
  bajarla: 25.24, // bajarla
  cuna: 26.00, // cuña
  separa: 27.02, // separa
  empresa2: 28.42, // empresa
  ykk: 29.60, // YKK
  mitad2: 33.88, // mitad
  asi: 35.60, // Así
  fin: 36.90, // FIN
};

const DIENTE = "#C8CED8";
const TELA = "#3A6AA8";

// Cierre vertical: sy = posición de la corredera (arriba abierto, abajo cerrado)
const Cierre_: React.FC<{ readonly sy: number; readonly s?: number }> = ({ sy, s = 1 }) => {
  const dientes = new Array(26).fill(0).map((_, i) => 620 + i * 32);
  const abre = (y: number) => (y < sy ? Math.min(200, (sy - y) * 0.45) : 0);
  return (
    <g transform={`translate(540 0) scale(${s} 1) translate(-540 0)`}>
      {/* telas */}
      <path d={`M 540 ${sy} ${dientes.filter((y) => y < sy).reverse().map((y) => `L ${540 - 18 - abre(y)} ${y}`).join(" ")} L 200 620 L 200 1460 L 522 1460 Z`} fill={TELA} />
      <path d={`M 540 ${sy} ${dientes.filter((y) => y < sy).reverse().map((y) => `L ${540 + 18 + abre(y)} ${y}`).join(" ")} L 880 620 L 880 1460 L 558 1460 Z`} fill={TELA} />
      {dientes.map((y, i) => (
        <g key={i}>
          <rect x={540 - 30 - abre(y)} y={y - 10} width={34} height={18} rx={5} fill={DIENTE} />
          <rect x={540 - 4 + abre(y)} y={y + 6} width={34} height={18} rx={5} fill={DIENTE} />
        </g>
      ))}
    </g>
  );
};

// Corredera vista de frente
const Corredera: React.FC<{ readonly y: number; readonly letras?: number }> = ({ y, letras = 0 }) => (
  <g transform={`translate(540 ${y})`}>
    <path d="M -60 -50 L 60 -50 L 44 50 L -44 50 Z" fill="#8A90A4" />
    <rect x={-16} y={30} width={32} height={90} rx={12} fill="#5A6070" />
    <text x={0} y={8} textAnchor="middle" fontSize={34} fontWeight={800} fill={C.yellow} opacity={letras} fontFamily="sans-serif">
      YKK
    </text>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => {
  const sy = 1000 + 300 * Math.sin(t * 1.2);
  return (
    <>
      <Cierre_ sy={sy} />
      <Corredera y={sy} />
      <Texto x={900} y={760} size={150} color={C.yellow} op={q}>
        ?
      </Texto>
    </>
  );
};

// A. Gancho: ¿cómo cierra un cierre?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.corredera], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={DIENTE} />
    </>
  );
};

// B. Subes la corredera y los dientes quedan trabados + bucle abierto (la empresa japonesa)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sy = interpolate(t, [T.corredera, T.trabados + 0.6], [1400, 700], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.corredera, T.diente], [1, 1.05])}>
        <Cierre_ sy={sy} />
        <Corredera y={sy} />
        <BucleAbierto t={t} d={T.final} hasta={T.diente} texto="la empresa japonesa: al final" />
      </Lienzo>
    </>
  );
};

// C. Cada diente: saliente arriba, hueco abajo; las dos filas desplazadas medio diente
export const Diente: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.diente, T.corredera2], [1, 1.05])}>
        <g transform="translate(540 900)" opacity={aparece(t, T.diente)}>
          <rect x={-150} y={-90} width={300} height={180} rx={30} fill={DIENTE} />
          <ellipse cx={0} cy={-90} rx={60} ry={34} fill="#E9EEF5" opacity={aparece(t, T.saliente)} />
          <ellipse cx={0} cy={90} rx={60} ry={34} fill="#5A6070" opacity={aparece(t, T.hueco)} />
          <Texto x={200} y={-76} size={44} color={C.white} op={aparece(t, T.saliente)} anchor="start">
            saliente
          </Texto>
          <Texto x={200} y={114} size={44} color={C.white} op={aparece(t, T.hueco)} anchor="start">
            hueco
          </Texto>
        </g>
        <g opacity={aparece(t, T.desplazados)}>
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={300} y={1140 + i * 70} width={100} height={40} rx={8} fill={DIENTE} />
              <rect x={680} y={1175 + i * 70} width={100} height={40} rx={8} fill={DIENTE} />
            </g>
          ))}
          <Texto x={540} y={1460} size={34} color={C.cyan}>
            desplazados medio diente
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// D. La corredera en Y junta las filas en el ángulo justo: cada saliente entra en el hueco de enfrente
export const Junta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sy = interpolate(t, [T.junta, T.rompecabezas + 0.4], [1300, 900], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.corredera2, T.bajarla], [1, 1.05])}>
        <Cierre_ sy={sy} />
        <g transform={`translate(540 ${sy})`} opacity={aparece(t, T.forma)}>
          <path d="M -150 -160 L -40 0 L 40 0 L 150 -160 L 110 -160 L 0 -30 L -110 -160 Z" fill="#8A90A4" opacity={0.9} />
          <Texto x={0} y={-190} size={40} color={C.yellow}>
            Y
          </Texto>
        </g>
        <Flecha x1={300} y1={sy - 260} x2={470} y2={sy - 40} color={C.cyan} op={aparece(t, T.angulo)} />
        <Flecha x1={780} y1={sy - 260} x2={610} y2={sy - 40} color={C.cyan} op={aparece(t, T.angulo)} />
        <Tarjeta x={240} y={560} w={600} h={100} op={aparece(t, T.rompecabezas)}>
          <Texto x={540} y={625} size={42} color={C.yellow}>
            como un rompecabezas
          </Texto>
        </Tarjeta>
      </Lienzo>
    </>
  );
};

// E. Al bajarla, una cuña en el centro los separa
export const Cuna: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sy = interpolate(t, [T.bajarla, T.separa + 0.6], [800, 1250], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.bajarla, T.empresa2], [1, 1.05])}>
        <Cierre_ sy={sy} />
        <Corredera y={sy} />
        <g transform={`translate(540 ${sy - 70})`} opacity={aparece(t, T.cuna)}>
          <path d="M 0 -50 L 30 30 L -30 30 Z" fill={C.red} filter="url(#brillo)" />
        </g>
        <Texto x={540} y={600} size={40} color={C.red} op={aparece(t, T.cuna)}>
          una cuña los separa
        </Texto>
      </Lienzo>
    </>
  );
};

// F. YKK: una empresa japonesa hace casi la mitad de los cierres del mundo
export const Ykk: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.mitad2 - 0.4, T.mitad2 + 0.6], [0, 0.46], clamp);
  const a = k * Math.PI * 2;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.empresa2, T.asi], [1, 1.06])}>
        <g transform="translate(-200 790) scale(1 0.85) translate(0 -620)">
          <Cierre_ sy={900} s={0.6} />
          <Corredera y={900} letras={aparece(t, T.ykk)} />
        </g>
        <g opacity={aparece(t, T.ykk)}>
          <circle cx={760} cy={1000} r={170} fill="#3A3458" />
          <path d={`M 760 1000 L 760 830 A 170 170 0 ${a > Math.PI ? 1 : 0} 1 ${760 + 170 * Math.sin(a)} ${1000 - 170 * Math.cos(a)} Z`} fill={C.yellow} />
          <Texto x={760} y={1260} size={34} color={C.white}>
            casi la mitad del mundo
          </Texto>
        </g>
        <Cifra x={540} y={680} texto="YKK" sub="empresa japonesa" op={aparece(t, T.ykk - 0.2)} color={C.yellow} w={420} />
      </Lienzo>
      <Destello t={t} d={T.ykk} x={340} y={1030} tam={80} color={C.yellow} />
      <Particulas t={t} d={T.mitad2} x={760} y={1000} n={24} semilla="yk" velocidad={260} gravedad={300} vida={0.8} duracion={0.2} colores={[C.yellow]} />
    </>
  );
};

// G. Cierre: así cierra un cierre (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
        <Inicio t={t} q={0} />
      </Lienzo>
      <Onda t={t} d={T.asi} x={540} y={1000} r={240} color={DIENTE} />
    </>
  );
};
