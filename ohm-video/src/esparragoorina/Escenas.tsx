import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Persona, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/esparragoorina/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Ácido asparagúsico -> metanotiol y otros compuestos con azufre; anosmia al espárrago (Harvard, BMJ 2016).
export const T = {
  comes: 1.67, // Comes
  bano: 3.27, // baño
  raro: 3.85, // raro
  final: 4.91, // final
  acido: 9.60, // ácido
  asparagusico: 10.04, // asparagúsico
  digiere: 11.86, // digiere
  azufre: 14.11, // azufre
  col: 16.00, // col
  huevo: 16.69, // huevo
  ligeras: 18.25, // ligeras
  evaporan: 19.13, // evaporan
  nariz: 21.53, // nariz
  peligroso: 22.36, // peligroso
  quimica: 23.49, // química
  yq: 24.29, // ¿Y
  harvard: 26.25, // Harvard
  siete: 27.20, // siete
  seis: 28.95, // seis
  genes: 32.55, // genes
  eso: 33.67, // eso
  fin: 35.05, // FIN
};

const VERDE = "#5DBB4A";
const VERDE_OSC = "#2F7A2A";
const OLOR = "#C8E05A";

const Esparrago: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number; readonly op?: number }> = ({ x, y, s = 1, rot = 0, op = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={op}>
    <rect x={-14} y={-200} width={28} height={330} rx={14} fill={VERDE} />
    <path d="M 0 -260 C 30 -240 30 -200 0 -180 C -30 -200 -30 -240 0 -260 Z" fill={VERDE_OSC} />
    {[-140, -80, -20, 40].map((yy, i) => (
      <path key={yy} d={`M ${i % 2 ? 14 : -14} ${yy} l ${i % 2 ? 22 : -22} -26 l ${i % 2 ? -8 : 8} 34 Z`} fill={VERDE_OSC} />
    ))}
  </g>
);

// Ondas de olor
const Olor: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly op?: number; readonly color?: string }> = ({ x, y, t, op = 1, color = OLOR }) => (
  <g opacity={op}>
    {[-50, 0, 50].map((dx, i) => (
      <path
        key={dx}
        d={`M ${x + dx} ${y} q 25 -40 0 -80 t 0 -80`}
        stroke={color}
        strokeWidth={10}
        fill="none"
        strokeLinecap="round"
        opacity={0.5 + 0.5 * Math.sin(t * 4 + i)}
        transform={`translate(0 ${-10 * ((t * 2 + i) % 1)})`}
      />
    ))}
  </g>
);

// Nariz de perfil
const Nariz: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M 0 -120 Q 20 -20 90 50 Q 60 80 10 70 Z" fill="#E8B48A" />
    <ellipse cx={45} cy={62} rx={18} ry={9} fill="#9A6040" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    {[-1, 0, 1].map((k) => (
      <Esparrago key={k} x={540 + k * 120} y={1180} s={1.4} rot={k * 12} />
    ))}
    <Olor x={540} y={820} t={t} />
    <Texto x={830} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué huele así tu orina?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.comes], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={OLOR} />
    </>
  );
};

// B. Comes espárragos y en media hora el baño huele raro + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.comes, T.acido], [1, 1.05])}>
      <g opacity={aparece(t, T.comes)}>
        <ellipse cx={300} cy={1010} rx={170} ry={50} fill="#E8EEF4" />
        <Esparrago x={260} y={960} s={0.7} rot={80} />
        <Esparrago x={330} y={990} s={0.7} rot={95} />
      </g>
      <g opacity={aparece(t, T.bano)}>
        <rect x={680} y={1060} width={200} height={70} rx={14} fill="#E8EEF4" />
        <ellipse cx={780} cy={1050} rx={130} ry={40} fill="#F4F8FC" stroke="#B8C4D0" strokeWidth={6} />
        <rect x={830} y={860} width={70} height={190} rx={16} fill="#E8EEF4" />
        <Olor x={780} y={980} t={t} op={aparece(t, T.raro)} />
      </g>
      <Texto x={540} y={1300} size={38} color={OLOR} op={aparece(t, T.raro)}>
        en media hora…
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.acido} texto="no todos pueden olerlo: al final" />
    </Lienzo>
  );
};

// C. Ácido asparagúsico: al digerirlo se rompe en moléculas con azufre, como el olor de la col o del huevo podrido
export const Acido: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const rompe = interpolate(t, [T.digiere, T.azufre], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.acido, T.ligeras], [1, 1.05])}>
        <Tarjeta x={190} y={600} w={700} h={110} op={aparece(t, T.acido)}>
          <Texto x={540} y={672} size={42} color={C.yellow}>
            ácido asparagúsico
          </Texto>
        </Tarjeta>
        {[0, 1, 2, 3, 4].map((i) => {
          const a = (i / 5) * Math.PI * 2;
          const r = 60 + 230 * rompe;
          return (
            <g key={i} opacity={aparece(t, T.asparagusico)}>
              <circle cx={540 + Math.cos(a) * r} cy={960 + Math.sin(a) * r} r={46} fill="#F0C040" />
              <Texto x={540 + Math.cos(a) * r} y={975 + Math.sin(a) * r} size={34} color="#2A2440">
                S
              </Texto>
            </g>
          );
        })}
        <Texto x={540} y={1300} size={36} color="#F0C040" op={aparece(t, T.azufre)}>
          moléculas con azufre
        </Texto>
        <g opacity={aparece(t, T.col)}>
          <circle cx={340} cy={1420} r={50} fill="#8ACB6A" />
          <Texto x={340} y={1435} size={26} color="#2A2440">
            col
          </Texto>
        </g>
        <g opacity={aparece(t, T.huevo)}>
          <ellipse cx={740} cy={1420} rx={42} ry={54} fill="#F3E3C8" />
          <Olor x={740} y={1370} t={t} />
        </g>
      </Lienzo>
      <Onda t={t} d={T.azufre} x={540} y={960} r={340} color="#F0C040" />
    </>
  );
};

// D. Son tan ligeras que se evaporan y llegan a tu nariz; no es peligroso, es química
export const Nariz2: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ligeras, T.yq], [1, 1.05])}>
        {Array.from({ length: 10 }, (_, i) => {
          const p = ((t - T.evaporan) * 0.5 + i / 10) % 1;
          const vis = t > T.evaporan ? 1 : 0;
          return <circle key={i} cx={260 + i * 30 + 300 * p} cy={1300 - 500 * p} r={16} fill="#F0C040" opacity={vis * (1 - p)} />;
        })}
        <Nariz x={760} y={820} s={1.6} op={aparece(t, T.nariz - 0.4)} />
        <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.ligeras)}>
          tan ligeras que se evaporan
        </Texto>
        <g opacity={aparece(t, T.peligroso)}>
          <Visto x={540} y={1280} s={40} />
          <Texto x={540} y={1400} size={36} color="#3DFFA6">
            no es peligroso: es química
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.nariz} x={800} y={880} tam={70} color={OLOR} />
    </>
  );
};

// E. ¿Quién no lo huele? Harvard, casi 7.000 personas: 6 de cada 10 no lo perciben por sus genes
export const Genes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yq, T.eso], [1, 1.05])}>
        <Texto x={540} y={660} size={44} color={C.white} op={aparece(t, T.harvard)}>
          estudio de Harvard
        </Texto>
        <Cifra x={540} y={830} texto="~7.000" sub="personas" op={aparece(t, T.siete)} w={460} />
        {Array.from({ length: 10 }, (_, i) => (
          <Persona key={i} x={140 + i * 89} y={1180} s={0.42} color={i < 6 ? "#5A5478" : OLOR} op={aparece(t, T.seis + i * 0.05)} />
        ))}
        <Texto x={540} y={1320} size={38} color={C.yellow} op={aparece(t, T.seis + 0.6)}>
          6 de cada 10 no lo perciben
        </Texto>
        <g opacity={aparece(t, T.genes)}>
          {Array.from({ length: 6 }, (_, i) => (
            <g key={i}>
              <circle cx={370 + i * 68} cy={1430 + 24 * Math.sin(i + t * 3)} r={10} fill={C.cyan} />
              <circle cx={370 + i * 68} cy={1430 - 24 * Math.sin(i + t * 3)} r={10} fill="#FF6A9A" />
            </g>
          ))}
        </g>
      </Lienzo>
      <Particulas t={t} d={T.seis + 0.6} x={540} y={1200} n={18} color={OLOR} semilla="genes" />
    </>
  );
};

// F. Cierre: por eso huele así tu orina (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
