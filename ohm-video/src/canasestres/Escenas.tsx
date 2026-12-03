import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/canasestres/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Zhang et al., Nature 2020 (Ya-Chieh Hsu, Harvard): en ratones, el estrés activa nervios
// simpáticos que liberan noradrenalina y agotan las células madre de melanocitos del folículo. El tallo del pelo es tejido muerto.
export const T = {
  maria: 2.25, // María
  final: 6.25, // final
  melanocitos: 10.33, // melanocitos
  raiz: 12.80, // raíz
  harvard: 15.13, // Harvard
  noradrenalina: 18.25, // noradrenalina
  agotaba: 21.24, // agotaba
  blanco: 25.60, // blanco
  genes: 30.69, // genes
  yp: 31.95, // ¿Y
  muerto: 35.42, // muerto
  eso: 37.34, // eso
  fin: 39.05, // FIN
};

const FONDO = "#24203A";
const CAFE = "#5A3A22";

// Un pelo con raíz: `canas` 0..1 aclara el tramo nuevo (abajo) hacia blanco
const Pelo: React.FC<{ readonly x: number; readonly y: number; readonly h?: number; readonly canas?: number; readonly celulas?: number }> = ({ x, y, h = 520, canas = 0, celulas = 1 }) => {
  const nuevo = `rgb(${Math.round(90 + 150 * canas)},${Math.round(58 + 182 * canas)},${Math.round(34 + 206 * canas)})`;
  return (
    <g>
      <rect x={-60} y={y} width={1200} height={8} fill="#E8B898" opacity={0.6} />
      <rect x={x - 14} y={y - h} width={28} height={h * 0.55} rx={14} fill={CAFE} />
      <rect x={x - 14} y={y - h * 0.47} width={28} height={h * 0.47 + 40} rx={14} fill={nuevo} />
      <ellipse cx={x} cy={y + 70} rx={50} ry={60} fill="#C88A70" />
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={x - 40 + i * 20} cy={y + 120 + (i % 2) * 14} r={12} fill={C.yellow} opacity={celulas} />
      ))}
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <circle cx={540} cy={1120} r={190} fill="#F0C8A0" />
    <path d="M 340 1080 C 340 820 740 820 740 1080 C 700 960 600 930 540 940 C 470 930 380 960 340 1080 Z" fill="#E8E8F0" />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M ${430 + i * 90} ${920 + 6 * Math.sin(t * 3 + i)} q -20 -60 10 -110`} stroke="#E8E8F0" strokeWidth={10} fill="none" />
    ))}
    <Emoji x={540} y={1150} s={120}>
      😰
    </Emoji>
    <Texto x={840} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿el estrés te saca canas?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.maria], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. María Antonieta encaneció en una noche + bucle abierto (¿es posible?)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const blanco = interpolate(t, [T.maria + 1, T.maria + 2.6], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.maria, T.melanocitos], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <ellipse cx={540} cy={1000} rx={210} ry={260} fill={`rgb(${Math.round(200 + 40 * blanco)},${Math.round(160 + 80 * blanco)},${Math.round(90 + 150 * blanco)})`} />
      <circle cx={540} cy={1150} r={140} fill="#F0C8A0" />
      <Emoji x={850} y={800} s={110} op={aparece(t, T.maria + 0.8)}>
        🌙
      </Emoji>
      <Texto x={540} y={1420} size={40} color={C.white} op={aparece(t, T.maria)}>
        María Antonieta, 1793
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.melanocitos} texto="¿en una noche? al final" />
    </Lienzo>
  );
};

// C. El color lo ponen los melanocitos, que nacen de células madre en la raíz
export const Color: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.melanocitos, T.harvard], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Pelo x={540} y={1180} />
        <circle cx={540} cy={1310} r={110} fill="none" stroke={C.yellow} strokeWidth={6} opacity={aparece(t, T.raiz)} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.melanocitos)}>
          {t < T.raiz ? "melanocitos: dan el color" : "nacen de células madre en la raíz"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.raiz} x={540} y={1300} r={220} color={C.yellow} />
    </>
  );
};

// D. Harvard 2020: ratones estresados, los nervios liberan noradrenalina, agotan las células madre -> pelo blanco
export const Harvard: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const celulas = interpolate(t, [T.agotaba, T.agotaba + 1.5], [1, 0], clamp);
  const canas = interpolate(t, [T.blanco - 0.8, T.blanco + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.harvard, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        {t < T.noradrenalina ? (
          <g opacity={aparece(t, T.harvard)}>
            <Emoji x={540} y={1060} s={260}>
              🐭
            </Emoji>
            <Emoji x={760} y={880} s={110}>
              💢
            </Emoji>
          </g>
        ) : (
          <g>
            <Pelo x={420} y={1180} canas={canas} celulas={celulas} />
            <path d={`M 900 820 C 760 900 820 1100 520 1300`} stroke={C.orange} strokeWidth={10} fill="none" strokeDasharray="20 14" strokeDashoffset={-t * 60} />
            <Texto x={860} y={790} size={34} color={C.orange}>
              nervio
            </Texto>
          </g>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.harvard)}>
          {t < T.noradrenalina ? "Harvard, 2020: ratones estresados" : t < T.agotaba ? "los nervios sueltan noradrenalina" : t < T.blanco ? "se agotan las células del color" : t < T.genes ? "el pelo nuevo sale blanco" : "pero mandan genes y edad"}
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.noradrenalina + 0.3} x={520} y={1300} color={C.orange} />
      <Destello t={t} d={T.blanco} x={420} y={1000} tam={120} color={C.white} />
    </>
  );
};

// E. ¿Y en una noche? Imposible: el pelo que ya creció está muerto y no cambia de color
export const Noche: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Pelo x={540} y={1180} celulas={0.4} />
        <rect x={500} y={660 + 60} width={80} height={290} rx={20} fill="none" stroke={C.red} strokeWidth={6} opacity={aparece(t, T.muerto)} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.muerto ? "¿y en una noche?" : "imposible"}
        </Texto>
        <Tarjeta x={160} y={1400} w={760} h={100} op={aparece(t, T.muerto)}>
          <Texto x={540} y={1466} size={40} color={C.yellow}>
            el pelo que ya creció está muerto
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.muerto} x={540} y={860} tam={120} color={C.red} />
    </>
  );
};

// F. Cierre: por eso el estrés te saca canas (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
