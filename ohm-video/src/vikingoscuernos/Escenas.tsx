import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cruz, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/vikingoscuernos/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). El casco de Gjermundbu (Noruega, s. X) es el único casi completo: redondo, de hierro, con
// gafas protectoras. Los cuernos vienen del vestuario de Carl Emil Doepler para «El anillo del nibelungo» (Bayreuth, 1876).
export const T = {
  imaginas: 2.11, // imaginas
  final: 5.67, // final
  arqueologos: 8.29, // arqueólogos
  ninguno: 11.49, // ninguno
  redondo: 14.11, // redondo
  ojos: 16.58, // ojos
  estorbo: 19.16, // estorbo
  agarrarlos: 20.80, // agarrarlos
  caro: 24.69, // caro
  cuero: 26.98, // cuero
  yp: 28.39, // ¿Y
  setenta: 30.84, // setenta
  wagner: 32.44, // Wagner
  vestuario: 33.82, // vestuario
  eso: 36.73, // eso
  fin: 38.98, // FIN
};

const FONDO = "#22283A";
const HIERRO = "#8A8E98";

// Cabeza de vikingo con casco; `cuernos` 0..1, `gafas` protección de ojos
const Vikingo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly cuernos?: number; readonly gafas?: number; readonly gorro?: boolean }> = ({ x, y, s = 1, cuernos = 0, gafas = 0, gorro = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={0} r={120} fill="#F0C8A0" />
    <path d="M -120 20 Q -130 200 0 230 Q 130 200 120 20 Q 60 80 0 70 Q -60 80 -120 20 Z" fill="#C87A3A" />
    <circle cx={-44} cy={-10} r={12} fill="#1A1A1A" />
    <circle cx={44} cy={-10} r={12} fill="#1A1A1A" />
    {gorro ? (
      <path d="M -126 -20 Q -120 -150 0 -150 Q 120 -150 126 -20 Z" fill="#7A5A3A" />
    ) : (
      <path d="M -126 -20 Q -120 -170 0 -170 Q 120 -170 126 -20 Z" fill={HIERRO} stroke="#5A5E68" strokeWidth={6} />
    )}
    {gafas > 0 && (
      <g opacity={gafas}>
        <path d="M -100 -30 Q -44 -50 -10 -30 L -10 20 L 10 20 L 10 -30 Q 44 -50 100 -30 L 90 10 Q 44 -10 20 10 L -20 10 Q -44 -10 -90 10 Z" fill="none" stroke="#5A5E68" strokeWidth={10} />
      </g>
    )}
    {cuernos > 0 && (
      <g opacity={cuernos}>
        <path d="M -110 -90 Q -230 -120 -220 -260 Q -170 -150 -90 -130 Z" fill="#F0E8D0" stroke="#B8A888" strokeWidth={5} />
        <path d="M 110 -90 Q 230 -120 220 -260 Q 170 -150 90 -130 Z" fill="#F0E8D0" stroke="#B8A888" strokeWidth={5} />
      </g>
    )}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Vikingo x={540} y={1100 + 10 * Math.sin(t * 2)} s={1.5} cuernos={1} />
    <Texto x={880} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿los vikingos usaban cuernos?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.imaginas], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Los imaginas con cascos de cuernos + bucle abierto (de dónde salieron)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.imaginas, T.arqueologos], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      {[260, 540, 820].map((x, i) => (
        <Vikingo key={x} x={x} y={1120} s={0.8} cuernos={aparece(t, T.imaginas + i * 0.3)} />
      ))}
      <BucleAbierto t={t} d={T.final} hasta={T.arqueologos} texto="de dónde salieron los cuernos: al final" />
    </Lienzo>
  );
};

// C. Los arqueólogos: muy pocos cascos y ninguno con cuernos; el más completo es redondo, de hierro, con protección para los ojos
export const Casco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.arqueologos, T.estorbo], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={t < T.redondo ? "#5A4A3A" : FONDO} />
        {t < T.redondo ? (
          <g>
            <rect x={-60} y={1200} width={1200} height={320} fill="#3A2E22" />
            <path d="M 380 1200 Q 390 1060 540 1060 Q 690 1060 700 1200 Z" fill={HIERRO} opacity={aparece(t, T.arqueologos)} />
            <Cruz x={540} y={900} s={60} op={aparece(t, T.ninguno)} />
          </g>
        ) : (
          <Vikingo x={540} y={1120} s={1.4} gafas={aparece(t, T.ojos - 0.4)} />
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.arqueologos)}>
          {t < T.ninguno ? "muy pocos cascos vikingos" : t < T.redondo ? "ninguno tiene cuernos" : t < T.ojos - 0.4 ? "redondo y de hierro" : "con protección para los ojos"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.ninguno} x={540} y={900} tam={120} color={C.red} />
    </>
  );
};

// D. En una pelea los cuernos serían un estorbo (el enemigo podría agarrarlos); el hierro era caro: gorros de cuero
export const Pelea: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const tira = interpolate(t, [T.agarrarlos, T.agarrarlos + 0.8], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.estorbo, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.caro ? (
          <g>
            <Vikingo x={420 + 60 * tira} y={1120} s={1.1} cuernos={1} />
            <g opacity={aparece(t, T.agarrarlos - 0.4)}>
              <path d={`M 900 1100 L ${720 + 40 * tira} ${880}`} stroke="#F0C8A0" strokeWidth={40} strokeLinecap="round" />
            </g>
          </g>
        ) : (
          <g>
            <Tarjeta x={190} y={800} w={700} h={110} op={aparece(t, T.caro)}>
              <Texto x={540} y={874} size={48} color={C.yellow}>
                el hierro era caro
              </Texto>
            </Tarjeta>
            <Vikingo x={360} y={1200} s={0.8} gorro />
            <Vikingo x={720} y={1200} s={0.8} gorro={false} />
            <Texto x={360} y={1460} size={34} color={C.orange} op={aparece(t, T.cuero)}>
              gorro de cuero
            </Texto>
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.estorbo)}>
          {t < T.agarrarlos ? "en una pelea: un estorbo" : t < T.caro ? "el enemigo podría agarrarlos" : "muchos ni tenían casco"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.agarrarlos} x={720} y={900} tam={110} color={C.red} />
    </>
  );
};

// E. ¿Y los cuernos? 1876, una ópera de Wagner: el diseñador de vestuario les puso cuernos
export const Opera: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#2A1218" />
        <rect x={-60} y={1300} width={1200} height={220} fill="#5A3A22" />
        <path d="M -60 560 L 160 560 Q 120 1000 180 1300 L -60 1300 Z" fill="#8A1A2A" />
        <path d="M 1140 560 L 920 560 Q 960 1000 900 1300 L 1140 1300 Z" fill="#8A1A2A" />
        <Vikingo x={540} y={1060} s={1.2} cuernos={aparece(t, T.vestuario + 0.6)} />
        <Persona x={780} y={1300} s={1.1} color="#3A3A5A" op={aparece(t, T.vestuario)} />
        <Tarjeta x={340} y={640} w={400} h={110} op={aparece(t, T.setenta - 0.4)}>
          <Texto x={540} y={714} size={56} color={C.yellow}>
            1876
          </Texto>
        </Tarjeta>
        <Texto x={540} y={1440} size={40} color={C.white} op={aparece(t, T.wagner)}>
          {t < T.vestuario ? "una ópera de Wagner" : "el vestuario les puso cuernos"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.vestuario + 0.6} x={540} y={960} r={300} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso crees que los vikingos usaban cuernos (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
