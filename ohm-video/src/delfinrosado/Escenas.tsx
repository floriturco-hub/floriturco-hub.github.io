import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/delfinrosado/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Boto (Inia geoffrensis): nace gris; rosado por capilares y cicatrices de peleas; leyenda amazónica.
export const T = {
  amazonia: 3.06, // Amazonía
  brasil: 3.78, // Brasil
  rosa: 6.25, // rosa
  final: 7.64, // final
  boto: 10.69, // boto
  nace: 12.80, // Nace
  gris: 13.13, // gris
  anos: 14.76, // años
  piel: 15.64, // piel
  vasos: 17.38, // vasos
  cicatrices: 21.20, // cicatrices
  machos: 22.40, // machos
  mordidas: 23.24, // mordidas
  herida: 24.36, // herida
  hembras: 29.02, // hembras
  yl: 29.82, // ¿Y
  noche: 31.64, // noche
  hombre: 32.80, // hombre
  blanco: 34.36, // blanco
  sombrero: 35.13, // sombrero
  agujero: 36.22, // agujero
  fiestas: 38.04, // fiestas
  eso: 39.85, // eso
  fin: 41.53, // FIN
};

const RIO = "#6A5A3A";
const ROSA = "#F49AB0";

// Delfín de río de perfil; `color` del cuerpo; `marcas` cicatrices 0-1
const Delfin: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly color: string; readonly s?: number; readonly marcas?: number }> = ({ x, y, t, color, s = 1, marcas = 0 }) => (
  <g transform={`translate(${x} ${y + 12 * Math.sin(t * 1.5)}) scale(${s})`}>
    <path d={`M 230 -10 L 310 ${-60 + 10 * Math.sin(t * 3)} L 300 ${50 + 10 * Math.sin(t * 3)} Z`} fill={color} />
    <path d="M -230 0 Q -150 -110 40 -90 Q 200 -70 240 -10 Q 200 60 40 70 Q -150 80 -230 0 Z" fill={color} />
    <path d="M -230 0 L -330 -10 Q -340 10 -320 18 L -230 16 Z" fill={color} />
    <path d="M -230 -10 Q -200 -90 -150 -80" stroke={color} strokeWidth={6} fill="none" />
    <path d="M 10 -88 Q 40 -120 80 -84" fill={color} />
    <circle cx={-200} cy={-14} r={7} fill="#2A1A1A" />
    <g opacity={marcas}>
      {[[-60, -40], [0, -20], [60, -50], [120, -10], [-20, 30]].map(([cx, cy], i) => (
        <path key={i} d={`M ${cx - 25} ${cy} l 50 ${i % 2 ? 10 : -10}`} stroke="#E8607A" strokeWidth={6} strokeLinecap="round" />
      ))}
    </g>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={RIO} />
    <Delfin x={560} y={1100} t={t} color={ROSA} />
    <Texto x={540} y={820} size={140} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué este delfín es rosado?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.amazonia], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={ROSA} />
    </>
  );
};

// B. Ríos de la Amazonía (Brasil y Perú): un delfín rosa chicle + bucle abierto (la leyenda)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.amazonia, T.boto], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={RIO} />
      <rect x={-60} y={560} width={1200} height={180} fill="#2A5A2A" />
      <Delfin x={560} y={1100} t={t} color={ROSA} s={aparece(t, T.rosa) * 0.3 + 0.7} />
      <Tarjeta x={190} y={780} w={700} h={100} op={aparece(t, T.brasil)}>
        <Texto x={540} y={846} size={42} color={C.yellow}>
          Amazonía: Brasil y Perú
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.boto} texto="la leyenda que cuentan sobre él: al final" />
    </Lienzo>
  );
};

// C. El boto nace gris y se vuelve rosado con los años; piel fina con muchos vasos sanguíneos
export const Gris: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.gris, T.anos + 0.6], [0, 1], clamp);
  const col = k < 0.5 ? "#8A8A94" : ROSA;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.boto, T.cicatrices], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={RIO} />
        <Tarjeta x={290} y={600} w={500} h={100} op={aparece(t, T.boto)}>
          <Texto x={540} y={666} size={46} color={C.yellow}>
            el boto
          </Texto>
        </Tarjeta>
        <Delfin x={560} y={950} t={t} color={col} s={0.6 + 0.3 * k} />
        <Texto x={540} y={1160} size={38} color={C.white} op={aparece(t, T.nace)}>
          {k < 0.5 ? "nace gris" : "rosado con los años"}
        </Texto>
        <g opacity={aparece(t, T.piel)}>
          <circle cx={540} cy={1340} r={110} fill="#F8C0CC" stroke={C.white} strokeWidth={5} />
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M ${450 + i * 10} ${1290 + i * 30} q 45 -20 90 0 t 90 0`} stroke="#D8304A" strokeWidth={5} fill="none" opacity={aparece(t, T.vasos)} />
          ))}
        </g>
      </Lienzo>
      <Destello t={t} d={T.anos} x={560} y={950} tam={90} color={ROSA} />
    </>
  );
};

// D. Lo que más lo pinta: cicatrices de peleas entre machos; cada herida sana más rosada. Machos más rosados que hembras
export const Cicatrices: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cicatrices, T.yl], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={RIO} />
        <Tarjeta x={290} y={600} w={500} h={100} op={aparece(t, T.cicatrices)}>
          <Texto x={540} y={666} size={46} color="#E8607A">
            cicatrices
          </Texto>
        </Tarjeta>
        <g opacity={1 - aparece(t, T.hembras)}>
          <Delfin x={380} y={960} t={t} color={ROSA} s={0.6} marcas={aparece(t, T.herida)} />
          <g transform="scale(-1 1) translate(-1080 0)">
            <Delfin x={380} y={1160} t={t + 1} color={ROSA} s={0.6} marcas={aparece(t, T.herida)} />
          </g>
          <Texto x={540} y={1400} size={38} color={C.white} op={aparece(t, T.mordidas)}>
            los machos pelean a mordidas
          </Texto>
        </g>
        <g opacity={aparece(t, T.hembras)}>
          <Delfin x={540} y={900} t={t} color="#F070A0" s={0.6} marcas={1} />
          <Texto x={540} y={1030} size={34} color={C.white}>
            macho
          </Texto>
          <Delfin x={540} y={1200} t={t + 2} color="#C8A0A8" s={0.55} />
          <Texto x={540} y={1330} size={34} color={C.white}>
            hembra
          </Texto>
        </g>
      </Lienzo>
      <Onda t={t} d={T.herida} x={540} y={1060} r={300} color="#E8607A" />
    </>
  );
};

// E. ¿Y la leyenda? De noche se vuelve un hombre elegante de blanco, con sombrero para esconder el agujero, y va a las fiestas
export const Leyenda: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const hombre = aparece(t, T.hombre);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yl, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#141A3A" />
        <circle cx={860} cy={720} r={70} fill="#F4F0D0" opacity={aparece(t, T.noche)} filter="url(#brillo)" />
        <g opacity={1 - hombre}>
          <Delfin x={540} y={1150} t={t} color={ROSA} s={0.7} />
        </g>
        <g opacity={hombre} transform="translate(540 1050)">
          <rect x={-70} y={-60} width={140} height={260} rx={30} fill={C.white} opacity={aparece(t, T.blanco) * 0.7 + 0.3} />
          <rect x={-50} y={200} width={40} height={140} fill={C.white} />
          <rect x={10} y={200} width={40} height={140} fill={C.white} />
          <circle cx={0} cy={-110} r={55} fill="#D8A080" />
          <g opacity={aparece(t, T.sombrero)}>
            <ellipse cx={0} cy={-150} rx={95} ry={18} fill={C.white} />
            <rect x={-55} y={-230} width={110} height={80} rx={10} fill={C.white} />
            <rect x={-55} y={-170} width={110} height={14} fill="#3A2A2A" />
          </g>
        </g>
        <Texto x={540} y={650} size={44} color={C.yellow} op={aparece(t, T.yl)}>
          ¿y la leyenda?
        </Texto>
        <Texto x={540} y={1460} size={36} color={C.white} op={aparece(t, T.agujero)}>
          el sombrero esconde su agujero
        </Texto>
        <g opacity={aparece(t, T.fiestas)}>
          {Array.from({ length: 6 }, (_, i) => (
            <circle key={i} cx={150 + i * 160} cy={800 + 20 * Math.sin(t * 3 + i)} r={10} fill={["#F4D040", ROSA, C.cyan][i % 3]} />
          ))}
        </g>
      </Lienzo>
      <Particulas t={t} d={T.hombre} x={540} y={1050} n={22} color={ROSA} semilla="boto" />
    </>
  );
};

// F. Cierre: por eso este delfín es rosado (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
