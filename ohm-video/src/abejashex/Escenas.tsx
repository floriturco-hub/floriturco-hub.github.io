import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Medidor } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/abejashex/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Conjetura del panal (Varrón, s. I a. C.) demostrada por Thomas Hales en 1999.
export const T = {
  hexagonos: 0.51, // hexágonos
  panal: 3.13, // panal
  perfectos: 4.58, // perfectos
  final: 6.91, // final
  cera: 11.13, // cera
  kilos: 13.74, // kilos
  mayor: 17.64, // mayor
  menor: 19.45, // menor
  circulos2: 21.09, // círculos
  huecos: 22.04, // huecos
  tres: 24.69, // tres
  triangulos: 27.78, // triángulos
  cuadrados: 28.47, // cuadrados
  hexagonos2: 29.27, // hexágonos
  espacio: 32.51, // espacio
  pared: 33.53, // pared
  demostracion: 34.40, // demostración
  dos: 36.44, // dos
  y1999: 38.62, // 1999
  eso: 40.58, // eso
  fin: 42.76, // FIN
};

const MIEL = "#F0B030";
const CERA = "#F8E0A0";

const hexPts = (cx: number, cy: number, r: number) =>
  new Array(6).fill(0).map((_, i) => `${cx + r * Math.cos((i * Math.PI) / 3)},${cy + r * Math.sin((i * Math.PI) / 3)}`).join(" ");

const Panal: React.FC<{ readonly cx: number; readonly cy: number; readonly r: number; readonly filas: number; readonly cols: number; readonly op?: number; readonly t?: number }> = ({ cx, cy, r, filas, cols, op = 1, t = 0 }) => (
  <g opacity={op}>
    {new Array(filas).fill(0).map((_, f) =>
      new Array(cols).fill(0).map((__, c) => {
        const x = cx + c * r * 1.5 - ((cols - 1) * r * 1.5) / 2;
        const y = cy + f * r * Math.sqrt(3) + (c % 2 ? (r * Math.sqrt(3)) / 2 : 0) - ((filas - 1) * r * Math.sqrt(3)) / 2;
        return <polygon key={`${f}-${c}`} points={hexPts(x, y, r * 0.95)} fill={MIEL} opacity={0.6 + 0.4 * Math.sin(t + f + c)} stroke={CERA} strokeWidth={6} />;
      }),
    )}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Panal cx={540} cy={1030} r={80} filas={5} cols={7} t={t} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué hexágonos y no círculos?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.panal], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={MIEL} />
    </>
  );
};

// B. Las celdas del panal son hexágonos casi perfectos + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.panal, T.cera], [1, 1.05])}>
      <Panal cx={540} cy={1050} r={110} filas={4} cols={6} t={t} />
      <polygon points={hexPts(540, 1050, 105)} fill="none" stroke={C.white} strokeWidth={8} opacity={aparece(t, T.perfectos)} />
      <BucleAbierto t={t} d={T.final} hasta={T.cera} texto="cuánto tardaron en demostrarlo: al final" />
    </Lienzo>
  );
};

// C. La cera es carísima: varios kilos de miel por uno de cera; máxima miel con mínima cera
export const Cera: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.cera, T.circulos2], [1, 1.05])}>
      <Texto x={540} y={680} size={38} color={CERA} op={aparece(t, T.cera)}>
        la cera es carísima
      </Texto>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i} opacity={aparece(t, T.kilos + i * 0.08)} transform={`translate(${180 + i * 90} 880)`}>
          <rect x={-35} y={-50} width={70} height={100} rx={14} fill={MIEL} />
          <rect x={-30} y={-62} width={60} height={16} rx={4} fill="#8A5A20" />
        </g>
      ))}
      <Texto x={760} y={895} size={50} color={C.white} op={aparece(t, T.kilos + 0.6)}>
        →
      </Texto>
      <rect x={830} y={840} width={100} height={100} rx={10} fill={CERA} opacity={aparece(t, T.kilos + 0.6)} />
      <Medidor x={230} y={1120} w={620} valor={0.9 * aparece(t, T.mayor)} color={MIEL} etiqueta="miel: la mayor cantidad" />
      <Medidor x={230} y={1280} w={620} valor={0.25 * aparece(t, T.menor)} color={CERA} etiqueta="cera: la menor cantidad" />
    </Lienzo>
  );
};

// D. Con círculos quedarían huecos desperdiciados
export const Circulos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.circulos2, T.tres], [1, 1.05])}>
        <rect x={190} y={720} width={700} height={600} fill={C.red} opacity={0.4 * aparece(t, T.huecos)} />
        {new Array(5).fill(0).map((_, f) =>
          new Array(5).fill(0).map((__, c) => (
            <circle key={`${f}-${c}`} cx={260 + c * 140} cy={790 + f * 115} r={68} fill={MIEL} stroke={CERA} strokeWidth={6} opacity={aparece(t, T.circulos2)} />
          )),
        )}
        <Texto x={540} y={1420} size={34} color={C.red} op={aparece(t, T.huecos)}>
          huecos desperdiciados
        </Texto>
      </Lienzo>
    </>
  );
};

// E. Solo tres figuras iguales llenan sin huecos: triángulos, cuadrados y hexágonos
export const Teselas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.tres, T.espacio], [1, 1.05])}>
      <Texto x={540} y={680} size={36} color={C.white} op={aparece(t, T.tres)}>
        solo 3 llenan sin huecos
      </Texto>
      <g opacity={aparece(t, T.triangulos)}>
        {[0, 1, 2, 3].map((i) => (
          <polygon key={i} points={i % 2 ? `${180 + i * 50},880 ${230 + i * 50},960 ${130 + i * 50},960` : `${130 + i * 50},880 ${230 + i * 50},880 ${180 + i * 50},960`} fill="#6AC8FF" stroke={C.white} strokeWidth={3} transform="translate(0 0)" />
        ))}
        <Texto x={260} y={1020} size={28} color="#6AC8FF">
          triángulos
        </Texto>
      </g>
      <g opacity={aparece(t, T.cuadrados)}>
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={470 + (i % 2) * 70} y={860 + Math.floor(i / 2) * 70} width={70} height={70} fill="#3DD68C" stroke={C.white} strokeWidth={3} />
        ))}
        <Texto x={540} y={1040} size={28} color="#3DD68C">
          cuadrados
        </Texto>
      </g>
      <g opacity={aparece(t, T.hexagonos2)}>
        <Panal cx={820} cy={930} r={40} filas={2} cols={3} />
        <Texto x={820} y={1040} size={28} color={MIEL}>
          hexágonos
        </Texto>
      </g>
    </Lienzo>
  );
};

// F. El hexágono encierra más espacio con menos pared
export const Area: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.espacio, T.demostracion], [1, 1.05])}>
        <Medidor x={230} y={860} w={620} valor={0.6 * aparece(t, T.espacio)} color="#6AC8FF" etiqueta="triángulo" />
        <Medidor x={230} y={1000} w={620} valor={0.78 * aparece(t, T.espacio)} color="#3DD68C" etiqueta="cuadrado" />
        <Medidor x={230} y={1140} w={620} valor={0.9 * aparece(t, T.espacio)} color={MIEL} etiqueta="hexágono" />
        <Texto x={540} y={700} size={32} color={C.white} op={aparece(t, T.espacio)}>
          espacio con la misma pared
        </Texto>
        <Texto x={540} y={1330} size={38} color={MIEL} op={aparece(t, T.pared)}>
          ¡el hexágono gana!
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.pared} x={760} y={1150} tam={70} color={MIEL} />
    </>
  );
};

// G. La idea tenía unos dos mil años, pero no se demostró hasta 1999
export const Demostracion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.dos, T.y1999 + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.demostracion, T.eso], [1, 1.06])}>
        <line x1={140} y1={1050} x2={940} y2={1050} stroke={C.grey} strokeWidth={6} />
        <line x1={140} y1={1050} x2={140 + 800 * k} y2={1050} stroke={MIEL} strokeWidth={12} />
        <Texto x={160} y={1000} size={30} color={C.white} op={aparece(t, T.dos)} anchor="start">
          la idea: hace ~2.000 años
        </Texto>
        <Cifra x={760} y={1260} texto="1999" sub="¡demostrado!" op={aparece(t, T.y1999 - 0.2)} w={360} />
      </Lienzo>
      <Onda t={t} d={T.y1999} x={940} y={1050} r={140} color={MIEL} />
    </>
  );
};

// H. Cierre: por eso hexágonos y no círculos (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
