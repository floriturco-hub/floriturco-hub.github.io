import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/latacava/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Lata genérica, sin marcas.
export const T = {
  concava: 0.86, // cóncava
  vuelta: 2.16, // vuelta
  hundido: 4.98, // hundido
  final: 6.40, // final
  delgada: 7.22, // delgada
  cerrada: 9.50, // cerrada
  gas: 10.28, // gas
  presion: 11.20, // presión
  plano: 14.10, // plano
  abombaria: 14.70, // abombaría
  tambalearia: 16.52, // tambalearía
  cupula: 17.64, // cúpula
  arco: 20.42, // arco
  metal: 22.76, // metal
  aro: 24.18, // aro
  apilar: 25.58, // apilar
  pared2: 28.02, // pared
  papel: 31.36, // papel
  vacia: 32.40, // vacía
  gramos: 33.66, // gramos
  eso: 34.52, // eso
  fin: 35.98, // FIN
};

const LATA = "#D8DCE6";
const ROJO = "#D8342C";

// Lata de perfil; fondo: -1 hundido (cúpula) .. +1 abombado; corte = interior visible
const Lata: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly fondo?: number; readonly corte?: number; readonly r?: number }> = ({ x, y, s = 1, fondo = -1, corte = 0, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d={`M -110 -200 L 110 -200 L 110 170 Q 100 190 80 192 Q 0 ${192 - 60 * fondo} -80 192 Q -100 190 -110 170 Z`} fill={ROJO} />
    <rect x={-110} y={-60} width={220} height={60} fill="#FFFFFF" opacity={0.85} />
    <ellipse cx={0} cy={-200} rx={110} ry={20} fill={LATA} />
    <rect x={-80} y={-190} width={14} height={340} rx={7} fill="#FFFFFF" opacity={0.25} />
    {corte > 0 ? (
      <g opacity={corte}>
        <path d={`M -100 -190 L 100 -190 L 100 166 Q 0 ${182 - 60 * fondo} -100 166 Z`} fill="#3A1A10" />
        {new Array(10).fill(0).map((_, i) => (
          <circle key={i} cx={-70 + (i % 5) * 35} cy={-120 + Math.floor(i / 5) * 160} r={6} fill="#F2E8D0" opacity={0.6} />
        ))}
      </g>
    ) : null}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Lata x={540} y={1000} s={1.4} r={180 + 8 * Math.sin(t * 2)} />
    <Texto x={880} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué la lata es cóncava?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.vuelta], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={ROJO} />
    </>
  );
};

// B. Dale la vuelta: el fondo está hundido hacia dentro + bucle abierto (lo delgada que es su pared)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const gira = interpolate(t, [T.vuelta, T.hundido], [0, 180], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.vuelta, T.cerrada], [1, 1.05])}>
        <Lata x={540} y={1000} s={1.4} r={gira} />
        <Texto x={540} y={1400} size={40} color={C.white} op={aparece(t, T.hundido)}>
          fondo hundido hacia dentro
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.cerrada} texto="lo delgada que es su pared: al final" />
      </Lienzo>
    </>
  );
};

// C. Cerrada, el gas empuja 2-3 veces la presión del aire: un fondo plano se abombaría y la lata se tambalearía
export const Presion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const plano = aparece(t, T.plano);
  const bomba = interpolate(t, [T.abombaria - 0.2, T.abombaria + 0.6], [0, 1], clamp);
  const tamb = aparece(t, T.tambalearia) * 10 * Math.sin(t * 8);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cerrada, T.cupula], [1, 1.04])}>
        <Lata x={540} y={1000} s={1.4} corte={1} fondo={plano > 0.5 ? bomba : -1} r={tamb} />
        <g opacity={aparece(t, T.gas)}>
          {[[-1, 0], [1, 0], [0, -1], [0, 1]].map(([dx, dy], i) => (
            <Flecha key={i} x1={540 + dx * 60} y1={1000 + dy * 80} x2={540 + dx * 200} y2={1000 + dy * 240} color={C.yellow} grosor={8} />
          ))}
        </g>
        <Cifra x={540} y={680} texto="2–3×" sub="la presión del aire" op={aparece(t, T.presion - 0.3)} color={C.yellow} w={460} />
        <Texto x={540} y={1440} size={36} color={C.red} op={aparece(t, T.abombaria)}>
          plano: se abombaría y se tambalearía
        </Texto>
      </Lienzo>
    </>
  );
};

// D. La cúpula hacia dentro reparte la presión como un arco y aguanta con muy poco metal
export const Cupula: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cupula, T.aro], [1, 1.05])}>
        <g transform="translate(540 1000)">
          <path d="M -300 120 Q 0 -160 300 120" fill="none" stroke={LATA} strokeWidth={30} strokeLinecap="round" />
          <g opacity={aparece(t, T.arco)}>
            {[-200, -100, 0, 100, 200].map((x) => (
              <Flecha key={x} x1={x} y1={200} x2={x} y2={x === 0 ? -10 : 40 + Math.abs(x) * 0.4} color={C.yellow} grosor={6} />
            ))}
            <path d="M -300 120 Q 0 -160 300 120" fill="none" stroke="#FFB04A" strokeWidth={12} opacity={0.6 + 0.3 * Math.sin(t * 4)} filter="url(#brillo)" />
          </g>
        </g>
        <Tarjeta x={290} y={600} w={500} h={110} op={aparece(t, T.cupula - 0.2)}>
          <Texto x={540} y={670} size={48} color={C.yellow}>
            cúpula = arco
          </Texto>
        </Tarjeta>
        <Texto x={540} y={1340} size={38} color={C.cyan} op={aparece(t, T.metal)}>
          aguanta más con muy poco metal
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.arco} x={540} y={1000} r={300} color={C.yellow} />
    </>
  );
};

// E. El aro de alrededor permite apilar latas sin que resbalen
export const Apilar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const baja = interpolate(t, [T.apilar - 0.3, T.apilar + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.aro, T.pared2], [1, 1.05])}>
        <Lata x={540} y={1200} s={1} />
        <Lata x={540} y={760 + 60 * baja} s={1} />
        <ellipse cx={540} cy={1003} rx={90} ry={14} fill="none" stroke={C.yellow} strokeWidth={6} opacity={aparece(t, T.aro)} filter="url(#brillo)" />
        <Texto x={800} y={1000} size={34} color={C.yellow} op={aparece(t, T.aro)} anchor="start">
          el aro
        </Texto>
        <Visto x={260} y={1000} s={50} op={aparece(t, T.apilar + 0.6)} />
      </Lienzo>
    </>
  );
};

// F. La pared es casi tan fina como una hoja de papel, y una lata vacía pesa unos 13 gramos
export const Pared: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pared2, T.eso], [1, 1.05])}>
        <g opacity={aparece(t, T.pared2)}>
          <rect x={195} y={780} width={10} height={400} fill={LATA} />
          <Texto x={200} y={1240} size={30} color={C.white}>
            pared de la lata
          </Texto>
        </g>
        <g opacity={aparece(t, T.papel - 0.3)}>
          <rect x={516} y={780} width={8} height={400} fill="#F2F2F2" />
          <Texto x={520} y={1240} size={30} color={C.white}>
            hoja de papel
          </Texto>
          <Texto x={360} y={1000} size={60} color={C.yellow}>
            ≈
          </Texto>
        </g>
        <g opacity={aparece(t, T.vacia)} transform="translate(800 1080)">
          <path d="M -150 120 L 150 120 L 120 60 L -120 60 Z" fill="#8A90A4" />
          <rect x={-130} y={40} width={260} height={24} rx={6} fill="#C8CED8" />
          <Lata x={0} y={-130} s={0.6} />
        </g>
        <Cifra x={800} y={700} texto="13 g" sub="lata vacía" op={aparece(t, T.gramos - 0.3)} color={C.yellow} w={320} />
      </Lienzo>
      <Destello t={t} d={T.gramos} x={920} y={620} tam={80} color={C.yellow} />
      <Particulas t={t} d={T.gramos} x={800} y={1000} n={20} semilla="gr" velocidad={240} gravedad={300} vida={0.8} duracion={0.2} colores={[C.yellow]} />
    </>
  );
};

// G. Cierre: por eso la lata es cóncava (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};

