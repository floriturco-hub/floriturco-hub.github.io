import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/llorarespacio/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Chris Hadfield (ISS, 2013) y su caminata espacial de 2001 (STS-100) con antiempañante en el ojo.
export const T = {
  espacio: 0.87, // espacio
  tierra: 2.04, // Tierra
  mejillas: 4.07, // mejillas
  arriba: 5.24, // arriba
  final: 6.62, // final
  producen: 10.84, // producen
  gravedad: 13.71, // gravedad
  caer: 15.42, // caer
  tension: 17.93, // tensión
  bola: 21.45, // bola
  crece: 22.44, // crece
  hadfield: 24.91, // Hadfield
  estacion: 26.11, // Estación
  caminata2: 27.56, // caminata
  y2001: 28.58, // 2001
  liquido: 30.98, // líquido
  caian: 34.18, // caían
  otro: 36.44, // otro
  ciego: 37.53, // ciego
  asi: 38.76, // Así
  fin: 40.44, // FIN
};

const AGUA = "#8AD8FF";

// Cara; bola = tamaño de la bola de agua en el ojo (0..1); ambos = cubre los dos ojos
const Cara: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly bola?: number; readonly ambos?: number; readonly lagrima?: number; readonly casco?: number; readonly op?: number }> = ({
  x, y, s = 1, bola = 0, ambos = 0, lagrima = 0, casco = 0, op = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <circle cx={0} cy={0} r={260} fill="#E8EEF4" opacity={casco * 0.25} stroke="#C8D8E8" strokeWidth={14 * casco} />
    <circle cx={0} cy={0} r={170} fill="#E8B48E" />
    <ellipse cx={-60} cy={-30} rx={30} ry={22} fill="#F4F4F8" />
    <ellipse cx={60} cy={-30} rx={30} ry={22} fill="#F4F4F8" />
    <circle cx={-60} cy={-30} r={12} fill="#3A2A1A" />
    <circle cx={60} cy={-30} r={12} fill="#3A2A1A" />
    <path d="M -40 70 Q 0 50 40 70" stroke="#8A3A3A" strokeWidth={8} fill="none" />
    <circle cx={-60} cy={-30} r={70 * bola} fill={AGUA} opacity={0.75} />
    <circle cx={60} cy={-30} r={70 * ambos} fill={AGUA} opacity={0.75} />
    <path d={`M -80 0 Q -90 ${40 + 60 * lagrima} -80 ${40 + 100 * lagrima}`} stroke={AGUA} strokeWidth={10} fill="none" opacity={lagrima > 0 ? 1 : 0} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill="#05050F" />
    <Cara x={540} y={1020} s={1.3} bola={0.6 + 0.05 * Math.sin(t * 3)} casco={1} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿puedes llorar en el espacio?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.tierra], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={AGUA} />
    </>
  );
};

// B. En la Tierra las lágrimas resbalan por las mejillas; allá arriba, no + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.tierra, T.producen], [1, 1.05])}>
      <Cara x={300} y={1000} s={0.8} lagrima={interpolate(t, [T.mejillas - 0.3, T.mejillas + 0.6], [0, 1], clamp)} />
      <Texto x={300} y={1240} size={30} color={C.white} op={aparece(t, T.tierra)}>
        en la Tierra
      </Texto>
      <Cara x={780} y={1000} s={0.8} bola={0.4} casco={1} op={aparece(t, T.arriba)} />
      <Texto x={780} y={1300} size={30} color={C.white} op={aparece(t, T.arriba)}>
        allá arriba: no
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.producen} texto="lo que le pasó a un astronauta: al final" />
    </Lienzo>
  );
};

// C. Las lágrimas se producen igual, pero sin gravedad nada las hace caer
export const Gravedad: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.producen, T.tension], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#05050F" />
      <Cara x={540} y={980} s={1.2} bola={0.2 * aparece(t, T.producen)} />
      <Flecha x1={540} y1={1250} x2={540} y2={1420} color={C.white} op={aparece(t, T.gravedad)} />
      <Cruz x={540} y={1340} s={60} op={aparece(t, T.caer)} />
      <Texto x={540} y={700} size={34} color={C.white} op={aparece(t, T.gravedad)}>
        sin gravedad, no caen
      </Texto>
    </Lienzo>
  );
};

// D. La tensión superficial la pega al ojo: se forma una bola de agua que crece y crece
export const Bola: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const b = interpolate(t, [T.bola, T.crece + 1], [0.2, 0.9], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.tension, T.hadfield], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#05050F" />
        <Cara x={540} y={1000} s={1.3} bola={b} />
        <Texto x={540} y={700} size={34} color={AGUA} op={aparece(t, T.tension)}>
          tensión superficial
        </Texto>
        <Texto x={540} y={1380} size={36} color={C.white} op={aparece(t, T.crece)}>
          una bola de agua que crece y crece
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.bola} x={462} y={960} r={140} color={AGUA} />
    </>
  );
};

// E. Chris Hadfield lo mostró en la Estación Espacial
export const Hadfield: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.hadfield, T.caminata2], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#05050F" />
        <g opacity={aparece(t, T.estacion)} transform="translate(540 1050)">
          <rect x={-60} y={-40} width={120} height={80} fill="#C8C8D8" />
          <rect x={-340} y={-30} width={260} height={60} fill="#2A5AC8" />
          <rect x={80} y={-30} width={260} height={60} fill="#2A5AC8" />
        </g>
        <Tarjeta x={190} y={680} w={700} h={150} op={aparece(t, T.hadfield - 0.1)}>
          <Texto x={540} y={750} size={46} color={C.yellow}>
            Chris Hadfield
          </Texto>
          <Texto x={540} y={805} size={28} color={C.white} op={aparece(t, T.estacion)}>
            en la Estación Espacial
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.hadfield} x={540} y={750} tam={70} color={C.yellow} />
    </>
  );
};

// F. En 2001, en una caminata espacial, un líquido le entró en un ojo: la bola pasó al otro ojo y lo dejó ciego un rato
export const Caminata: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const b = interpolate(t, [T.liquido, T.caian + 0.6], [0, 0.9], clamp);
  const o = interpolate(t, [T.otro - 0.2, T.otro + 0.8], [0, 0.9], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.caminata2, T.asi], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#05050F" />
        <circle cx={900} cy={1400} r={300} fill="#2A6AC8" opacity={0.5} />
        <Cifra x={540} y={720} texto="2001" sub="caminata espacial" op={aparece(t, T.y2001 - 0.2)} w={440} />
        <Cara x={540} y={1100} s={1} bola={b} ambos={o} casco={1} />
        <Texto x={540} y={1440} size={36} color={C.red} op={aparece(t, T.ciego)}>
          ¡ciego un rato!
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.otro} x={600} y={1070} r={160} color={AGUA} />
    </>
  );
};

// G. Cierre: así se llora en el espacio (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
