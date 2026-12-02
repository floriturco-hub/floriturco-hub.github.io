import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/surimi/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Sin marcas.
export const T = {
  verdad: 0.94, // verdad
  barritas: 1.86, // barritas
  cangrejo2: 4.64, // cangrejo
  final: 5.66, // final
  surimi: 8.38, // surimi
  kanikama: 9.24, // kanikama
  pescado: 10.68, // pescado
  alaska: 12.38, // Alaska
  trituran: 13.22, // trituran
  lavan: 14.02, // lavan
  pasta: 16.56, // pasta
  almidon: 18.64, // almidón
  aroma: 20.82, // aroma
  laminas: 22.94, // láminas
  enrollan: 24.00, // enrollan
  pintan: 26.34, // pintan
  quien: 28.10, // quién
  japon: 28.76, // Japón
  siglos: 34.00, // siglos
  este2: 34.82, // Este
  fin: 36.48, // FIN
};

const ROJO = "#E8503A";
const BLANCO = "#F6F2EA";

// Barrita de surimi; pintada = 0..1
const Barrita: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly r?: number; readonly pintada?: number }> = ({ x, y, s = 1, r = 0, pintada = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-150} y={-30} width={300} height={60} rx={20} fill={BLANCO} />
    <rect x={-150} y={-30} width={300} height={24} rx={12} fill={ROJO} opacity={pintada} />
    {[-100, -50, 0, 50, 100].map((dx) => (
      <line key={dx} x1={dx} y1={-24} x2={dx + 20} y2={24} stroke="#E0D8C8" strokeWidth={3} />
    ))}
  </g>
);

const Cangrejo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-1, 1].map((k) => (
      <g key={k}>
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M ${k * 60} ${-10 + i * 20} l ${k * 70} ${20 + i * 10} l ${k * 20} 30`} stroke="#C83A2A" strokeWidth={10} fill="none" strokeLinecap="round" />
        ))}
        <g transform={`rotate(${k * (10 + 8 * Math.sin(t * 3))} ${k * 60} -30)`}>
          <path d={`M ${k * 60} -30 l ${k * 50} -60`} stroke="#C83A2A" strokeWidth={14} strokeLinecap="round" />
          <ellipse cx={k * 120} cy={-110} rx={34} ry={24} fill="#D84A3A" />
        </g>
      </g>
    ))}
    <ellipse cx={0} cy={0} rx={90} ry={60} fill="#D84A3A" />
    <circle cx={-24} cy={-50} r={8} fill="#1A1A1A" />
    <circle cx={24} cy={-50} r={8} fill="#1A1A1A" />
  </g>
);

const Pez: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -120 0 Q -40 -70 80 0 Q -40 70 -120 0 Z" fill="#C8D2E4" />
    <path d="M 70 0 L 140 -50 L 130 0 L 140 50 Z" fill="#AEB8CC" />
    <circle cx={-80} cy={-10} r={8} fill="#1A1A1A" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Barrita x={320} y={1060} s={1} r={-20} />
    <Cangrejo x={780} y={1080} s={1.1} t={t} />
    <Texto x={540} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿este cangrejo es de verdad?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.barritas], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={ROJO} />
    </>
  );
};

// B. Las barritas del sushi casi nunca llevan cangrejo + bucle abierto (el país que las inventó)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.barritas, T.surimi], [1, 1.05])}>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${260 + i * 280} 1060)`}>
            <circle r={110} fill="#1A2A1A" />
            <circle r={90} fill="#F8F8F2" />
            <circle r={36} fill={ROJO} />
            <rect x={-30} y={-10} width={60} height={20} fill={BLANCO} />
          </g>
        ))}
        <Texto x={540} y={1300} size={44} color={C.white} op={aparece(t, T.cangrejo2)}>
          casi nunca llevan cangrejo
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.surimi} texto="el país que las inventó: al final" />
      </Lienzo>
    </>
  );
};

// C. Surimi o kanikama: pescado blanco triturado y lavado → pasta casi sin sabor
export const Pescado: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.surimi, T.almidon], [1, 1.04])}>
        <Tarjeta x={190} y={560} w={700} h={120} op={aparece(t, T.surimi - 0.2)}>
          <Texto x={540} y={638} size={52} color={C.yellow}>
            surimi · kanikama
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.pescado)}>
          <Pez x={220} y={900} s={0.9} />
          <Texto x={220} y={1000} size={30} color={C.white}>
            abadejo de Alaska
          </Texto>
        </g>
        <Flecha x1={380} y1={900} x2={470} y2={900} color={C.cyan} op={aparece(t, T.trituran)} />
        <g opacity={aparece(t, T.trituran)} transform="translate(560 900)">
          <rect x={-60} y={-70} width={120} height={140} rx={16} fill="#8A90A4" />
          <g transform={`rotate(${t * 600})`}>
            <path d="M -40 0 L 40 0 M 0 -40 L 0 40" stroke="#E9EEF5" strokeWidth={10} />
          </g>
        </g>
        <Flecha x1={640} y1={900} x2={720} y2={900} color={C.cyan} op={aparece(t, T.lavan)} />
        <g opacity={aparece(t, T.lavan)}>
          <path d="M 740 860 L 940 860 L 920 980 L 760 980 Z" fill="#5FC8FF" opacity={0.5} />
          <Particulas t={t % 1.2} d={0} x={840} y={860} n={10} semilla={`lav${Math.floor(t / 1.2)}`} angulo={-90} apertura={60} velocidad={160} gravedad={300} vida={0.8} duracion={1} tam={6} colores={["#BFE8FF"]} brillo={false} />
        </g>
        <g opacity={aparece(t, T.pasta)}>
          <ellipse cx={540} cy={1250} rx={240} ry={70} fill={BLANCO} />
          <Texto x={540} y={1380} size={38} color={C.white}>
            pasta casi sin sabor
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// D. Le añaden almidón, sal, azúcar y aroma de cangrejo
export const Mezcla: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ings = [["almidón", T.almidon, "#F2F2F2"], ["sal", T.almidon + 0.5, "#E9EEF5"], ["azúcar", T.almidon + 1, "#FFFFFF"], ["aroma de cangrejo", T.aroma, ROJO]] as const;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.almidon, T.laminas], [1, 1.05])}>
        <ellipse cx={540} cy={1240} rx={300} ry={90} fill={BLANCO} />
        {ings.map(([n, d, c], i) => (
          <g key={n} opacity={aparece(t, d)}>
            <Texto x={i % 2 ? 780 : 300} y={720 + Math.floor(i / 2) * 160} size={40} color={c === ROJO ? ROJO : C.white}>
              {`+ ${n}`}
            </Texto>
            <Particulas t={t} d={d} x={i % 2 ? 780 : 300} y={760 + Math.floor(i / 2) * 160} n={14} semilla={`in${i}`} angulo={90} apertura={30} velocidad={200} gravedad={600} vida={0.8} duracion={0.4} tam={5} colores={[c]} brillo={false} />
          </g>
        ))}
      </Lienzo>
      <Destello t={t} d={T.aroma} x={780} y={1000} tam={80} color={ROJO} />
    </>
  );
};

// E. La estiran en láminas, la enrollan imitando fibras y la pintan de rojo por fuera
export const Laminas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const rollo = aparece(t, T.enrollan);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.laminas, T.quien], [1, 1.05])}>
        <g opacity={1 - rollo}>
          <rect x={160} y={980} width={760} height={30} rx={8} fill={BLANCO} />
          <Texto x={540} y={940} size={40} color={C.white}>
            láminas finas
          </Texto>
        </g>
        <g opacity={rollo}>
          <Barrita x={540} y={1000} s={2} pintada={aparece(t, T.pintan)} />
          <Texto x={540} y={860} size={40} color={C.white}>
            enrollada como fibras
          </Texto>
          <Texto x={540} y={1170} size={40} color={ROJO} op={aparece(t, T.pintan)}>
            pintada de rojo
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// F. La inventó Japón en 1974, aunque la pasta de pescado se usa allí desde hace siglos
export const Japon: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.quien, T.este2], [1, 1.05])}>
        <g opacity={aparece(t, T.japon - 0.2)}>
          <rect x={290} y={760} width={500} height={330} rx={10} fill="#F2F2F2" />
          <circle cx={540} cy={925} r={100} fill="#D8243A" />
        </g>
        <Cifra x={540} y={1300} texto="1974" sub="Japón" op={aparece(t, T.japon)} color={C.yellow} w={420} />
        <Texto x={540} y={640} size={36} color={C.white} op={aparece(t, T.siglos)}>
          la pasta de pescado: desde hace siglos
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.japon} x={540} y={925} r={260} color="#D8243A" />
    </>
  );
};

// G. Cierre: este cangrejo no es de verdad (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.este2, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
      <Cruz x={320} y={1060} s={80} op={aparece(t, T.este2 + 0.6)} />
    </Lienzo>
  );
};
