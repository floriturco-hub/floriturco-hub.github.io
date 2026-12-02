import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/velcro/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). George de Mestral (Suiza, 1941) y los cadillos de bardana.
export const T = {
  velcro: 0.72, // velcro
  juntas: 1.64, // juntas
  separarlo: 3.56, // separarlo
  ruido: 4.72, // ruido
  final: 6.32, // final
  perro: 7.64, // perro
  pegamento: 9.42, // pegamento
  ganchitos: 11.82, // ganchitos
  lazos: 14.64, // lazos
  presionarlas: 16.52, // presionarlas
  enganchan: 18.00, // enganchan
  aguanta: 19.98, // aguanta
  tantos: 21.52, // tantos
  peso: 23.46, // peso
  tirar: 24.38, // tirar
  doblan: 25.58, // doblan
  cadena: 28.54, // cadena
  paseo2: 30.44, // paseo
  ingeniero: 32.94, // ingeniero
  cazar: 35.22, // cazar
  cadillos: 36.60, // cadillos
  microscopio: 37.52, // microscopio
  copio: 39.42, // copió
  asi: 40.52, // Así
  fin: 41.74, // FIN
};

const GANCHO = "#3A6AD8";
const LAZO = "#E8A040";

// Cinta de ganchos (arriba) y de lazos (abajo); sep = separación en px; suelta = 0..1 desenganche de izquierda a derecha
const Cintas: React.FC<{ readonly sep: number; readonly suelta?: number; readonly zoom?: boolean }> = ({ sep, suelta = 0, zoom = false }) => {
  const n = zoom ? 8 : 16;
  const paso = 840 / n;
  return (
    <g>
      <rect x={120} y={960 - sep / 2 - 80} width={840} height={60} rx={10} fill={GANCHO} />
      <rect x={120} y={960 + sep / 2 + 20} width={840} height={60} rx={10} fill={LAZO} />
      {new Array(n).fill(0).map((_, i) => {
        const x = 120 + paso * (i + 0.5);
        const libre = suelta * n > i ? 1 : 0;
        const dy = libre * 40;
        return (
          <g key={i}>
            <path d={`M ${x} ${960 - sep / 2 - 20} L ${x} ${960 - sep / 2 + 30 - dy} Q ${x} ${960 - sep / 2 + 50 - dy} ${x + paso * 0.25} ${960 - sep / 2 + 40 - dy}`} stroke="#8AB0FF" strokeWidth={zoom ? 10 : 6} fill="none" strokeLinecap="round" />
            <ellipse cx={x + paso * 0.15} cy={960 + sep / 2 + 10} rx={paso * 0.3} ry={zoom ? 30 : 18} fill="none" stroke="#F8C878" strokeWidth={zoom ? 8 : 5} />
          </g>
        );
      })}
    </g>
  );
};

const Cadillo: React.FC<{ readonly x: number; readonly y: number; readonly r?: number }> = ({ x, y, r = 30 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#8A6A3A" />
    {new Array(12).fill(0).map((_, i) => {
      const a = (i * Math.PI * 2) / 12;
      return <path key={i} d={`M ${Math.cos(a) * r} ${Math.sin(a) * r} L ${Math.cos(a) * r * 1.5} ${Math.sin(a) * r * 1.5} q ${Math.cos(a + 1.5) * 6} ${Math.sin(a + 1.5) * 6} ${Math.cos(a + 2.5) * 8} ${Math.sin(a + 2.5) * 8}`} stroke="#6A4A20" strokeWidth={4} fill="none" />;
    })}
  </g>
);

const Perro: React.FC<{ readonly x: number; readonly y: number; readonly t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={0} rx={160} ry={80} fill="#C8925A" />
    <circle cx={160} cy={-60} r={60} fill="#C8925A" />
    <ellipse cx={190} cy={-110} rx={24} ry={40} fill="#8A5A2A" transform="rotate(20 190 -110)" />
    <circle cx={180} cy={-70} r={8} fill="#1A1A1A" />
    <ellipse cx={220} cy={-46} rx={14} ry={10} fill="#1A1A1A" />
    {[-100, -40, 40, 100].map((dx, i) => (
      <rect key={dx} x={dx - 14} y={50} width={28} height={90 + 8 * Math.sin(t * 8 + i)} rx={12} fill="#B8824A" />
    ))}
    <path d={`M -150 -20 Q -220 ${-80 + 20 * Math.sin(t * 10)} -240 -60`} stroke="#C8925A" strokeWidth={20} fill="none" strokeLinecap="round" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Cintas sep={40 + 30 * Math.sin(t * 2)} />
    <Texto x={540} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo se pega el velcro?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.juntas], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={GANCHO} />
    </>
  );
};

// B. Lo juntas, se pega; al separarlo, ese ruido + bucle abierto (el perro)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sep = interpolate(t, [T.juntas, T.juntas + 0.5, T.separarlo, T.separarlo + 0.8], [120, 0, 0, 160], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.juntas, T.pegamento], [1, 1.05])}>
        <Cintas sep={sep} />
        <Texto x={540} y={1300} size={70} color={C.yellow} op={aparece(t, T.ruido)}>
          ¡rrrrip!
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.pegamento} texto="el paseo con un perro que lo inspiró: al final" />
      </Lienzo>
    </>
  );
};

// C. No lleva pegamento: ganchitos rígidos en una cinta y lazos blandos en la otra
export const Partes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pegamento, T.presionarlas], [1, 1.05])}>
        <g opacity={1 - aparece(t, T.ganchitos - 0.3)}>
          <path d="M 480 820 L 600 820 L 620 1100 L 460 1100 Z" fill="#E9EEF5" />
          <rect x={500} y={760} width={80} height={60} rx={10} fill={C.orange} />
          <Cruz x={540} y={960} s={80} op={aparece(t, T.pegamento)} />
        </g>
        <g opacity={aparece(t, T.ganchitos - 0.3)}>
          <Cintas sep={200} zoom />
        </g>
        <Texto x={540} y={680} size={40} color="#8AB0FF" op={aparece(t, T.ganchitos)}>
          ganchitos rígidos
        </Texto>
        <Texto x={540} y={1300} size={40} color="#F8C878" op={aparece(t, T.lazos)}>
          lazos blandos
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Al presionar, los ganchos se enganchan; cada uno aguanta poco, pero juntos sostienen mucho peso
export const Enganchan: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sep = interpolate(t, [T.presionarlas, T.enganchan + 0.3], [200, 0], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.presionarlas, T.tirar], [1, 1.05])}>
        <Cintas sep={sep} zoom />
        <g opacity={aparece(t, T.peso - 0.3)}>
          <line x1={540} y1={1060} x2={540} y2={1220} stroke={C.white} strokeWidth={6} />
          <path d="M 440 1220 L 640 1220 L 680 1400 L 400 1400 Z" fill="#5A6070" />
          <Texto x={540} y={1340} size={44} color={C.white}>
            kg
          </Texto>
        </g>
        <Texto x={540} y={700} size={36} color={C.white} op={aparece(t, T.aguanta)}>
          cada gancho aguanta muy poco...
        </Texto>
        <Texto x={540} y={760} size={36} color={C.yellow} op={aparece(t, T.tantos)}>
          ...pero son miles
        </Texto>
      </Lienzo>
    </>
  );
};

// E. Al tirar, los ganchos se doblan y se sueltan uno a uno: el desenganche en cadena hace el ruido
export const Ruido: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const suelta = interpolate(t, [T.doblan - 0.2, T.cadena + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.tirar, T.paseo2], [1, 1.05])}>
        <Cintas sep={40 * suelta} suelta={suelta} zoom />
        <Texto x={540} y={700} size={40} color={C.white} op={aparece(t, T.doblan)}>
          se sueltan uno a uno
        </Texto>
        <Texto x={540} y={1300} size={60} color={C.yellow} op={aparece(t, T.cadena)}>
          ¡rrrrip!
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.cadena} x={540} y={960} n={20} semilla="vc" velocidad={260} gravedad={0} vida={0.6} duracion={0.6} colores={[C.yellow, "#FFFFFF"]} />
    </>
  );
};

// F. 1941: George de Mestral volvió de cazar con su perro lleno de cadillos; los vio al microscopio y copió la idea
export const Paseo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const micro = aparece(t, T.microscopio);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.paseo2, T.asi], [1, 1.06])}>
        <Cifra x={540} y={720} texto="1941" sub="George de Mestral, ingeniero suizo" op={aparece(t, T.ingeniero - 0.2)} color={C.yellow} w={700} />
        <g opacity={aparece(t, T.cazar - 0.3) * (1 - micro)}>
          <Perro x={480} y={1120} t={t} />
          {new Array(6).fill(0).map((_, i) => (
            <g key={i} opacity={aparece(t, T.cadillos)}>
              <Cadillo x={380 + random(`cd${i}`) * 220} y={1080 + random(`ce${i}`) * 60} r={18} />
            </g>
          ))}
        </g>
        <g opacity={micro}>
          <circle cx={540} cy={1130} r={260} fill="#1A1A2A" stroke={C.cyan} strokeWidth={10} />
          <Cadillo x={540} y={1130} r={110} />
        </g>
        <Texto x={540} y={1460} size={38} color={C.cyan} op={aparece(t, T.copio)}>
          ¡ganchitos! y copió la idea
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.copio} x={760} y={980} tam={90} color={C.cyan} />
      <Onda t={t} d={T.microscopio} x={540} y={1130} r={300} color={C.cyan} />
    </>
  );
};

// G. Cierre: así se pega el velcro (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
