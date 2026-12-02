import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Persona, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/vainilla/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Edmond Albius, isla de la Reunión, 1841.
export const T = {
  tanto: 1.18, // tanto
  especia: 2.24, // especia
  azafran: 3.46, // del
  final: 4.64, // final
  nino: 5.56, // niño
  orquidea: 9.52, // orquídea
  mexico: 10.52, // México
  abejas: 12.48, // abejas
  llevaron: 14.34, // llevaron
  florecia: 15.94, // florecía
  vainas: 17.80, // vainas
  isla: 20.74, // isla
  edmond: 21.94, // Edmond
  esclavizado: 23.40, // esclavizado
  polinizar: 25.88, // polinizar
  varita: 27.86, // varita
  todavia: 28.72, // Todavía
  dia: 32.72, // día
  curan: 34.80, // curan
  eso: 36.48, // eso
  fin: 37.86, // FIN
};

const VAINA = "#3A2418";

const Vainas: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-40, -10, 20, 50].map((dx, i) => (
      <path key={dx} d={`M ${dx - 120} ${-20 + i * 14} Q ${dx} ${-60 + i * 10} ${dx + 140} ${-10 + i * 12}`} stroke={VAINA} strokeWidth={22} fill="none" strokeLinecap="round" />
    ))}
    <rect x={-40} y={-50} width={30} height={80} rx={6} fill="#C8A060" transform="rotate(-10)" />
  </g>
);

// Flor de orquídea de la vainilla (amarillo verdoso)
const Flor: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly abierta?: number }> = ({ x, y, s = 1, abierta = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 72, 144, 216, 288].map((a) => (
      <ellipse key={a} cx={0} cy={-60 * abierta} rx={26} ry={60 * abierta} fill="#E8E8A0" transform={`rotate(${a})`} />
    ))}
    <ellipse cx={0} cy={10} rx={34} ry={44} fill="#F2D86A" />
    <circle cx={0} cy={0} r={12} fill="#C8A040" />
  </g>
);

const Abeja: React.FC<{ readonly x: number; readonly y: number; readonly t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={-6} cy={-10} rx={12} ry={7} fill="#DFF4FF" opacity={0.6 + 0.3 * Math.sin(t * 40)} />
    <ellipse cx={6} cy={-10} rx={12} ry={7} fill="#DFF4FF" opacity={0.6 + 0.3 * Math.cos(t * 40)} />
    <ellipse cx={0} cy={0} rx={14} ry={9} fill="#2A2418" />
    <rect x={-4} y={-8} width={4} height={16} fill="#F2C230" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Vainas x={540} y={1080} s={1.6} />
    <Texto x={540} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
    <Texto x={540} y={1340} size={70} color={C.yellow} op={0.6 + 0.4 * Math.sin(t * 3)}>
      $$$
    </Texto>
  </>
);

// A. Gancho: ¿por qué la vainilla cuesta tanto?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.especia], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#F2D86A" />
    </>
  );
};

// B. La especia más cara después del azafrán + bucle abierto (el niño de 12 años)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.especia, T.orquidea], [1, 1.05])}>
        <g opacity={aparece(t, T.azafran)}>
          <rect x={140} y={760} width={800} height={110} rx={20} fill={C.card} />
          <Texto x={190} y={835} size={48} color={C.white} anchor="start">
            1. azafrán
          </Texto>
        </g>
        <g opacity={aparece(t, T.especia)}>
          <rect x={140} y={900} width={800} height={110} rx={20} fill={C.card} stroke={C.yellow} strokeWidth={4} />
          <Texto x={190} y={975} size={48} color={C.yellow} anchor="start">
            2. vainilla
          </Texto>
        </g>
        <Vainas x={540} y={1230} s={1} />
        <BucleAbierto t={t} d={T.final} hasta={T.orquidea} texto="el niño de 12 años: al final" />
      </Lienzo>
    </>
  );
};

// C. Es una orquídea de México, polinizada por pequeñas abejas de la región
export const Orquidea: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.orquidea, T.llevaron], [1, 1.05])}>
        <path d="M 200 1450 C 300 1200 500 1300 540 1050 C 580 850 800 900 880 700" stroke="#3D7A3A" strokeWidth={20} fill="none" />
        <Flor x={540} y={1000} s={1.6} abierta={aparece(t, T.orquidea)} />
        <Texto x={540} y={620} size={48} color="#F2D86A" op={aparece(t, T.orquidea)}>
          una orquídea
        </Texto>
        <Texto x={540} y={690} size={36} color={C.white} op={aparece(t, T.mexico)}>
          de México
        </Texto>
        <g opacity={aparece(t, T.abejas)}>
          <Abeja x={540 + 120 * Math.cos(t * 2)} y={960 + 60 * Math.sin(t * 3)} t={t} />
        </g>
      </Lienzo>
    </>
  );
};

// D. En otros países florecía, pero casi nunca daba vainas
export const SinVainas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = interpolate(t, [T.llevaron, T.florecia], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.llevaron, T.isla], [1, 1.05])}>
        <rect x={-60} y={1100} width={1200} height={420} fill="#1A4A7A" />
        <g transform={`translate(${200 + 600 * p} ${1090 + 8 * Math.sin(t * 3)})`}>
          <path d="M -90 0 L 90 0 L 60 50 L -60 50 Z" fill="#7A5030" />
          <rect x={-4} y={-140} width={8} height={140} fill="#5A3A20" />
          <path d="M 4 -130 L 80 -60 L 4 -40 Z" fill="#F2F2F2" />
        </g>
        <g opacity={aparece(t, T.florecia)}>
          {[260, 540, 820].map((x) => (
            <Flor key={x} x={x} y={820} s={0.8} />
          ))}
          <Texto x={540} y={680} size={40} color="#F2D86A">
            florecía...
          </Texto>
        </g>
        <g opacity={aparece(t, T.vainas)}>
          <path d="M 400 960 Q 540 920 680 960" stroke={VAINA} strokeWidth={22} fill="none" strokeLinecap="round" />
          <Cruz x={540} y={950} s={70} />
          <Texto x={540} y={1060} size={38} color={C.red}>
            ...pero sin vainas
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// E. 1841, isla de la Reunión: Edmond Albius, niño esclavizado de 12 años, poliniza a mano con una varita
export const Albius: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const vara = interpolate(t, [T.polinizar, T.varita + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.isla, T.todavia], [1, 1.05])}>
        <Cifra x={540} y={680} texto="1841" sub="isla de la Reunión" op={aparece(t, T.isla - 0.2)} color={C.yellow} w={480} />
        <Persona x={320} y={1320} s={0.9} color="#8A6A4A" op={aparece(t, T.edmond)} />
        <Texto x={320} y={1420} size={34} color={C.white} op={aparece(t, T.edmond)}>
          Edmond Albius, 12 años
        </Texto>
        <Flor x={760} y={1020} s={1.4} />
        <line x1={420} y1={1150} x2={420 + 300 * vara} y2={1150 - 130 * vara} stroke="#C8A060" strokeWidth={8} strokeLinecap="round" opacity={aparece(t, T.polinizar)} />
        <Texto x={760} y={1250} size={36} color="#F2D86A" op={aparece(t, T.varita)}>
          a mano, con una varita
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.varita + 0.6} x={760} y={1010} tam={100} color="#F2D86A" />
      <Particulas t={t} d={T.varita + 0.6} x={760} y={1010} n={30} semilla="pol" velocidad={260} gravedad={100} vida={0.8} duracion={0.2} colores={["#F2D86A", "#FFFFFF"]} />
    </>
  );
};

// F. Todavía flor por flor; cada flor se abre un solo día; las vainas se curan durante meses
export const Hoy: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.todavia, T.eso], [1, 1.05])}>
        <Texto x={540} y={620} size={44} color={C.white} op={aparece(t, T.todavia)}>
          todavía, flor por flor
        </Texto>
        {[0, 1, 2, 3].map((i) => (
          <g key={i} opacity={aparece(t, T.todavia + 0.3 + i * 0.2)}>
            <Flor x={180 + i * 240} y={820} s={0.6} />
          </g>
        ))}
        <Reloj x={300} y={1150} r={110} frac={(t * 0.5) % 1} op={aparece(t, T.dia)} color={C.yellow} />
        <Texto x={300} y={1320} size={34} color={C.yellow} op={aparece(t, T.dia)}>
          abierta 1 día
        </Texto>
        <g opacity={aparece(t, T.curan)}>
          <Vainas x={780} y={1150} s={0.8} />
          <Tarjeta x={620} y={1240} w={320} h={90}>
            <Texto x={780} y={1300} size={36} color={C.cyan}>
              meses curándose
            </Texto>
          </Tarjeta>
        </g>
      </Lienzo>
      <Onda t={t} d={T.curan} x={780} y={1150} r={200} color={C.cyan} />
    </>
  );
};

// G. Cierre: por eso la vainilla cuesta tanto (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
