import { interpolate } from "remotion";
import { Destello, Onda, Particulas, sacudida } from "../components/Efectos";
import { BucleAbierto, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/phineasgage/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Cavendish (Vermont), 13 sep 1848: barra de atacar de 1,1 m y 6 kg; entró bajo el pómulo izquierdo
// y salió por la coronilla. Dr. John Harlow describió el cambio de carácter. Cráneo y barra en el Warren Anatomical Museum (Harvard).
export const T = {
  ochocientos: 2.11, // ochocientos
  atraveso: 4.51, // atravesó
  final: 6.98, // final
  construia: 9.09, // Construía
  polvora: 12.36, // pólvora
  metro: 14.91, // metro
  mejilla: 17.02, // mejilla
  arriba: 18.69, // arriba
  hablando: 21.82, // hablando
  personalidad: 23.78, // personalidad
  lobulo: 28.95, // lóbulo
  yp: 31.34, // ¿Y
  llevo: 32.33, // llevó
  museo: 36.00, // museo
  eso: 37.31, // eso
  fin: 39.56, // FIN
};

const FONDO = "#262230";

// Cráneo de perfil (mirando a la derecha) con la barra; `barra` 0..1 avance; `lobulo` resalta el lóbulo frontal
const Craneo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly barra?: number; readonly lobulo?: number }> = ({ x, y, s = 1, barra = 1, lobulo = 0 }) => {
  const x0 = 120;
  const y0 = 140;
  const x1 = -10;
  const y1 = -330;
  const bx = x0 + (x1 - x0) * barra;
  const by = y0 + (y1 - y0) * barra;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -170 40 Q -200 -200 0 -230 Q 180 -230 190 -60 Q 200 40 160 80 L 160 160 Q 100 200 40 180 L 20 120 Q -120 140 -170 40 Z" fill="#E8E0D0" stroke="#B8B0A0" strokeWidth={6} />
      <path d="M 20 -200 Q 150 -200 170 -60 Q 100 -40 40 -80 Q 10 -140 20 -200 Z" fill={C.red} opacity={0.5 * lobulo} />
      <ellipse cx={110} cy={-20} rx={36} ry={30} fill="#3A3440" />
      <path d="M 160 60 L 190 80 L 160 100" fill="#3A3440" />
      {barra > 0 && <line x1={x0} y1={y0} x2={bx} y2={by} stroke="#5A5A60" strokeWidth={22} strokeLinecap="round" />}
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Craneo x={460} y={1180} s={1.25} />
    <Texto x={860} y={780} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo sobrevivió a esto?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.ochocientos], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. 1848: una barra de hierro atravesó el cráneo de Phineas Gage + bucle abierto (qué hizo con esa barra)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.ochocientos, T.construia], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Craneo x={500} y={1180} s={1.2} barra={interpolate(t, [T.atraveso - 0.2, T.atraveso + 0.4], [0, 1], clamp)} />
      <Texto x={540} y={650} size={56} color={C.white} op={aparece(t, T.ochocientos)}>
        1848 · Phineas Gage
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.construia} texto="qué hizo con esa barra: al final" />
    </Lienzo>
  );
};

// C. Construía vías de tren; la pólvora estalló y disparó una barra de >1 m y 6 kg: entró por la mejilla y salió por arriba
export const Accidente: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const dx = sacudida(t, T.polvora, 18, 0.6).dx;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.construia, T.hablando], [1, 1.05])}>
        <g transform={`translate(${dx} 0)`}>
          <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
          {t < T.mejilla ? (
            <g>
              <rect x={-60} y={1300} width={1200} height={220} fill="#5A4A3A" />
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <rect key={i} x={40 + i * 180} y={1320} width={120} height={30} fill="#7A5A3A" />
              ))}
              <rect x={-60} y={1300} width={1200} height={14} fill="#8A8A90" />
              <line x1={540} y1={1300} x2={interpolate(t, [T.polvora, T.polvora + 0.6], [540, 600], clamp)} y2={interpolate(t, [T.polvora, T.polvora + 0.6], [1180, 700], clamp)} stroke="#5A5A60" strokeWidth={22} strokeLinecap="round" />
              <Texto x={540} y={1460} size={44} color={C.yellow} op={aparece(t, T.metro)}>
                +1 m · 6 kg
              </Texto>
            </g>
          ) : (
            <Craneo x={500} y={1180} s={1.2} barra={interpolate(t, [T.mejilla, T.arriba + 0.4], [0.15, 1], clamp)} />
          )}
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.construia)}>
          {t < T.polvora ? "construía vías de tren" : t < T.metro ? "la pólvora estalló" : t < T.mejilla ? "disparó una barra de hierro" : t < T.arriba ? "entró por la mejilla..." : "...y salió por arriba"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.polvora} x={540} y={1260} tam={200} color={C.orange} />
      <Particulas t={t} d={T.polvora} x={540} y={1260} colores={[C.orange, C.yellow]} />
    </>
  );
};

// D. Minutos después hablaba; sobrevivió pero cambió su personalidad: dañó el lóbulo frontal, que controla la conducta
export const Cambio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.hablando, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.lobulo ? (
          <g>
            <Emoji x={360} y={1080} s={220}>
              {t < T.personalidad ? "🙂" : "😠"}
            </Emoji>
            {t < T.personalidad ? (
              <Emoji x={720} y={900} s={110}>
                💬
              </Emoji>
            ) : (
              <g>
                <Emoji x={760} y={1080} s={120} op={aparece(t, T.personalidad + 1.3)}>
                  🧑‍🤝‍🧑
                </Emoji>
                <Texto x={760} y={1240} size={38} color={C.grey} op={aparece(t, T.personalidad + 1.6)}>
                  «ya no es él»
                </Texto>
              </g>
            )}
          </g>
        ) : (
          <Craneo x={500} y={1180} s={1.2} lobulo={aparece(t, T.lobulo)} />
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.hablando)}>
          {t < T.personalidad ? "minutos después, hablaba" : t < T.lobulo ? "pero su personalidad cambió" : "dañó el lóbulo frontal: la conducta"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.lobulo} x={600} y={1020} r={220} color={C.red} />
    </>
  );
};

// E. ¿Y la barra? La llevó consigo hasta su muerte; hoy, cráneo y barra están en un museo de Harvard
export const Barra: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.museo - 1.6 ? (
          <g>
            <Emoji x={420} y={1080} s={240} op={aparece(t, T.llevo - 0.3)}>
              🧍
            </Emoji>
            <line x1={560} y1={880} x2={600} y2={1300} stroke="#5A5A60" strokeWidth={18} strokeLinecap="round" opacity={aparece(t, T.llevo)} />
          </g>
        ) : (
          <g>
            <rect x={200} y={820} width={680} height={520} rx={16} fill="#3A3448" stroke={C.grey} strokeWidth={6} />
            <Craneo x={460} y={1180} s={0.8} barra={0} />
            <line x1={720} y1={880} x2={760} y2={1300} stroke="#5A5A60" strokeWidth={18} strokeLinecap="round" />
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.llevo ? "¿y la barra?" : t < T.museo - 1.6 ? "la llevó consigo hasta su muerte" : "hoy está en un museo"}
        </Texto>
        <Tarjeta x={290} y={1390} w={500} h={100} op={aparece(t, T.museo)}>
          <Texto x={540} y={1456} size={46} color={C.yellow}>
            🏛️ Harvard
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.museo} x={540} y={1080} tam={130} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso sobrevivió a una barra en la cabeza (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
