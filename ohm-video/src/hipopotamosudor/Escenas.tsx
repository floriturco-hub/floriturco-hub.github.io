import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cruz, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/hipopotamosudor/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Saikawa, Hashimoto et al. (Nature, 2004): ácido hiposudórico (rojo) y norhiposudórico (naranja);
// absorben UV y tienen efecto antibacteriano. Los hipopótamos no tienen glándulas sudoríparas verdaderas.
export const T = {
  piel: 2.18, // piel
  final: 6.54, // final
  sangre: 9.42, // sangre
  glandulas: 12.26, // glándulas
  transparente: 16.62, // transparente
  rojo: 18.47, // rojo
  marron: 19.34, // marrón
  japoneses: 21.82, // japoneses
  pigmentos: 24.66, // pigmentos
  naranja: 26.58, // naranja
  yp: 27.37, // ¿Y
  ultravioleta: 30.11, // ultravioleta
  bacterias: 33.89, // bacterias
  eso: 35.56, // eso
  fin: 37.74, // FIN
};

const FONDO = "#1E2A30";

// Hipopótamo de frente (cabeza) con gotas en la piel de color `gota`
const Hipo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly gota?: string; readonly gotas?: number }> = ({ x, y, s = 1, t, gota = "#C82A2A", gotas = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={-110} cy={-170} r={34} fill="#8A6A7A" />
    <circle cx={110} cy={-170} r={34} fill="#8A6A7A" />
    <ellipse cx={0} cy={-60} rx={180} ry={150} fill="#9A7A8A" />
    <ellipse cx={0} cy={90} rx={230} ry={130} fill="#AA8A9A" />
    <circle cx={-70} cy={-90} r={18} fill="#1A1A1A" />
    <circle cx={70} cy={-90} r={18} fill="#1A1A1A" />
    <ellipse cx={-70} cy={60} rx={22} ry={14} fill="#5A3A4A" />
    <ellipse cx={70} cy={60} rx={22} ry={14} fill="#5A3A4A" />
    {[[-130, -20], [120, -10], [-40, 0], [160, 100], [-170, 110], [30, -150]].map(([gx, gy], i) => (
      <ellipse key={i} cx={gx} cy={gy + ((t * 30 + i * 13) % 40)} rx={12} ry={17} fill={gota} opacity={gotas} />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Hipo x={540} y={1120} t={t} s={1.3} />
    <Texto x={880} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿el hipopótamo suda sangre?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.piel], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Su piel suelta un líquido rojo; durante siglos se creyó que era sangre + bucle abierto (la protección)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.piel, T.sangre], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Hipo x={540} y={1140} t={t} s={1.2} />
      <Emoji x={180} y={820} s={100} op={aparece(t, T.piel + 1.8)}>
        🩸
      </Emoji>
      <Emoji x={900} y={820} s={100} op={aparece(t, T.piel + 2.2)}>
        📜
      </Emoji>
      <BucleAbierto t={t} d={T.final} hasta={T.sangre} texto="qué protección esconde: al final" />
    </Lienzo>
  );
};

// C. No es sangre ni sudor: no tienen glándulas del sudor; sale transparente, se vuelve rojo y luego marrón
export const Color: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const gota = t < T.rojo ? "#D8F0FF" : t < T.marron ? "#C82A2A" : "#7A4A2A";
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.sangre, T.japoneses], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Hipo x={540} y={1120} t={t} s={1.1} gota={gota} gotas={t < T.glandulas ? 0.3 : 1} />
        {t < T.glandulas && (
          <g>
            <Cruz x={260} y={860} s={80} op={aparece(t, T.sangre)} />
            <Cruz x={820} y={860} s={80} op={aparece(t, T.sangre + 0.6)} />
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.sangre)}>
          {t < T.glandulas ? "no es sangre ni sudor" : t < T.transparente ? "no tienen glándulas del sudor" : t < T.rojo ? "sale transparente..." : t < T.marron ? "...se vuelve rojo..." : "...y luego marrón"}
        </Texto>
        <Tarjeta x={290} y={1390} w={500} h={100} op={aparece(t, T.transparente)}>
          <Texto x={540} y={1456} size={42} color={C.yellow}>
            ⏱️ en minutos
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.rojo} x={420} y={1100} tam={110} color={C.red} />
    </>
  );
};

// D. 2004: científicos japoneses encontraron dos pigmentos, uno rojo y otro naranja
export const Pigmentos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.japoneses, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Emoji x={540} y={900} s={150} op={aparece(t, T.japoneses)}>
          🔬
        </Emoji>
        {[
          { c: "#D82A2A", x: 340, d: T.pigmentos + 0.6 },
          { c: "#F08A2A", x: 740, d: T.naranja - 0.3 },
        ].map((p) => (
          <g key={p.c} opacity={aparece(t, p.d)}>
            <path d={`M ${p.x - 60} 1080 L ${p.x - 60} 1300 Q ${p.x} 1360 ${p.x + 60} 1300 L ${p.x + 60} 1080`} fill="none" stroke={C.white} strokeWidth={8} />
            <path d={`M ${p.x - 56} 1180 L ${p.x - 56} 1300 Q ${p.x} 1354 ${p.x + 56} 1300 L ${p.x + 56} 1180 Z`} fill={p.c} />
          </g>
        ))}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.japoneses)}>
          {t < T.pigmentos ? "2004: científicos japoneses" : t < T.naranja ? "dos pigmentos: uno rojo..." : "...y otro naranja"}
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.pigmentos + 0.6} x={340} y={1240} color={C.red} />
      <Particulas t={t} d={T.naranja - 0.3} x={740} y={1240} color={C.orange} />
    </>
  );
};

// E. ¿Y la protección? Absorben la luz ultravioleta como protector solar y frenan bacterias en las heridas
export const Proteccion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Emoji x={860} y={800} s={130}>
          ☀️
        </Emoji>
        {t >= T.ultravioleta &&
          [0, 1, 2].map((i) => {
            const k = ((t - T.ultravioleta) * 1.2 + i * 0.33) % 1;
            return <line key={i} x1={820 - k * 250} y1={850 + k * 180} x2={790 - k * 250} y2={870 + k * 180} stroke={C.purple} strokeWidth={8} opacity={k < 0.9 ? 1 : 0} />;
          })}
        <Hipo x={420} y={1180} t={t} s={0.95} gota="#C8402A" />
        {t >= T.bacterias && (
          <Emoji x={760} y={1260} s={90} op={1 - aparece(t, T.bacterias + 0.6) * 0.7}>
            🦠
          </Emoji>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.ultravioleta ? "¿y la protección?" : t < T.bacterias ? "absorbe la luz ultravioleta" : "y frena las bacterias"}
        </Texto>
        <Tarjeta x={190} y={1390} w={700} h={100} op={aparece(t, T.ultravioleta + 1)}>
          <Texto x={540} y={1456} size={42} color={C.yellow}>
            🧴 protector solar natural
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.ultravioleta + 1} x={420} y={1120} r={280} color={C.purple} />
    </>
  );
};

// F. Cierre: por eso parece que el hipopótamo suda sangre (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
