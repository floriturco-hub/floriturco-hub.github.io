import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/gallinamike/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Mike, Fruita (Colorado), sept. 1945 - marzo 1947. El corte respetó la yugular y un coágulo
// evitó la hemorragia; quedó el tronco encefálico. Lo alimentaban con cuentagotas; murió atragantado en un motel de Phoenix.
export const T = {
  cuarenta: 2.69, // cuarenta
  final: 7.05, // final
  mike: 9.74, // Mike
  colorado: 11.35, // Colorado
  corto: 12.87, // cortó
  vena: 15.64, // vena
  coagulo: 16.80, // coágulo
  cerebro: 20.14, // cerebro
  respiracion: 22.04, // respiración
  caminando: 25.67, // caminando
  gotero: 28.58, // gotero
  yp: 30.45, // ¿Y
  atraganto: 32.44, // atragantó
  jeringa: 34.69, // jeringa
  eso: 36.69, // eso
  fin: 38.84, // FIN
};

const GRANJA = "#E8D8A8";

// Gallina; `cabeza` 0..1 muestra la cabeza; `pica` animación de picoteo
const Gallina: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly cabeza?: number; readonly pica?: number }> = ({ x, y, s = 1, cabeza = 0, pica = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 160 -40 Q 240 -140 200 20 Z" fill="#F0ECE0" />
    <ellipse cx={0} cy={0} rx={170} ry={120} fill="#F8F4EC" />
    <path d="M -40 -20 Q 40 -60 100 0 Q 40 30 -40 -20 Z" fill="#E0D8C8" />
    <path d={`M -120 -80 L ${-130 + pica * 20} -150`} stroke="#F8F4EC" strokeWidth={60} strokeLinecap="round" />
    <circle cx={-130 + pica * 20} cy={-160} r={14} fill="#C83A3A" opacity={1 - cabeza} />
    <g opacity={cabeza} transform={`translate(${-130 + pica * 20} -190)`}>
      <circle cx={0} cy={0} r={56} fill="#F8F4EC" />
      <path d="M -20 -50 Q -10 -90 0 -56 Q 10 -90 20 -50 Z" fill="#E83A3A" />
      <circle cx={-14} cy={-6} r={8} fill="#1A1A1A" />
      <path d="M -50 0 L -90 12 L -50 20 Z" fill={C.orange} />
    </g>
    <path d="M -40 110 L -40 190 M 40 110 L 40 190" stroke={C.orange} strokeWidth={12} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={GRANJA} />
    <rect x={-60} y={1300} width={1200} height={220} fill="#8AA85A" />
    <Gallina x={540 + 30 * Math.sin(t)} y={1120} s={1.3} pica={Math.abs(Math.sin(t * 3))} />
    <Texto x={860} y={760} size={120} color={C.red} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo vivió sin cabeza?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.cuarenta], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. 1945: 18 meses sin cabeza + bucle abierto (cómo murió)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.cuarenta, T.mike], [1, 1.05])}>
      <Inicio t={t} q={0} />
      <Tarjeta x={190} y={620} w={700} h={110} op={aparece(t, T.cuarenta)}>
        <Texto x={540} y={694} size={48} color={C.red}>
          1945 · 18 meses
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.mike} texto="cómo murió de verdad: al final" />
    </Lienzo>
  );
};

// C. Mike, Colorado: el hacha no tocó la vena principal y un coágulo evitó que se desangrara
export const Corte: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mike, T.cerebro], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={GRANJA} />
        {t < T.vena ? (
          <g>
            <Gallina x={540} y={1160} s={1.1} cabeza={t < T.corto + 0.3 ? 1 : 0} />
            <g opacity={aparece(t, T.corto - 0.6)} transform={`rotate(${interpolate(t, [T.corto - 0.3, T.corto + 0.2], [-40, 20], clamp)} 760 760)`}>
              <rect x={740} y={760} width={30} height={260} fill="#7A4A2A" />
              <path d="M 720 760 L 860 740 L 860 840 L 720 820 Z" fill="#A8A8B0" />
            </g>
          </g>
        ) : (
          <g transform="translate(540 1060)">
            <rect x={-120} y={-260} width={240} height={520} rx={110} fill="#F8F4EC" />
            <rect x={-40} y={-260} width={30} height={520} fill="#C83A3A" />
            <Visto x={140} y={-100} s={50} op={aparece(t, T.vena)} />
            <circle cx={-25} cy={-250} r={36} fill="#7A1A1A" opacity={aparece(t, T.coagulo)} />
          </g>
        )}
        <Texto x={540} y={650} size={44} color="#2A2A1A" op={aparece(t, T.mike)}>
          {t < T.corto ? "Mike, granja de Colorado" : t < T.vena ? "le cortaron la cabeza..." : t < T.coagulo ? "el hacha no tocó la vena" : "un coágulo la tapó"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.coagulo} x={515} y={810} tam={110} color={C.red} />
    </>
  );
};

// D. Quedó la base del cerebro (respiración, corazón, reflejos): seguía caminando; lo alimentaban con gotero
export const Cerebro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cerebro, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={t < T.caminando ? "#2A2238" : GRANJA} />
        {t < T.caminando ? (
          <g>
            <path d="M 340 1100 Q 340 860 540 860 Q 740 860 740 1060 Q 700 1120 600 1100 Z" fill="#E8A8B8" opacity={0.35} />
            <path d="M 560 1100 Q 640 1080 640 1180 L 600 1340 L 540 1340 Z" fill="#E85A7A" opacity={aparece(t, T.cerebro)} />
            {["respiración", "corazón", "reflejos"].map((s, i) => (
              <Texto key={s} x={860} y={1000 + i * 90} size={40} color={C.cyan} op={aparece(t, T.respiracion + i * 0.6)}>
                {s}
              </Texto>
            ))}
          </g>
        ) : (
          <g>
            <rect x={-60} y={1300} width={1200} height={220} fill="#8AA85A" />
            <Gallina x={interpolate(t, [T.caminando, T.yp], [380, 640], clamp)} y={1120} s={1.1} pica={Math.abs(Math.sin(t * 3))} />
            <g opacity={aparece(t, T.gotero)}>
              <rect x={800} y={760} width={40} height={180} rx={10} fill="#C8E8F0" stroke="#5A7A8A" strokeWidth={4} />
              <circle cx={820} cy={720} r={30} fill="#C83A3A" />
            </g>
          </g>
        )}
        <Texto x={540} y={650} size={44} color={t < T.caminando ? C.white : "#2A2A1A"} op={aparece(t, T.cerebro)}>
          {t < T.respiracion ? "quedó la base del cerebro" : t < T.caminando ? "controla lo básico" : t < T.gotero ? "seguía caminando" : "comía con un gotero"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.cerebro} x={590} y={1200} tam={110} color={C.cyan} />
    </>
  );
};

// E. ¿Y cómo murió? Se atragantó y habían olvidado la jeringa para limpiarle el cuello
export const Muerte: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#141A2E" />
        <circle cx={860} cy={760} r={60} fill="#E8E8D0" />
        <Gallina x={460} y={1180} s={1.1} />
        <g opacity={aparece(t, T.jeringa)} transform="translate(780 1080) rotate(-20)">
          <rect x={0} y={0} width={220} height={50} rx={10} fill="#E8F0F8" stroke="#5A7A8A" strokeWidth={4} />
          <rect x={220} y={18} width={60} height={14} fill="#8A8A9A" />
          <path d="M -10 -20 L 300 80" stroke={C.red} strokeWidth={14} />
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.atraganto ? "¿y cómo murió?" : t < T.jeringa ? "se atragantó de noche" : "olvidaron la jeringa"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.atraganto} x={330} y={1000} r={240} color={C.red} />
    </>
  );
};

// F. Cierre: por eso esta gallina vivió sin cabeza (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
