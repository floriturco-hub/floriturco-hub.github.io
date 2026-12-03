import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/ardillabellotas/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Almacenamiento disperso (scatter hoarding): ardillas grises entierran miles de bellotas y no
// recuperan una parte; dispersión de robles y nogales. Escondites falsos ante observadores (Steele et al., Animal Behaviour, 2008).
export const T = {
  otono: 2.40, // otoño
  final: 8.36, // final
  memoria: 12.33, // memoria
  olfato: 13.02, // olfato
  todas: 15.64, // todas
  enterradas: 17.38, // enterradas
  profundidad: 20.36, // profundidad
  plantar: 25.45, // plantar
  robles: 27.53, // robles
  yp: 30.40, // ¿Y
  mirando: 33.45, // mirando
  finge: 34.15, // finge
  vacio: 37.27, // vacío
  lleva: 38.11, // lleva
  eso: 39.78, // eso
  fin: 41.82, // FIN
};

const FONDO = "#3A2A1E";
const TIERRA = "#5A3E26";

// Agujeros en el suelo con o sin bellota (vista de corte)
const Agujero: React.FC<{ readonly x: number; readonly y: number; readonly bellota?: boolean; readonly op?: number; readonly brote?: number }> = ({ x, y, bellota = true, op = 1, brote = 0 }) => (
  <g opacity={op}>
    <ellipse cx={x} cy={y} rx={46} ry={30} fill="#3A2614" />
    {bellota && (
      <g>
        <ellipse cx={x} cy={y + 4} rx={16} ry={20} fill="#B07A3A" />
        <path d={`M ${x - 18} ${y - 8} Q ${x} ${y - 26} ${x + 18} ${y - 8} Z`} fill="#6A4A2A" />
      </g>
    )}
    {brote > 0 && <path d={`M ${x} ${y - 20} L ${x} ${y - 20 - 160 * brote}`} stroke="#4A9A4A" strokeWidth={10} strokeLinecap="round" />}
    {brote > 0.6 && <ellipse cx={x + 26} cy={y - 20 - 150 * brote} rx={30} ry={14} fill="#5AB05A" />}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <rect x={-60} y={1260} width={1200} height={260} fill={TIERRA} />
    <Emoji x={360} y={1150} s={220} rot={4 * Math.sin(t * 3)}>
      🐿️
    </Emoji>
    <Emoji x={780} y={1080} s={260}>
      🌳
    </Emoji>
    <Texto x={560} y={780} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿las ardillas plantan bosques?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.otono], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. En otoño esconde miles de bellotas, una por una + bucle abierto (cómo engaña a los ladrones)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const n = Math.floor(interpolate(t, [T.otono + 1.5, T.final], [0, 8], clamp));
  return (
    <Lienzo zoom={interpolate(t, [T.otono, T.memoria], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <rect x={-60} y={1260} width={1200} height={260} fill={TIERRA} />
      {Array.from({ length: 8 }, (_, i) => (
        <Agujero key={i} x={110 + i * 122} y={1340 + (i % 2) * 70} op={i < n ? 1 : 0} />
      ))}
      <Emoji x={interpolate(t, [T.otono, T.final], [160, 900], clamp)} y={1150} s={170}>
        🐿️
      </Emoji>
      <Emoji x={860} y={800} s={110} op={aparece(t, T.otono)}>
        🍂
      </Emoji>
      <BucleAbierto t={t} d={T.final} hasta={T.memoria} texto="cómo engaña a los ladrones: al final" />
    </Lienzo>
  );
};

// C. Memoria y olfato: recupera muchas, pero no todas; bastantes quedan enterradas para siempre
export const Memoria: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.memoria, T.profundidad], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <rect x={-60} y={1260} width={1200} height={260} fill={TIERRA} />
        {Array.from({ length: 8 }, (_, i) => {
          const queda = i % 3 === 1;
          return <Agujero key={i} x={110 + i * 122} y={1340 + (i % 2) * 70} bellota={t < T.todas ? true : queda} />;
        })}
        {t < T.todas && (
          <g>
            <Emoji x={360} y={860} s={110} op={aparece(t, T.memoria)}>
              🧠
            </Emoji>
            <Emoji x={720} y={860} s={110} op={aparece(t, T.olfato)}>
              👃
            </Emoji>
          </g>
        )}
        <Emoji x={540} y={1150} s={170}>
          🐿️
        </Emoji>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.memoria)}>
          {t < T.olfato ? "usa su memoria..." : t < T.todas ? "...y su olfato" : t < T.enterradas ? "pero no recupera todas" : "muchas quedan enterradas"}
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.todas} x={540} y={1340} color={C.orange} />
    </>
  );
};

// D. Profundidad justa, protegida: forma perfecta de plantar un árbol; robles y nogales gracias a ellas
export const Plantar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const brote = interpolate(t, [T.plantar - 0.5, T.robles], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.profundidad, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.robles ? (
          <g>
            <rect x={-60} y={1000} width={1200} height={520} fill={TIERRA} />
            <Agujero x={540} y={1240} brote={brote} />
            <line x1={760} y1={1000} x2={760} y2={1240} stroke={C.cyan} strokeWidth={4} strokeDasharray="10 8" opacity={aparece(t, T.profundidad)} />
            <Emoji x={240} y={880} s={100} op={aparece(t, T.profundidad + 1.2)}>
              ❄️
            </Emoji>
          </g>
        ) : (
          <g>
            <rect x={-60} y={1260} width={1200} height={260} fill={TIERRA} />
            {[0, 1, 2, 3].map((i) => (
              <Emoji key={i} x={160 + i * 250} y={1120 - (i % 2) * 60} s={170 + (i % 2) * 40} op={aparece(t, T.robles + i * 0.3)}>
                🌳
              </Emoji>
            ))}
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.profundidad)}>
          {t < T.plantar ? "a la profundidad justa y protegida" : t < T.robles ? "la forma perfecta de plantar un árbol" : "robles y nogales gracias a ellas"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.plantar} x={540} y={1200} tam={110} color={C.yellow} />
    </>
  );
};

// E. ¿Y los ladrones? Si otra la mira, finge enterrar: tapa un agujero vacío y se la lleva a otro lugar
export const Ladrones: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ax = interpolate(t, [T.lleva, T.eso], [400, 900], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <rect x={-60} y={1260} width={1200} height={260} fill={TIERRA} />
        <Emoji x={160} y={980} s={130} op={aparece(t, T.mirando - 0.6)}>
          🐿️
        </Emoji>
        <Emoji x={160} y={860} s={70} op={aparece(t, T.mirando)}>
          👀
        </Emoji>
        <Agujero x={480} y={1340} bellota={false} op={aparece(t, T.finge)} />
        {t >= T.vacio && t < T.lleva + 0.4 && <ellipse cx={480} cy={1330} rx={50} ry={22} fill={TIERRA} />}
        <Emoji x={ax} y={1150} s={170} rot={t > T.lleva ? -6 : 0}>
          🐿️
        </Emoji>
        {t >= T.lleva && (
          <Emoji x={ax + 70} y={1130} s={60}>
            🌰
          </Emoji>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.mirando ? "¿y los ladrones?" : t < T.finge ? "si otra la está mirando..." : t < T.vacio ? "...finge enterrar la bellota" : t < T.lleva ? "tapa un agujero vacío" : "y se la lleva a otro lugar"}
        </Texto>
        <Tarjeta x={290} y={1390} w={500} h={100} op={aparece(t, T.vacio)}>
          <Texto x={540} y={1456} size={42} color={C.yellow}>
            🎭 escondite falso
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.vacio} x={480} y={1340} r={160} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso las ardillas plantan bosques (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
