import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/moaicaminan/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Moai de Rapa Nui: casi 1.000, algunos de más de 80 t. Hunt y Lipo (2012): réplica de ~5 t
// «caminada» con cuerdas por 18 personas, unos 100 m en 40 min.
export const T = {
  pascua: 2.69, // Pascua
  ochenta: 6.47, // ochenta
  final: 8.14, // final
  ruedas: 11.64, // ruedas
  bueyes: 13.09, // bueyes
  leyendas: 14.11, // leyendas
  investigadores: 17.38, // investigadores
  base: 20.58, // base
  inclinan: 22.04, // inclinan
  concavos: 24.58, // cóncavos
  yp: 25.53, // ¿Y
  copia: 27.93, // copia
  cuerdas: 29.96, // cuerdas
  balancearon: 31.86, // balancearon
  dieciocho: 33.82, // Dieciocho
  cien: 35.78, // cien
  eso: 38.18, // eso
  fin: 39.71, // FIN
};

const PASTO = "#5A8A3A";
const ROCA = "#6A6058";

// Moai de perfil frontal: cabeza alargada, ceja marcada, nariz larga y cuerpo; `inc` inclinación en grados
const Moai: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly giro?: number; readonly op?: number }> = ({ x, y, s = 1, giro = 0, op = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${giro}) scale(${s})`} opacity={op}>
    <path d="M -70 0 L -76 -150 L 76 -150 L 70 0 Z" fill={ROCA} />
    <path d="M -60 -150 L -66 -380 Q 0 -420 66 -380 L 60 -150 Z" fill="#7A6E64" />
    <rect x={-66} y={-330} width={132} height={22} fill="#5A5048" />
    <path d="M -8 -310 L -18 -210 L 18 -210 L 8 -310 Z" fill="#5A5048" />
    <rect x={-40} y={-190} width={80} height={12} rx={6} fill="#4A4038" />
    <rect x={-80} y={-260} width={16} height={70} rx={6} fill="#5A5048" />
    <rect x={64} y={-260} width={16} height={70} rx={6} fill="#5A5048" />
  </g>
);

const Isla: React.FC = () => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill="#8AC8E8" />
    <path d="M -60 1000 Q 200 900 540 920 Q 880 900 1140 990 L 1140 1520 L -60 1520 Z" fill={PASTO} />
    <rect x={-60} y={1460} width={1200} height={60} fill="#3A7AB0" />
  </>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Isla />
    <Moai x={260} y={1300} s={0.9} />
    <Moai x={540 + 10 * Math.sin(t * 2)} y={1320} s={1.1} giro={4 * Math.sin(t * 2)} />
    <Moai x={820} y={1300} s={0.9} />
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿los moai caminaron solos?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.pascua], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Isla de Pascua: casi mil estatuas, algunas de más de 80 toneladas + bucle abierto (la prueba)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.pascua, T.ruedas], [1, 1.05])}>
      <Isla />
      {[0, 1, 2, 3, 4].map((i) => (
        <Moai key={i} x={140 + i * 200} y={1280 + (i % 2) * 30} s={0.7} op={aparece(t, T.pascua + i * 0.2)} />
      ))}
      <Texto x={540} y={650} size={46} color="#0E2A4A" op={aparece(t, T.pascua)}>
        Isla de Pascua
      </Texto>
      <Cifra x={540} y={850} texto="+80 t" op={aparece(t, T.ochenta)} />
      <BucleAbierto t={t} d={T.final} hasta={T.ruedas} texto="la prueba de dos científicos: al final" />
    </Lienzo>
  );
};

// C. Sin ruedas, ni caballos, ni bueyes
export const SinRuedas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.ruedas, T.leyendas], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#1E2A3A" />
      <g opacity={aparece(t, T.ruedas)} transform="translate(270 1000)">
        <circle cx={0} cy={0} r={90} fill="none" stroke="#C8A878" strokeWidth={16} />
        {[0, 45, 90, 135].map((a) => (
          <line key={a} x1={-90 * Math.cos((a * Math.PI) / 180)} y1={-90 * Math.sin((a * Math.PI) / 180)} x2={90 * Math.cos((a * Math.PI) / 180)} y2={90 * Math.sin((a * Math.PI) / 180)} stroke="#C8A878" strokeWidth={8} />
        ))}
        <Cruz x={0} y={0} s={80} op={aparece(t, T.ruedas + 0.4)} />
      </g>
      <g opacity={aparece(t, T.ruedas + 0.8)} transform="translate(810 1000)">
        <ellipse cx={0} cy={0} rx={110} ry={50} fill="#8A5A3A" />
        <rect x={80} y={-90} width={40} height={80} rx={14} fill="#8A5A3A" />
        {[-70, -30, 30, 70].map((dx) => (
          <rect key={dx} x={dx - 8} y={30} width={16} height={70} fill="#6A4A2A" />
        ))}
        <Cruz x={0} y={0} s={80} op={aparece(t, T.bueyes)} />
      </g>
      <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.ruedas)}>
        sin ruedas ni animales
      </Texto>
    </Lienzo>
  );
};

// D. Las leyendas dicen que caminaron; base en D, inclinación hacia delante y caminos cóncavos
export const Pistas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.leyendas, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#2A2A3A" />
        <Texto x={540} y={650} size={42} color={C.white} op={aparece(t, T.leyendas) * (1 - aparece(t, T.investigadores))}>
          «los moai caminaron»
        </Texto>
        <Texto x={540} y={650} size={42} color={C.white} op={aparece(t, T.investigadores)}>
          pistas raras
        </Texto>
        <Moai x={300} y={1240} s={1} giro={interpolate(t, [T.inclinan, T.inclinan + 0.6], [0, 8], clamp)} />
        <g opacity={aparece(t, T.base)} transform="translate(760 900)">
          <path d="M -100 -60 L 40 -60 Q 110 -60 110 0 Q 110 60 40 60 L -100 60 Z" fill="none" stroke={C.yellow} strokeWidth={10} />
          <Texto x={0} y={120} size={36} color={C.yellow}>
            base en D
          </Texto>
        </g>
        <Texto x={300} y={1340} size={36} color={C.cyan} op={aparece(t, T.inclinan)}>
          inclinado
        </Texto>
        <g opacity={aparece(t, T.concavos)}>
          <path d="M 560 1240 Q 760 1320 960 1240" stroke="#C8A878" strokeWidth={14} fill="none" />
          <Texto x={760} y={1380} size={36} color="#C8A878">
            caminos cóncavos
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.base} x={760} y={900} tam={90} color={C.yellow} />
    </>
  );
};

// E. ¿Y la prueba? En 2012, una copia de 5 toneladas con cuerdas, balanceada de lado a lado: 18 personas, 100 m en 40 min
export const Prueba: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const anda = interpolate(t, [T.balancearon, T.eso], [0, 1], clamp);
  const bal = t > T.balancearon ? 7 * Math.sin((t - T.balancearon) * 5) : 0;
  const x = 360 + 300 * anda;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <Isla />
        <Moai x={x} y={1330} s={0.9} giro={bal + 6} op={aparece(t, T.copia)} />
        <g opacity={aparece(t, T.cuerdas)}>
          <line x1={x - 50} y1={1060} x2={x - 260} y2={1300} stroke="#C8A878" strokeWidth={6} />
          <line x1={x + 50} y1={1060} x2={x + 260} y2={1300} stroke="#C8A878" strokeWidth={6} />
          <line x1={x} y1={1040} x2={x - 120} y2={1340} stroke="#C8A878" strokeWidth={6} />
          <Persona x={x - 270} y={1380} s={0.45} />
          <Persona x={x + 270} y={1380} s={0.45} />
          <Persona x={x - 140} y={1400} s={0.45} />
        </g>
        <Texto x={540} y={650} size={44} color="#0E2A4A" op={aparece(t, T.yp)}>
          ¿y la prueba?
        </Texto>
        <Cifra x={540} y={840} texto="5 t" sub="copia de 2012" op={aparece(t, T.copia) * (1 - aparece(t, T.dieciocho))} w={420} />
        <Cifra x={540} y={840} texto="100 m" sub="18 personas, 40 min" op={aparece(t, T.cien)} w={560} />
      </Lienzo>
      <Onda t={t} d={T.balancearon} x={x} y={1330} r={220} color={C.white} />
    </>
  );
};

// F. Cierre: por eso los moai caminaron (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
