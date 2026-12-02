import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/parmesano/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Cristales de tirosina y de lactato de calcio en quesos curados.
export const T = {
  queso: 1.20, // queso
  muerdes: 1.92, // Muerdes
  crujen: 3.24, // crujen
  final: 6.74, // final
  senal: 7.94, // señal
  sal2: 9.02, // sal
  moho: 9.48, // moho
  madura: 10.80, // madura
  proteinas: 11.52, // proteínas
  aminoacidos: 14.52, // aminoácidos
  tirosina: 16.52, // tirosina
  disuelve: 17.40, // disuelve
  acumula: 19.12, // acumula
  curados: 22.16, // curados
  gouda: 23.88, // gouda
  manchego: 24.82, // manchego
  lactato: 27.12, // lactato
  superficie: 28.74, // superficie
  senal2: 30.62, // señal
  meses: 32.24, // meses
  curado: 34.62, // curado
  esos: 36.38, // Esos
  fin: 38.16, // FIN
};

const QUESO = "#F2D88A";

const Cuna: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t?: number; readonly color?: string; readonly cristales?: number; readonly mordida?: number }> = ({ x, y, s = 1, t = 0, color = QUESO, cristales = 1, mordida = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -220 120 L 220 120 L 220 40 L -220 -80 Z" fill="#E8C060" />
    <path d={`M -220 -80 L 220 40 L 220 120 L -220 120 Z`} fill={color} />
    <path d="M -220 -80 L 220 40 L 240 30 L -200 -95 Z" fill="#C89A3A" />
    {mordida > 0 ? <circle cx={200} cy={60} r={60 * mordida} fill="#0B091D" /> : null}
    {new Array(16).fill(0).map((_, i) => {
      const cx = -180 + random(`qx${i}`) * 380;
      const cy = 10 + random(`qy${i}`) * 90 - (cx + 220) * 0.15;
      return <rect key={i} x={cx} y={cy} width={10} height={10} fill="#FFFFFF" opacity={cristales * (0.6 + 0.4 * Math.sin(t * 4 + i))} transform={`rotate(45 ${cx + 5} ${cy + 5})`} />;
    })}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Cuna x={520} y={1060} s={1.4} t={t} />
    <Texto x={860} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿qué son estos cristales del queso?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.muerdes], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={QUESO} />
    </>
  );
};

// B. Muerdes y crujen unos puntitos blancos + bucle abierto (buena señal)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.muerdes, T.sal2], [1, 1.05])}>
        <Cuna x={520} y={1080} s={1.4} t={t} mordida={aparece(t, T.muerdes)} />
        <Texto x={760} y={860} size={56} color={C.yellow} op={aparece(t, T.crujen)}>
          ¡crunch!
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.sal2} texto="por qué son buena señal: al final" />
      </Lienzo>
      <Particulas t={t} d={T.crujen} x={800} y={1100} n={20} semilla="cr" velocidad={260} gravedad={400} vida={0.7} duracion={0.2} colores={["#FFFFFF", QUESO]} />
    </>
  );
};

// C. No son sal ni moho
export const NoSal: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.sal2, T.madura], [1, 1.05])}>
        <g opacity={aparece(t, T.sal2 - 0.2)}>
          <path d="M 260 1200 L 280 920 Q 330 880 380 920 L 400 1200 Z" fill="#E9EEF5" />
          <rect x={280} y={880} width={100} height={40} rx={10} fill="#8A90A4" />
          <Texto x={330} y={1290} size={36} color={C.white}>
            sal
          </Texto>
          <Cruz x={330} y={1060} s={80} op={aparece(t, T.sal2 + 0.3)} />
        </g>
        <g opacity={aparece(t, T.moho - 0.2)}>
          <circle cx={750} cy={1060} r={130} fill="#7A9A6A" />
          {new Array(10).fill(0).map((_, i) => (
            <circle key={i} cx={680 + random(`mx${i}`) * 140} cy={990 + random(`my${i}`) * 140} r={14} fill="#4A6A3A" />
          ))}
          <Texto x={750} y={1290} size={36} color={C.white}>
            moho
          </Texto>
          <Cruz x={750} y={1060} s={80} op={aparece(t, T.moho + 0.3)} />
        </g>
      </Lienzo>
    </>
  );
};

// D. Al madurar, las proteínas se rompen en aminoácidos
export const Proteinas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const rompe = interpolate(t, [T.proteinas, T.aminoacidos + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.madura, T.tirosina], [1, 1.05])}>
        <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.madura)}>
          mientras el queso madura...
        </Texto>
        {new Array(14).fill(0).map((_, i) => {
          const grupo = Math.floor(i / 2);
          const dx = rompe * (grupo - 3) * 30;
          const dy = rompe * (random(`py${i}`) - 0.5) * 300;
          return <circle key={i} cx={240 + i * 46 + dx} cy={1000 + 30 * Math.sin(i * 0.9) + dy} r={22} fill={[C.cyan, C.purpleLight, C.yellow, "#F28AB8"][i % 4]} />;
        })}
        <Texto x={540} y={1300} size={38} color={C.cyan} op={aparece(t, T.aminoacidos)}>
          aminoácidos
        </Texto>
        <Texto x={540} y={760} size={34} color={C.grey} op={aparece(t, T.proteinas) * (1 - aparece(t, T.aminoacidos))}>
          proteínas
        </Texto>
      </Lienzo>
    </>
  );
};

// E. La tirosina se disuelve muy mal y, al acumularse, forma cristales
export const Tirosina: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const junta = interpolate(t, [T.acumula - 0.2, T.acumula + 1], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.tirosina, T.curados], [1, 1.06])}>
        {new Array(12).fill(0).map((_, i) => {
          const x0 = 200 + random(`tx${i}`) * 680;
          const y0 = 820 + random(`ty${i}`) * 420;
          const x1 = 500 + (i % 4) * 26;
          const y1 = 1000 + Math.floor(i / 4) * 26;
          return <circle key={i} cx={x0 + (x1 - x0) * junta} cy={y0 + (y1 - y0) * junta} r={16} fill={C.yellow} />;
        })}
        <g opacity={aparece(t, T.acumula + 0.8)}>
          <path d="M 540 900 L 640 960 L 640 1080 L 540 1140 L 440 1080 L 440 960 Z" fill="#FFFFFF" opacity={0.9} filter="url(#brillo)" />
        </g>
        <Texto x={540} y={680} size={48} color={C.yellow} op={aparece(t, T.tirosina)}>
          tirosina
        </Texto>
        <Texto x={540} y={1400} size={36} color={C.white} op={aparece(t, T.disuelve)}>
          se disuelve muy mal
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.acumula + 0.8} x={600} y={940} tam={100} color="#FFFFFF" />
    </>
  );
};

// F. En quesos curados: parmesano, gouda viejo, manchego; a veces lactato de calcio en la superficie
export const Quesos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.curados, T.senal2], [1, 1.05])}>
        <g opacity={aparece(t, T.curados - 0.2)}>
          <Cuna x={260} y={900} s={0.6} t={t} />
          <Texto x={260} y={1020} size={30} color={QUESO}>
            parmesano
          </Texto>
        </g>
        <g opacity={aparece(t, T.gouda - 0.2)}>
          <Cuna x={800} y={900} s={0.6} t={t} color="#E8A040" />
          <Texto x={800} y={1020} size={30} color="#E8A040">
            gouda viejo
          </Texto>
        </g>
        <g opacity={aparece(t, T.manchego - 0.2)}>
          <Cuna x={530} y={1200} s={0.6} t={t} color="#F4E4B0" />
          <Texto x={530} y={1320} size={30} color="#F4E4B0">
            manchego
          </Texto>
        </g>
        <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.curados)}>
          quesos curados
        </Texto>
        <Texto x={540} y={1440} size={32} color={C.cyan} op={aparece(t, T.lactato)}>
          y cristales de lactato de calcio
        </Texto>
      </Lienzo>
    </>
  );
};

// G. Buena señal: tardan muchos meses en formarse; queso bien curado y con sabor
export const Senal: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.senal2, T.esos], [1, 1.06])}>
        <Cuna x={520} y={1140} s={1.1} t={t} />
        <Cifra x={540} y={740} texto="muchos meses" sub="de maduración" op={aparece(t, T.meses - 0.2)} color={C.yellow} w={560} />
        <Visto x={860} y={1000} s={50} op={aparece(t, T.curado)} />
        <Texto x={540} y={1400} size={36} color="#3DDC84" op={aparece(t, T.curado)}>
          bien curado y lleno de sabor
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.curado} x={520} y={1100} r={300} color="#3DDC84" />
      <Particulas t={t} d={T.curado} x={520} y={1100} n={20} semilla="qs" velocidad={240} gravedad={300} vida={0.8} duracion={0.2} colores={["#FFFFFF", QUESO]} />
    </>
  );
};

// H. Cierre: esos son los cristales del queso (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.esos, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
