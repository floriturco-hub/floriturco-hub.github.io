import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/abejabaile/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Karl von Frisch (Nobel 1973): danza del meneo (waggle dance). Ángulo respecto a la vertical =
// ángulo de la fuente respecto al azimut solar; duración del meneo ~1 s por km (varía según la colonia). Compensan el movimiento del sol.
export const T = {
  una: 2.11, // Una
  final: 5.89, // final
  danza: 9.67, // danza
  recta: 11.78, // recta
  ocho: 15.49, // ocho
  angulo: 16.29, // ángulo
  direccion: 19.56, // dirección
  dura: 22.47, // dura
  segundo: 24.80, // segundo
  siguen: 28.07, // siguen
  yp: 30.98, // ¿Y
  girando: 33.82, // girando
  eso: 36.00, // eso
  fin: 38.04, // FIN
};

const FONDO = "#3A2A10";
const ANG = 40; // ángulo de la danza (grados respecto a la vertical)

// Panal de fondo
const Panal: React.FC<{ readonly op?: number }> = ({ op = 0.35 }) => (
  <g opacity={op}>
    {Array.from({ length: 70 }, (_, i) => {
      const col = i % 10;
      const fil = Math.floor(i / 10);
      const cx = 30 + col * 112 + (fil % 2) * 56;
      const cy = 620 + fil * 98;
      const pts = Array.from({ length: 6 }, (_, k) => `${cx + 56 * Math.cos((Math.PI / 3) * k + Math.PI / 6)},${cy + 56 * Math.sin((Math.PI / 3) * k + Math.PI / 6)}`).join(" ");
      return <polygon key={i} points={pts} fill="#C8901A" stroke="#7A5010" strokeWidth={4} />;
    })}
  </g>
);

// Recorrido de la danza: línea recta inclinada `ang` con dos lazos; devuelve la posición de la abeja en el instante `k` (0..1)
const posDanza = (k: number, cx: number, cy: number, ang: number, L: number) => {
  const a = (ang * Math.PI) / 180;
  const ux = Math.sin(a);
  const uy = -Math.cos(a);
  const vuelta = Math.floor(k * 2) % 2;
  const f = (k * 2) % 1;
  if (f < 0.5) {
    const s = -L / 2 + (f / 0.5) * L;
    return { x: cx + ux * s, y: cy + uy * s, men: true };
  }
  const g = (f - 0.5) / 0.5;
  const th = Math.PI * g * (vuelta ? 1 : -1);
  const r = L / 2;
  // semicírculo de vuelta desde el final al inicio de la recta
  const px = -uy;
  const py = ux;
  return { x: cx + ux * r * Math.cos(th) + px * r * Math.sin(th), y: cy + uy * r * Math.cos(th) + py * r * Math.sin(th), men: false };
};

const Abeja: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly men?: boolean }> = ({ x, y, s = 1, t, men = false }) => (
  <g transform={`translate(${x + (men ? 6 * Math.sin(t * 60) : 0)} ${y}) scale(${s})`}>
    <ellipse cx={-30} cy={-26} rx={30} ry={18} fill="#E8F0FF" opacity={0.7} transform={`rotate(${-30 + 20 * Math.sin(t * 50)} -30 -26)`} />
    <ellipse cx={30} cy={-26} rx={30} ry={18} fill="#E8F0FF" opacity={0.7} transform={`rotate(${30 - 20 * Math.sin(t * 50)} 30 -26)`} />
    <ellipse cx={0} cy={0} rx={30} ry={46} fill="#F0C020" />
    <rect x={-30} y={-6} width={60} height={12} fill="#1A1A1A" />
    <rect x={-27} y={16} width={54} height={10} fill="#1A1A1A" />
    <circle cx={0} cy={-48} r={18} fill="#1A1A1A" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => {
  const p = posDanza((t * 0.3) % 1, 540, 1080, ANG, 300);
  return (
    <>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Panal />
      <Abeja x={p.x} y={p.y} t={t} s={1.6} men={p.men} />
      <Texto x={880} y={760} size={120} color={C.yellow} op={q}>
        ?
      </Texto>
    </>
  );
};

// A. Gancho: ¿las abejas hablan bailando?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.una], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Encuentra flores y vuelve a la colmena a bailar + bucle abierto (cómo corrige el baile cuando el sol se mueve)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.una, T.final], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.una, T.danza], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#2A4A6A" />
      <Emoji x={860} y={1240} s={150}>
        🌻
      </Emoji>
      <Emoji x={200} y={900} s={170}>
        🏠
      </Emoji>
      <Abeja x={interpolate(k, [0, 0.5, 1], [260, 820, 220])} y={interpolate(k, [0, 0.5, 1], [960, 1150, 960]) - 60 * Math.sin(k * Math.PI * 2)} t={t} s={1.1} />
      <BucleAbierto t={t} d={T.final} hasta={T.danza} texto="cómo sigue al sol: al final" />
    </Lienzo>
  );
};

// C. La danza del meneo: línea recta sacudiendo el abdomen y vuelta dibujando un ocho
export const Danza: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = posDanza(((t - T.danza) * 0.25) % 1, 540, 1080, 0, 360);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.danza, T.angulo], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Panal />
        <path d="M 540 1260 L 540 900 A 180 180 0 0 1 540 1260 A 180 180 0 0 1 540 900" fill="none" stroke={C.yellow} strokeWidth={6} strokeDasharray="16 12" opacity={aparece(t, T.ocho)} />
        <Abeja x={p.x} y={p.y} t={t} s={1.4} men={p.men && t >= T.recta} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.danza)}>
          {t < T.recta ? "la danza del meneo" : t < T.ocho ? "recta, sacudiendo el abdomen" : "y vuelve dibujando un ocho"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.ocho} x={540} y={1080} tam={120} color={C.yellow} />
    </>
  );
};

// D. El ángulo respecto a la vertical = dirección respecto al sol; la duración = distancia (1 s ≈ 1 km); las demás la siguen
export const Mapa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const a = (ANG * Math.PI) / 180;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.angulo, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={t < T.siguen ? FONDO : "#2A4A6A"} />
        {t < T.siguen ? (
          <g>
            <Panal op={0.2} />
            <line x1={540} y1={1300} x2={540} y2={820} stroke={C.white} strokeWidth={5} strokeDasharray="12 10" opacity={aparece(t, T.angulo)} />
            <line x1={540} y1={1300} x2={540 + 480 * Math.sin(a)} y2={1300 - 480 * Math.cos(a)} stroke={C.yellow} strokeWidth={10} opacity={aparece(t, T.angulo + 0.3)} />
            <path d={`M 540 1150 A 150 150 0 0 1 ${540 + 150 * Math.sin(a)} ${1300 - 150 * Math.cos(a)}`} fill="none" stroke={C.orange} strokeWidth={6} opacity={aparece(t, T.angulo + 0.6)} />
            <Emoji x={540} y={780} s={80} op={aparece(t, T.direccion)}>
              ☀️
            </Emoji>
            <Emoji x={540 + 520 * Math.sin(a)} y={1300 - 520 * Math.cos(a)} s={80} op={aparece(t, T.direccion + 0.5)}>
              🌻
            </Emoji>
            {t >= T.dura && (
              <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.segundo)}>
                <Texto x={540} y={1446} size={42} color={C.yellow}>
                  1 s de meneo ≈ 1 km
                </Texto>
              </Tarjeta>
            )}
          </g>
        ) : (
          <g>
            {[0, 1, 2, 3].map((i) => (
              <Abeja key={i} x={interpolate(t, [T.siguen, T.yp], [200 + i * 40, 760 + i * 30], clamp)} y={1200 - i * 90 - 60 * Math.sin(t * 3 + i)} t={t + i} s={0.8} />
            ))}
            <Emoji x={900} y={900} s={150}>
              🌻
            </Emoji>
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.angulo)}>
          {t < T.direccion ? "el ángulo con la vertical..." : t < T.dura ? "...es la dirección respecto al sol" : t < T.siguen ? "cuanto más dura, más lejos" : "las demás vuelan directo"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.direccion} x={540} y={1300} r={300} color={C.yellow} />
    </>
  );
};

// E. ¿Y el sol? Como se mueve en el cielo, la abeja va girando su baile minuto a minuto
export const Sol: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ang = interpolate(t, [T.girando - 0.5, T.eso], [ANG, ANG - 50], clamp);
  const a = (ang * Math.PI) / 180;
  const p = posDanza(((t - T.yp) * 0.3) % 1, 540, 1120, ang, 300);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Panal op={0.2} />
        <Emoji x={interpolate(t, [T.yp, T.eso], [300, 800], clamp)} y={800} s={90}>
          ☀️
        </Emoji>
        <line x1={540 - 200 * Math.sin(a)} y1={1120 + 200 * Math.cos(a)} x2={540 + 200 * Math.sin(a)} y2={1120 - 200 * Math.cos(a)} stroke={C.yellow} strokeWidth={6} strokeDasharray="14 10" />
        <Abeja x={p.x} y={p.y} t={t} s={1.2} men={p.men} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.girando ? "¿y el sol? Se mueve en el cielo" : "ella va girando su baile"}
        </Texto>
        <Tarjeta x={240} y={1390} w={600} h={100} op={aparece(t, T.girando)}>
          <Texto x={540} y={1456} size={42} color={C.yellow}>
            🔄 minuto a minuto
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Particulas t={t} d={T.girando} x={540} y={1120} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso las abejas hablan bailando (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
