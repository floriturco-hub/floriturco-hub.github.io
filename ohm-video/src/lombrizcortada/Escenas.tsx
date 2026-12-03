import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cruz, Emoji, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/lombrizcortada/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Lumbricus terrestris: órganos vitales en los segmentos anteriores; el clitelo marca el límite de
// regeneración: la parte anterior regenera cola, la posterior no regenera cabeza. Planaria: T. H. Morgan (1898), un trozo de 1/279.
export const T = {
  nino: 2.62, // niño
  final: 6.69, // final
  falso: 9.53, // falso
  boca: 11.13, // boca
  organos: 12.40, // órganos
  anillo: 15.96, // anillo
  cola: 19.78, // cola
  trasera: 21.20, // trasera
  cabeza: 22.69, // cabeza
  muriendo: 23.67, // muriendo
  yp: 24.58, // ¿Y
  planaria: 26.33, // planaria
  pedazos: 27.86, // pedazos
  completo: 30.04, // completo
  ochocientos: 31.13, // ochocientos
  trocito: 34.98, // trocito
  eso: 36.44, // eso
  fin: 38.98, // FIN
};

const FONDO = "#2A2420";
const ROSA = "#D88A8A";

// Lombriz horizontal entre x0 y x1; `anillo` dibuja el clitelo; `organos` muestra puntos en la parte delantera (derecha)
const Lombriz: React.FC<{ readonly x0: number; readonly x1: number; readonly y: number; readonly t: number; readonly anillo?: boolean; readonly organos?: number; readonly op?: number; readonly cabeza?: boolean }> = ({
  x0, x1, y, t, anillo = false, organos = 0, op = 1, cabeza = true,
}) => {
  const pts = Array.from({ length: 30 }, (_, i) => {
    const x = x0 + ((x1 - x0) * i) / 29;
    return `${i === 0 ? "M" : "L"} ${x} ${y + 14 * Math.sin(x * 0.02 - t * 3)}`;
  }).join(" ");
  const ya = (x: number) => y + 14 * Math.sin(x * 0.02 - t * 3);
  const xa = x0 + (x1 - x0) * 0.7;
  return (
    <g opacity={op}>
      <path d={pts} stroke={ROSA} strokeWidth={48} strokeLinecap="round" fill="none" />
      {anillo && <ellipse cx={xa} cy={ya(xa)} rx={36} ry={30} fill="#B85A6A" />}
      {organos > 0 && [0.78, 0.85, 0.92].map((f) => <circle key={f} cx={x0 + (x1 - x0) * f} cy={ya(x0 + (x1 - x0) * f)} r={10} fill={C.yellow} opacity={organos} />)}
      {cabeza && <circle cx={x1} cy={ya(x1)} r={6} fill="#2A1A1A" />}
    </g>
  );
};

// Planaria: forma de flecha con dos ojos
const Planaria: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M 0 -120 Q 60 -100 50 -60 Q 40 40 30 120 Q 0 140 -30 120 Q -40 40 -50 -60 Q -60 -100 0 -120 Z" fill="#8A6A5A" />
    <circle cx={-16} cy={-80} r={10} fill="#FFFFFF" />
    <circle cx={16} cy={-80} r={10} fill="#FFFFFF" />
    <circle cx={-14} cy={-80} r={5} fill="#111" />
    <circle cx={18} cy={-80} r={5} fill="#111" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Lombriz x0={200} x1={880} y={1100} t={t} />
    <Emoji x={540} y={900} s={110} rot={-30}>
      ✂️
    </Emoji>
    <Texto x={880} y={780} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿si cortas una lombriz, salen dos?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.nino], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. De niño te dijeron que nacen dos + bucle abierto (qué gusano sí puede)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const corte = T.nino + 2.3;
  const sep = interpolate(t, [corte, corte + 0.6], [0, 60], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.nino, T.falso], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Lombriz x0={200 - sep} x1={530 - sep} y={1100} t={t} cabeza={false} />
        <Lombriz x0={550 + sep} x1={880 + sep} y={1100} t={t} />
        <Emoji x={540} y={900} s={90} op={aparece(t, T.nino)}>
          🧒
        </Emoji>
        <Texto x={540} y={1300} size={60} color={C.yellow} op={aparece(t, corte + 0.6)}>
          1 + 1 = 2 ?
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.falso} texto="qué gusano sí puede: al final" />
      </Lienzo>
      <Destello t={t} d={corte} x={540} y={1100} tam={110} color={C.white} />
    </>
  );
};

// C. Falso: boca y órganos importantes en la parte delantera; cortada tras el anillo, la delantera se hace cola nueva
export const Organos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cortada = t >= T.anillo + 0.6;
  const cola = interpolate(t, [T.cola - 0.8, T.cola + 0.8], [0, 300], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.falso, T.trasera], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {!cortada ? (
          <Lombriz x0={160} x1={920} y={1080} t={t} anillo={t >= T.anillo} organos={aparece(t, T.organos)} />
        ) : (
          <g>
            <Lombriz x0={620 - cola} x1={920} y={1080} t={t} anillo organos={1} />
            <path d={`M ${620 - cola} 1080 L 620 1080`} stroke="#F0B0B0" strokeWidth={48} strokeLinecap="round" opacity={cola > 0 ? 0.8 : 0} />
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.falso)}>
          {t < T.boca ? "es falso" : t < T.organos ? "la boca está delante..." : t < T.anillo ? "...y casi todos sus órganos" : t < T.cola ? "si la cortas tras el anillo..." : "...la delantera se hace cola nueva"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.anillo} x={692} y={1080} r={160} color={C.yellow} />
    </>
  );
};

// D. La mitad trasera no puede fabricar una cabeza y muere
export const Trasera: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.trasera, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Lombriz x0={200} x1={560} y={1080} t={t * (t < T.muriendo ? 1 : 0.2)} cabeza={false} op={t < T.muriendo ? 1 : 0.4} />
        <Emoji x={680} y={1060} s={110} op={aparece(t, T.cabeza)}>
          🧠
        </Emoji>
        <Cruz x={680} y={1060} s={80} op={aparece(t, T.cabeza + 0.5)} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.trasera)}>
          {t < T.cabeza ? "la mitad trasera..." : t < T.muriendo ? "...no puede hacerse cabeza" : "y acaba muriendo"}
        </Texto>
        <Tarjeta x={290} y={1380} w={500} h={100} op={aparece(t, T.muriendo)}>
          <Texto x={540} y={1446} size={46} color={C.red}>
            1 lombriz, no 2
          </Texto>
        </Tarjeta>
      </Lienzo>
    </>
  );
};

// E. ¿Y el gusano que sí puede? La planaria: cada trozo forma un gusano; en 1898, una nueva de un trocito diminuto
export const PlanariaEsc: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const crece = interpolate(t, [T.pedazos + 0.6, T.completo + 0.5], [0.35, 0.8], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.pedazos ? (
          <Planaria x={540} y={1080} s={1.6} op={aparece(t, T.planaria)} />
        ) : t < T.ochocientos ? (
          [0, 1, 2, 3].map((i) => <Planaria key={i} x={210 + i * 220} y={1080} s={crece} />)
        ) : (
          <g>
            <circle cx={360} cy={1080} r={10} fill="#8A6A5A" />
            <path d="M 400 1080 L 560 1080" stroke={C.grey} strokeWidth={6} />
            <Planaria x={760} y={1080} s={interpolate(t, [T.trocito, T.eso], [0.2, 1.1], clamp)} />
          </g>
        )}
        <Visto x={900} y={860} s={70} op={aparece(t, T.completo)} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.planaria ? "¿y el gusano que sí puede?" : t < T.pedazos ? "la planaria" : t < T.ochocientos ? "cada trozo, un gusano completo" : "1898: de un trocito diminuto"}
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.pedazos + 0.3} x={540} y={1080} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso al cortar una lombriz no salen dos (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
