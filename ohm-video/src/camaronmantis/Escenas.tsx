import { interpolate } from "remotion";
import { Destello, Onda, Particulas, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/camaronmantis/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Odontodactylus scyllarus: golpe a ~23 m/s (~80 km/h) con cavitación (Patek, 2004-2005);
// la burbuja colapsa con destello y calor. Maza con estructura helicoidal que frena grietas. Hasta 16 tipos de fotorreceptores.
export const T = {
  golpea: 3.09, // golpea
  final: 6.98, // final
  mantis: 10.69, // mantis
  mazos: 13.09, // mazos
  kilometros: 15.56, // kilómetros
  hervir: 18.59, // hervir
  burbuja: 20.51, // burbuja
  estalla: 21.13, // estalla
  impactos: 24.80, // impactos
  explosion: 26.47, // explosión
  grietas: 31.13, // grietas
  yp: 31.93, // ¿Y
  dieciseis: 33.67, // dieciséis
  tres: 36.58, // tres
  eso: 37.38, // eso
  fin: 39.71, // FIN
};

const FONDO = "#10283A";

// Camarón mantis estilizado de perfil (mirando a la derecha); `golpe` 0..1 extiende la maza
const Mantis: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly golpe?: number; readonly t: number }> = ({ x, y, s = 1, golpe = 0, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1, 2, 3, 4].map((i) => (
      <ellipse key={i} cx={-200 + i * 70} cy={0} rx={50} ry={60 - i * 2} fill={["#2AB08A", "#3AA0C0", "#E06A3A", "#C8B03A", "#2AB08A"][i]} />
    ))}
    <path d="M -260 0 L -330 -50 L -330 50 Z" fill="#3AA0C0" />
    <circle cx={110} cy={-40} r={46} fill="#2AB08A" />
    <circle cx={140} cy={-90 + 4 * Math.sin(t * 5)} r={18} fill="#E0D04A" />
    <circle cx={110} cy={-100 + 4 * Math.cos(t * 5)} r={18} fill="#E0D04A" />
    <g transform={`translate(110 20) rotate(${-90 + golpe * 100})`}>
      <rect x={0} y={-12} width={110} height={24} rx={12} fill="#E06A3A" />
      <circle cx={120} cy={0} r={22} fill="#E85A8A" />
    </g>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Mantis x={460} y={1120} t={t} s={1.3} golpe={Math.max(0, Math.sin(t * 3)) ** 8} />
    <rect x={820} y={760} width={30} height={620} fill="#A8D8F0" opacity={0.6} />
    <Texto x={860} y={720} size={110} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿un camarón puede romper un cristal?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.golpea], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Golpea tan fuerte que rompe el vidrio de un acuario + bucle abierto (superpoder de sus ojos)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const g = T.golpea + 1.6;
  const dx = sacudida(t, g, 14, 0.5).dx;
  return (
    <Lienzo zoom={interpolate(t, [T.golpea, T.mantis], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <g transform={`translate(${dx} 0)`}>
        <Mantis x={460} y={1120} t={t} s={1.2} golpe={interpolate(t, [g - 0.1, g, g + 0.5], [0, 1, 0], clamp)} />
        <rect x={760} y={760} width={30} height={620} fill="#A8D8F0" opacity={0.6} />
        {t >= g &&
          [0, 1, 2, 3, 4].map((i) => (
            <line key={i} x1={775} y1={1100} x2={775 + Math.cos(i * 1.3) * 160} y2={1100 + Math.sin(i * 1.3) * 160} stroke={C.white} strokeWidth={4} />
          ))}
      </g>
      <BucleAbierto t={t} d={T.final} hasta={T.mantis} texto="el superpoder de sus ojos: al final" />
    </Lienzo>
  );
};

// C. Camarón mantis: dos patas como mazos lanzadas a más de 75 km/h
export const Mazos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mantis, T.hervir], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Mantis x={440} y={1120} t={t} s={1.4} golpe={t >= T.kilometros ? Math.max(0, Math.sin((t - T.kilometros) * 4)) ** 6 : 0} />
        <circle cx={600} cy={1012} r={70} fill="none" stroke={C.yellow} strokeWidth={6} opacity={aparece(t, T.mazos) * (t < T.kilometros ? 1 : 0)} />
        <Cifra x={540} y={1420} texto=">75 km/h" op={aparece(t, T.kilometros)} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.mantis)}>
          {t < T.mazos ? "el camarón mantis" : "dos patas como mazos"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.kilometros} x={600} y={1012} tam={120} color={C.yellow} />
    </>
  );
};

// D. El golpe hace hervir el agua: una burbuja que estalla con luz y calor; dos impactos: golpe y explosión
export const Burbuja: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const r = t < T.estalla ? interpolate(t, [T.burbuja, T.estalla], [10, 90], clamp) : interpolate(t, [T.estalla, T.estalla + 0.25], [90, 0], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.hervir, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.impactos ? (
          <g>
            <Mantis x={340} y={1120} t={t} s={1.1} golpe={1} />
            <circle cx={620} cy={1050} r={r} fill="none" stroke="#C8F0FF" strokeWidth={8} opacity={aparece(t, T.burbuja - 0.4)} />
            {t >= T.hervir && t < T.burbuja && [0, 1, 2, 3].map((i) => <circle key={i} cx={600 + i * 20} cy={1050 - ((t * 120 + i * 30) % 100)} r={8} fill="#C8F0FF" opacity={0.7} />)}
          </g>
        ) : (
          <g>
            <Emoji x={540} y={1060} s={200}>
              🦀
            </Emoji>
            <Texto x={300} y={880} size={60} color={C.yellow} op={aparece(t, T.impactos + 0.5)}>
              1 golpe
            </Texto>
            <Texto x={780} y={880} size={60} color={C.orange} op={aparece(t, T.explosion)}>
              2 burbuja
            </Texto>
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.hervir)}>
          {t < T.burbuja ? "el agua llega a hervir" : t < T.impactos ? "la burbuja estalla con luz" : t < T.grietas ? "dos impactos por presa" : "sus mazos frenan las grietas"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.estalla + 0.2} x={620} y={1050} tam={180} color={C.white} />
      <Particulas t={t} d={T.estalla + 0.2} x={620} y={1050} color={C.yellow} />
    </>
  );
};

// E. ¿Y sus ojos? Hasta 16 tipos de receptores de color; tú tienes 3
export const Ojos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const colores = ["#FF3A3A", "#FF8A3A", "#FFD03A", "#C8F03A", "#6AE03A", "#3AE08A", "#3AE0D0", "#3AB0F0", "#3A6AF0", "#6A3AF0", "#A83AF0", "#E03AE0", "#F03AA0", "#F0A0C0", "#A0A0F0", "#E0E0E0"];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {colores.map((c, i) => (
          <rect key={c} x={140 + (i % 8) * 102} y={900 + Math.floor(i / 8) * 130} width={86} height={110} rx={14} fill={c} opacity={aparece(t, T.dieciseis + i * 0.08)} />
        ))}
        {["#FF3A3A", "#3AE08A", "#3A6AF0"].map((c, i) => (
          <rect key={c} x={390 + i * 102} y={1220} width={86} height={110} rx={14} fill={c} opacity={aparece(t, T.tres)} />
        ))}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.dieciseis ? "¿y sus ojos?" : t < T.tres ? "16 tipos de receptores" : "tú tienes 3"}
        </Texto>
        <Tarjeta x={290} y={1380} w={500} h={100} op={aparece(t, T.tres)}>
          <Texto x={540} y={1446} size={46} color={C.yellow}>
            16 contra 3
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.dieciseis} x={540} y={1000} r={360} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso un camarón puede romper un cristal (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
