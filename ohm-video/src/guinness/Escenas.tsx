import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/guinness/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Vaso y lata genéricos, sin marcas.
export const T = {
  bajan: 1.02, // bajan
  irlandesa: 2.86, // irlandesa
  caer: 4.52, // caer
  final: 6.30, // final
  bolita: 7.08, // bolita
  suben: 9.56, // suben
  centro: 11.44, // centro
  arriba: 13.74, // arriba
  bajar: 15.78, // bajar
  paredes: 17.98, // paredes
  pequenas: 19.78, // pequeñas
  nitrogeno: 21.10, // nitrógeno
  diminutas: 21.90, // diminutas
  cascada: 23.42, // cascada
  bolita2: 24.52, // bolita
  esfera: 26.38, // esfera
  presion: 28.06, // presión
  abrirla: 28.96, // abrirla
  chorro: 30.02, // chorro
  espuma: 30.94, // espuma
  eso: 32.20, // eso
  fin: 33.68, // FIN
};

const NEGRA = "#2A1610";
const ESPUMA = "#F2E6C8";

// Vaso de cerveza negra con burbujas: centro sube, paredes bajan
const Vaso: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly flechas?: number }> = ({ x, y, s = 1, t, flechas = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -170 -320 L 170 -320 L 130 320 L -130 320 Z" fill={NEGRA} />
    <path d="M -170 -320 L 170 -320 L 166 -250 L -166 -250 Z" fill={ESPUMA} />
    {new Array(46).fill(0).map((_, i) => {
      const borde = i % 2 === 0;
      const lado = i % 4 === 0 ? -1 : 1;
      const u = (t * (borde ? 0.25 : 0.4) + random(`b${i}`)) % 1;
      const yy = borde ? -240 + u * 540 : 300 - u * 540;
      const xx = borde ? lado * (140 - (yy + 320) * 0.06) - lado * random(`x${i}`) * 20 : (random(`c${i}`) - 0.5) * 120;
      return <circle key={i} cx={xx} cy={yy} r={borde ? 3 : 5} fill="#E8D8B0" opacity={0.7} />;
    })}
    {flechas > 0 ? (
      <g opacity={flechas}>
        <Flecha x1={0} y1={200} x2={0} y2={-180} color={C.yellow} grosor={8} />
        <Flecha x1={-120} y1={-180} x2={-110} y2={200} color={C.cyan} grosor={8} />
        <Flecha x1={120} y1={-180} x2={110} y2={200} color={C.cyan} grosor={8} />
      </g>
    ) : null}
    <path d="M -170 -320 L 170 -320 L 130 320 L -130 320 Z" fill="none" stroke="#FFFFFF" strokeWidth={5} opacity={0.4} />
  </g>
);

const Lata: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly corte?: number }> = ({ x, y, s = 1, corte = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-110} y={-200} width={220} height={400} rx={18} fill="#1A1A24" />
    <ellipse cx={0} cy={-200} rx={110} ry={22} fill="#C8CED8" />
    <rect x={-110} y={-60} width={220} height={60} fill={ESPUMA} opacity={0.8} />
    <g opacity={corte}>
      <rect x={-96} y={-180} width={192} height={370} rx={12} fill={NEGRA} />
      <circle cx={0} cy={120} r={50} fill="#E9EEF5" stroke="#8A90A4" strokeWidth={6} />
      <circle cx={0} cy={80} r={6} fill="#2A2F3A" />
    </g>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Vaso x={540} y={1060} s={1.1} t={t} />
    <Texto x={880} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué estas burbujas bajan?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.irlandesa], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={ESPUMA} />
    </>
  );
};

// B. En una cerveza negra irlandesa parecen caer + bucle abierto (la bolita escondida en la lata)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.irlandesa, T.suben], [1, 1.05])}>
        <Vaso x={540} y={1060} s={1.1} t={t} />
        <Flecha x1={880} y1={820} x2={880} y2={1200} color={C.cyan} op={aparece(t, T.caer)} />
        <Texto x={880} y={1260} size={34} color={C.cyan} op={aparece(t, T.caer)}>
          ¿caen?
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.suben} texto="la bolita escondida en la lata: al final" />
      </Lienzo>
    </>
  );
};

// C. Suben por el centro y arrastran la cerveza; esta baja junto a las paredes con las burbujas pequeñas
export const Circulacion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.suben, T.nitrogeno], [1, 1.05])}>
        <Vaso x={540} y={1060} s={1.1} t={t} flechas={aparece(t, T.centro)} />
        <Texto x={540} y={600} size={40} color={C.yellow} op={aparece(t, T.centro)}>
          suben por el centro
        </Texto>
        <Texto x={540} y={1460} size={38} color={C.cyan} op={aparece(t, T.paredes)}>
          y bajan junto a las paredes
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Son de nitrógeno: diminutas, y se ven bajar en cascada
export const Nitrogeno: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.nitrogeno, T.bolita2], [1, 1.05])}>
        <Tarjeta x={290} y={580} w={500} h={110} op={aparece(t, T.nitrogeno - 0.2)}>
          <Texto x={540} y={650} size={50} color={C.cyan}>
            nitrógeno
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.diminutas)}>
          <circle cx={300} cy={950} r={70} fill="none" stroke="#E8D8B0" strokeWidth={6} />
          <Texto x={300} y={1080} size={32} color={C.white}>
            gas de refresco
          </Texto>
          <circle cx={760} cy={950} r={20} fill="none" stroke="#E8D8B0" strokeWidth={6} />
          <Texto x={760} y={1080} size={32} color={C.white}>
            nitrógeno: diminutas
          </Texto>
        </g>
        <Vaso x={540} y={1300} s={0.45} t={t * 1.5} />
        <Texto x={820} y={1300} size={34} color={C.yellow} op={aparece(t, T.cascada)}>
          en cascada
        </Texto>
      </Lienzo>
    </>
  );
};

// E. Dentro de la lata, una esfera con nitrógeno a presión: al abrir, un chorro forma la espuma
export const Widget: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.bolita2, T.eso], [1, 1.05])}>
        <Lata x={540} y={1080} s={1.4} corte={aparece(t, T.esfera - 0.3)} />
        <Texto x={540} y={620} size={40} color={C.white} op={aparece(t, T.esfera)}>
          una esfera de plástico
        </Texto>
        <Texto x={540} y={690} size={34} color={C.cyan} op={aparece(t, T.presion)}>
          con nitrógeno a presión
        </Texto>
        <Particulas t={t} d={T.chorro - 0.2} x={540} y={1240} n={60} semilla="cho" angulo={-90} apertura={30} velocidad={700} gravedad={200} vida={0.8} duracion={0.6} tam={6} colores={[ESPUMA, "#FFFFFF"]} />
        <ellipse cx={540} cy={800} rx={160} ry={50 * aparece(t, T.espuma)} fill={ESPUMA} />
        <Texto x={540} y={1440} size={38} color={ESPUMA} op={aparece(t, T.espuma)}>
          la espuma cremosa
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.abrirla} x={540} y={1170} r={200} color={ESPUMA} />
      <Destello t={t} d={T.abrirla} x={540} y={800} tam={90} color="#FFFFFF" />
    </>
  );
};

// F. Cierre: por eso estas burbujas bajan (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
