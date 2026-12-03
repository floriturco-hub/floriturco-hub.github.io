import { interpolate } from "remotion";
import { Destello, Onda, Rayos } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/perronorte/narracion.wav (voz x1,1), alineamiento de ElevenLabs (tts2.sh, prueba de costes).
// Calidad alta (estilo.md §11). Hart et al. 2013 (Frontiers in Zoology): 70 perros, 37 razas, 2 años; eje norte-sur solo con campo magnético en calma.
export const T = {
  fijate: 1.67, // Fíjate
  necesidades: 3.17, // necesidades
  final: 4.36, // final
  ano: 6.91, // 2013
  chequia: 8.44, // Chequia
  alemania: 8.95, // Alemania
  setenta: 10.11, // setenta
  razas: 11.86, // razas
  anos: 12.87, // años
  anotaron: 13.67, // Anotaron
  miles: 14.26, // miles
  agacharse: 16.00, // agacharse
  resultado: 17.02, // resultado
  norte: 19.34, // norte
  sur: 19.78, // sur
  evitaban: 20.25, // evitaban
  oeste: 21.53, // oeste
  cree: 22.47, // cree
  magnetico: 23.71, // magnético
  aves: 25.16, // aves
  yc: 26.25, // ¿Y
  agita: 29.09, // agita
  tormentas: 30.33, // tormentas
  desaparece: 32.15, // desaparece
  eso: 33.31, // eso
  fin: 34.98, // FIN
};

const CAFE = "#C88A4A";
const CAFE_OSC = "#8A5A2A";
const PASTO = "#3F7A3A";

// Perro de perfil, mirando a la derecha; `agachado` (0-1) baja la cadera
const Perro: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly agachado?: number; readonly op?: number; readonly rot?: number }> = ({
  x, y, s = 1, t, agachado = 0, op = 1, rot = 0,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={op}>
    <path d={`M -150 ${-20 + 30 * agachado} q -60 -40 -50 ${-90 + 10 * Math.sin(t * 8)}`} stroke={CAFE} strokeWidth={22} fill="none" strokeLinecap="round" />
    <rect x={-120} y={70 * agachado - 10} width={30} height={110 - 50 * agachado} rx={14} fill={CAFE_OSC} />
    <rect x={-70} y={70 * agachado - 10} width={30} height={110 - 50 * agachado} rx={14} fill={CAFE} />
    <rect x={60} y={-10} width={30} height={110} rx={14} fill={CAFE_OSC} />
    <rect x={110} y={-10} width={30} height={110} rx={14} fill={CAFE} />
    <ellipse cx={0} cy={-20 + 30 * agachado} rx={170} ry={70} fill={CAFE} transform={`rotate(${-12 * agachado} 0 0)`} />
    <ellipse cx={170} cy={-100} rx={70} ry={60} fill={CAFE} />
    <ellipse cx={240} cy={-80} rx={40} ry={28} fill={CAFE} />
    <circle cx={272} cy={-88} r={12} fill="#1A1A1A" />
    <circle cx={190} cy={-118} r={9} fill="#1A1A1A" />
    <path d="M 140 -140 q -30 20 -20 90 q 30 -20 40 -80 Z" fill={CAFE_OSC} />
  </g>
);

// Rosa de los vientos
const Brujula: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly op?: number; readonly aguja?: number }> = ({ x, y, r, op = 1, aguja = 0 }) => (
  <g opacity={op}>
    <circle cx={x} cy={y} r={r} fill="#1E1A30" stroke={C.white} strokeWidth={4} />
    {[
      ["N", 0, -1],
      ["S", 0, 1],
      ["E", 1, 0],
      ["O", -1, 0],
    ].map(([l, dx, dy]) => (
      <Texto key={l as string} x={x + (dx as number) * (r - 40)} y={y + (dy as number) * (r - 40) + 14} size={40} color={l === "N" ? "#FF5A5A" : C.white}>
        {l as string}
      </Texto>
    ))}
    <g transform={`rotate(${aguja} ${x} ${y})`}>
      <path d={`M ${x} ${y - r * 0.6} L ${x + 18} ${y} L ${x - 18} ${y} Z`} fill="#FF5A5A" />
      <path d={`M ${x} ${y + r * 0.6} L ${x + 18} ${y} L ${x - 18} ${y} Z`} fill={C.white} />
    </g>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={1180} width={1200} height={340} fill={PASTO} />
    <Brujula x={760} y={780} r={150} aguja={6 * Math.sin(t * 2)} />
    <Perro x={420} y={1150} s={1.15} t={t} />
    <Texto x={200} y={800} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿tu perro mira al norte?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.fijate], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.yellow} />
    </>
  );
};

// B. Fíjate la próxima vez que haga sus necesidades + bucle abierto
export const Fijate: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.fijate, T.ano], [1, 1.05])}>
      <rect x={-60} y={1180} width={1200} height={340} fill={PASTO} />
      <Perro x={480} y={1110} s={1.1} t={t} agachado={interpolate(t, [T.necesidades - 0.3, T.necesidades + 0.2], [0, 1], clamp)} />
      <g opacity={aparece(t, T.fijate)}>
        <circle cx={540} cy={760} r={90} fill="none" stroke={C.cyan} strokeWidth={10} />
        <line x1={604} y1={824} x2={680} y2={900} stroke={C.cyan} strokeWidth={16} strokeLinecap="round" />
      </g>
      <Texto x={540} y={1400} size={36} color={C.white} op={aparece(t, T.necesidades)}>
        ¿hacia dónde mira?
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.ano} texto="cuándo deja de hacerlo: al final" />
    </Lienzo>
  );
};

// C. 2013: científicos de Chequia y Alemania, 70 perros de 37 razas durante 2 años
export const Estudio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ano, T.anotaron], [1, 1.05])}>
        <Cifra x={540} y={720} texto="2013" op={aparece(t, T.ano)} w={420} />
        <Texto x={540} y={860} size={36} color={C.white} op={aparece(t, T.chequia)}>
          Chequia y Alemania
        </Texto>
        <Cifra x={300} y={1080} texto="70" sub="perros" op={aparece(t, T.setenta)} w={300} />
        <Cifra x={780} y={1080} texto="37" sub="razas" op={aparece(t, T.razas)} w={300} />
        <Texto x={540} y={1330} size={40} color={C.yellow} op={aparece(t, T.anos)}>
          durante 2 años
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.setenta} x={300} y={1040} tam={60} color={C.yellow} />
    </>
  );
};

// D. Anotaron miles de veces hacia dónde miraban al agacharse
export const Anotaron: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const n = Math.floor(interpolate(t, [T.miles, T.resultado], [0, 7475], clamp));
  return (
    <Lienzo zoom={interpolate(t, [T.anotaron, T.resultado], [1, 1.05])}>
      <g opacity={aparece(t, T.anotaron)}>
        <rect x={220} y={640} width={640} height={720} rx={24} fill="#F4EEDC" />
        {Array.from({ length: 8 }, (_, i) => (
          <line key={i} x1={260} y1={760 + i * 70} x2={820} y2={760 + i * 70} stroke="#9AB8D8" strokeWidth={3} />
        ))}
        {["N", "NE", "E", "SE", "S", "SO", "O", "NO"].map((d, i) => (
          <g key={d} opacity={aparece(t, T.anotaron + 0.2 + i * 0.25)}>
            <Texto x={300} y={748 + i * 70} size={30} color="#2A2440" anchor="start">
              {d}
            </Texto>
            <Texto x={420} y={748 + i * 70} size={30} color="#2A2440" anchor="start">
              {"||||  ".repeat(1 + ((i * 3) % 5))}
            </Texto>
          </g>
        ))}
      </g>
      <Texto x={540} y={1450} size={40} color={C.yellow} op={aparece(t, T.miles)}>
        {`${n.toLocaleString("es")} observaciones`}
      </Texto>
    </Lienzo>
  );
};

// E. Preferían alinear el cuerpo de norte a sur y evitaban el este y el oeste
export const Resultado: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.resultado, T.cree], [1, 1.05])}>
        <Brujula x={540} y={1000} r={330} op={aparece(t, T.resultado)} />
        <g opacity={aparece(t, T.norte)}>
          <Perro x={540} y={1010} s={0.85} t={t} rot={-90} />
        </g>
        <Visto x={540} y={600} s={44} op={aparece(t, T.sur)} />
        <g opacity={aparece(t, T.evitaban)}>
          <Cruz x={940} y={1000} s={50} />
        </g>
        <g opacity={aparece(t, T.oeste)}>
          <Cruz x={140} y={1000} s={50} />
        </g>
      </Lienzo>
      <Destello t={t} d={T.sur} x={540} y={600} tam={70} color="#3DFFA6" />
    </>
  );
};

// Líneas del campo magnético alrededor de la Tierra; `agitado` (0-1) las hace temblar
const Campo: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly agitado?: number; readonly op?: number }> = ({ x, y, t, agitado = 0, op = 1 }) => (
  <g opacity={op}>
    {[1, 2, 3].map((i) => {
      const w = 130 + i * 70 + agitado * 30 * Math.sin(t * 9 + i);
      const h = 160 + i * 60 + agitado * 25 * Math.cos(t * 11 + i);
      return (
        <g key={i}>
          <ellipse cx={x - w * 0.55} cy={y} rx={w * 0.55} ry={h * 0.55} fill="none" stroke={C.cyan} strokeWidth={4} opacity={0.7} />
          <ellipse cx={x + w * 0.55} cy={y} rx={w * 0.55} ry={h * 0.55} fill="none" stroke={C.cyan} strokeWidth={4} opacity={0.7} />
        </g>
      );
    })}
    <circle cx={x} cy={y} r={120} fill="#2A6AC8" />
    <path d={`M ${x - 80} ${y - 40} q 40 -40 90 -10 q 20 40 -30 60 q -50 10 -60 -50 Z`} fill="#3FA04A" />
    <path d={`M ${x + 20} ${y + 40} q 50 -10 70 30 q -20 30 -70 0 Z`} fill="#3FA04A" />
  </g>
);

// F. Se cree que perciben el campo magnético de la Tierra, como las aves que migran
export const Magnetico: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cree, T.yc], [1, 1.05])}>
        <Campo x={540} y={1000} t={t} op={aparece(t, T.cree)} />
        <Texto x={540} y={680} size={40} color={C.cyan} op={aparece(t, T.magnetico)}>
          campo magnético
        </Texto>
        <g opacity={aparece(t, T.aves)}>
          {[0, 1, 2, 3, 4].map((i) => {
            const bx = interpolate(t, [T.aves, T.yc + 0.5], [180, 900]) - Math.abs(i - 2) * 50;
            const by = 1380 + (i - 2) * 26;
            const a = 14 * Math.sin(t * 10 + i);
            return <path key={i} d={`M ${bx - 26} ${by - a} L ${bx} ${by} L ${bx + 26} ${by - a}`} stroke={C.white} strokeWidth={6} fill="none" strokeLinecap="round" />;
          })}
          <Texto x={540} y={1470} size={30} color={C.white}>
            como las aves que migran
          </Texto>
        </g>
      </Lienzo>
      <Onda t={t} d={T.magnetico} x={540} y={1000} r={420} color={C.cyan} />
    </>
  );
};

// G. ¿Cuándo deja de hacerlo? Cuando el campo se agita (tormentas solares), la preferencia desaparece
export const Agita: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ag = interpolate(t, [T.agita, T.agita + 0.4], [0, 1], clamp);
  const giro = t > T.desaparece ? (t - T.desaparece) * 400 : 8 * Math.sin(t * 3);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yc, T.eso], [1, 1.05])}>
        <g opacity={aparece(t, T.tormentas)}>
          <circle cx={-40} cy={700} r={200} fill="#FFB020" filter="url(#brillo)" />
          <Rayos x={-40} y={700} t={t} n={10} largo={180} color="#FFD060" id="sol-perro" />
        </g>
        <Campo x={620} y={900} t={t} agitado={ag} />
        <Texto x={620} y={600} size={36} color={C.cyan} op={aparece(t, T.agita)}>
          campo agitado
        </Texto>
        <Brujula x={300} y={1300} r={120} aguja={giro} op={aparece(t, T.desaparece - 0.3)} />
        <Tarjeta x={460} y={1240} w={540} h={120} op={aparece(t, T.desaparece)}>
          <Texto x={730} y={1312} size={34} color={C.yellow}>
            la preferencia desaparece
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.tormentas} x={120} y={760} tam={80} color="#FFD060" />
    </>
  );
};

// H. Cierre: por eso tu perro mira al norte (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
