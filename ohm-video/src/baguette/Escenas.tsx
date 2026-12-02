import { interpolate, random } from "remotion";
import { Destello, Onda, sacudida } from "../components/Efectos";
import { BucleAbierto, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/baguette/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Greñado: los cortes controlan la expansión del pan en el horno.
export const T = {
  baguette: 0.44, // baguette
  hornearla: 2.47, // hornearla
  tajos: 4.29, // tajos
  cuchilla: 5.46, // cuchilla
  final: 6.62, // final
  horno: 9.24, // horno
  gas: 9.89, // gas
  vapor: 10.33, // vapor
  crece: 12.51, // crece
  superficie: 15.20, // superficie
  endurece: 16.44, // endurece
  corteza: 17.67, // corteza
  antes: 19.78, // antes
  presion: 21.96, // presión
  rompe: 22.98, // rompe
  cortes2: 24.58, // cortes
  debiles: 25.67, // débiles
  abre: 27.71, // abre
  crujientes: 31.56, // crujientes
  sin: 32.87, // sin
  raja: 34.47, // raja
  deforma: 35.78, // deforma
  apretado: 37.02, // apretado
  eso: 38.07, // eso
  fin: 39.71, // FIN
};

const MASA = "#F0E2C4";
const DORADO = "#D8963A";

// Baguette: cortes = nº de tajos visibles (0..5), abre = apertura (0..1), dorado (0..1), alto (escala vertical)
const Baguette: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly cortes?: number; readonly abre?: number; readonly dorado?: number; readonly alto?: number; readonly op?: number }> = ({
  x, y, s = 1, cortes = 5, abre = 1, dorado = 1, alto = 1, op = 1,
}) => {
  const col = dorado > 0.5 ? DORADO : MASA;
  return (
    <g transform={`translate(${x} ${y}) scale(${s} ${s * alto})`} opacity={op}>
      <rect x={-380} y={-70} width={760} height={140} rx={70} fill={col} />
      <rect x={-380} y={-70} width={760} height={140} rx={70} fill={DORADO} opacity={dorado} />
      {new Array(5).fill(0).map((_, i) => (
        <path
          key={i}
          d={`M ${-260 + i * 130} 40 Q ${-220 + i * 130} 0 ${-190 + i * 130} -40`}
          stroke={dorado > 0.5 ? "#F4E2B8" : "#C8B898"}
          strokeWidth={6 + 26 * abre}
          strokeLinecap="round"
          fill="none"
          opacity={i < cortes ? 1 : 0}
        />
      ))}
    </g>
  );
};

const Inicio: React.FC<{ readonly q: number }> = ({ q }) => (
  <>
    <Baguette x={540} y={1030} s={1.2} />
    <Texto x={860} y={800} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué la baguette tiene cortes?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.hornearla], [1.12, 1])}>
        <Inicio q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={DORADO} />
    </>
  );
};

// B. Antes de hornearla, el panadero hace tajos con una cuchilla + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const n = Math.floor(interpolate(t, [T.tajos, T.final], [0, 5.99], clamp));
  const cx = -260 + Math.min(n, 4) * 130;
  return (
    <Lienzo zoom={interpolate(t, [T.hornearla, T.horno], [1, 1.05])}>
      <Baguette x={540} y={1050} s={1.15} cortes={n} abre={0} dorado={0} />
      <g opacity={aparece(t, T.cuchilla - 0.3) * (n < 5 ? 1 : 0)} transform={`translate(${540 + cx * 1.15} 980) rotate(-35)`}>
        <rect x={-10} y={-160} width={20} height={130} rx={6} fill="#5A3A20" />
        <path d="M -16 -30 L 16 -30 L 4 40 L -4 40 Z" fill="#D8D8E8" />
      </g>
      <Texto x={540} y={1300} size={38} color={C.white} op={aparece(t, T.tajos)}>
        tajos rápidos antes del horno
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.horno} texto="qué pasa si no los haces: al final" />
    </Lienzo>
  );
};

// C. En el horno el gas y el vapor se expanden y el pan crece; la superficie se seca y forma la corteza
export const Crece: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const alto = interpolate(t, [T.crece - 0.2, T.crece + 1], [0.8, 1.25], clamp);
  const cort = aparece(t, T.corteza);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.horno, T.antes], [1, 1.05])}>
        <rect x={100} y={660} width={880} height={740} rx={40} fill="#2A1A14" stroke="#5A3A2A" strokeWidth={10} opacity={aparece(t, T.horno - 0.1)} />
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1={160 + i * 260} y1={1340} x2={260 + i * 260} y2={1340} stroke={C.orange} strokeWidth={14} opacity={0.5 + 0.5 * Math.sin(t * 5 + i)} />
        ))}
        <rect x={160} y={960} width={760} height={168} rx={84} fill={MASA} transform={`translate(540 1044) scale(1 ${alto}) translate(-540 -1044)`} />
        <rect x={160} y={960} width={760} height={168} rx={84} fill="none" stroke={DORADO} strokeWidth={4 + 16 * cort} transform={`translate(540 1044) scale(1 ${alto}) translate(-540 -1044)`} />
        {new Array(10).fill(0).map((_, i) => (
          <circle key={i} cx={230 + random(`bx${i}`) * 620} cy={1000 + random(`by${i}`) * 90} r={10 + 14 * aparece(t, T.gas)} fill="#FFFFFF" opacity={0.35 * aparece(t, T.gas)} />
        ))}
        <Texto x={540} y={760} size={36} color={C.white} op={aparece(t, T.gas)}>
          gas + vapor: el pan crece
        </Texto>
        <Texto x={540} y={850} size={34} color={DORADO} op={aparece(t, T.endurece)}>
          la superficie se endurece: corteza
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.corteza} x={540} y={960} tam={70} color={DORADO} />
    </>
  );
};

// D. Si la corteza se endurece antes, la presión de adentro la rompe por algún lado
export const Presion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const s = sacudida(t, T.rompe, 18);
  const raja = aparece(t, T.rompe);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.antes, T.cortes2], [1, 1.05])} dx={s.dx} dy={s.dy}>
        <Baguette x={540} y={1040} s={1.1} cortes={0} dorado={1} alto={1.2} />
        {[
          [540, 1040, 540, 900],
          [540, 1040, 540, 1180],
          [540, 1040, 300, 1040],
          [540, 1040, 780, 1040],
        ].map(([a, b, c, d], i) => (
          <Flecha key={i} x1={a} y1={b} x2={c} y2={d} color={C.red} grosor={7} op={aparece(t, T.presion)} />
        ))}
        <path d="M 760 960 L 790 1000 L 770 1030 L 800 1080" stroke="#F4E2B8" strokeWidth={14} fill="none" strokeLinecap="round" opacity={raja} />
        <Texto x={540} y={1340} size={38} color={C.red} op={aparece(t, T.presion)}>
          la presión empuja
        </Texto>
        <Texto x={540} y={1410} size={36} color={C.white} op={raja}>
          y la rompe por algún lado
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.rompe} x={780} y={1020} r={160} color={C.red} />
    </>
  );
};

// E. Los cortes son puntos débiles: se abre ahí, parejo, y los bordes quedan crujientes
export const Cortes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const abre = interpolate(t, [T.abre - 0.2, T.abre + 0.8], [0.1, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cortes2, T.sin], [1, 1.06])}>
        <Baguette x={540} y={1040} s={1.15} abre={abre} dorado={1} />
        <Texto x={540} y={800} size={38} color={C.yellow} op={aparece(t, T.debiles)}>
          puntos débiles a propósito
        </Texto>
        <Texto x={540} y={1300} size={36} color={C.white} op={aparece(t, T.abre)}>
          se abre justo ahí, parejo
        </Texto>
        <Texto x={540} y={1380} size={36} color={DORADO} op={aparece(t, T.crujientes)}>
          ¡bordes crujientes!
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.crujientes} x={540} y={1000} tam={80} color={C.yellow} />
    </>
  );
};

// F. Sin cortes: se raja por donde quiere, se deforma y queda más apretado
export const Sin: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const def = aparece(t, T.deforma);
  return (
    <Lienzo zoom={interpolate(t, [T.sin, T.eso], [1, 1.05])}>
      <g transform={`translate(540 1040) rotate(${-4 * def}) scale(1 ${1 + 0.2 * def}) translate(-540 -1040)`}>
        <Baguette x={540} y={1040} s={1.1} cortes={0} dorado={1} />
      </g>
      <path d="M 280 990 L 330 1010 L 360 980 L 420 1010 L 470 985" stroke="#F4E2B8" strokeWidth={14} fill="none" strokeLinecap="round" opacity={aparece(t, T.raja)} />
      <path d="M 720 1080 L 760 1060 L 800 1090" stroke="#F4E2B8" strokeWidth={12} fill="none" strokeLinecap="round" opacity={aparece(t, T.raja + 0.3)} />
      <Texto x={540} y={780} size={40} color={C.white} op={aparece(t, T.sin)}>
        ¿sin cortes?
      </Texto>
      <Texto x={540} y={1300} size={34} color={C.orange} op={aparece(t, T.raja)}>
        se raja donde quiere
      </Texto>
      <Texto x={540} y={1370} size={34} color={C.orange} op={aparece(t, T.apretado)}>
        se deforma y queda apretado
      </Texto>
    </Lienzo>
  );
};

// G. Cierre: por eso la baguette tiene cortes (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio q={0} />
    </Lienzo>
  );
};
