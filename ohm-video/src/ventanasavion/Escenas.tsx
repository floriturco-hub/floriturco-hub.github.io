import { interpolate } from "remotion";
import { Destello, Onda, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Flecha, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/ventanasavion/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). De Havilland Comet (1954); aviones genéricos, sin aerolíneas.
export const T = {
  cuadradas: 0.90, // cuadradas
  ventanillas: 2.46, // ventanillas
  esquinas: 4.12, // esquinas
  final: 5.66, // final
  agujerito: 7.32, // agujerito
  anos: 8.52, // años
  comet: 9.62, // Comet
  reaccion: 11.86, // reacción
  cuadradas2: 13.68, // cuadradas
  rompieron: 16.96, // rompieron
  presurizar: 18.70, // presurizar
  cabina: 20.26, // cabina
  tension: 21.56, // tensión
  esquinas2: 22.82, // esquinas
  grietas: 23.86, // grietas
  fuselaje: 25.62, // fuselaje
  curvas: 26.66, // curvas
  reparten: 27.10, // reparten
  agujerito2: 29.06, // agujerito
  medio: 30.92, // medio
  presion: 32.06, // presión
  exterior: 33.42, // exterior
  empane: 35.86, // empañe
  eso: 36.72, // eso
  fin: 38.28, // FIN
};

// Ventana: radio de esquina; estres = 0..1 (rojo en esquinas)
const Ventana: React.FC<{ readonly x: number; readonly y: number; readonly w?: number; readonly h?: number; readonly radio: number; readonly estres?: number; readonly grieta?: number; readonly reparte?: number }> = ({
  x, y, w = 200, h = 280, radio, estres = 0, grieta = 0, reparte = 0,
}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2 - 20} y={-h / 2 - 20} width={w + 40} height={h + 40} rx={radio + 20} fill="#C8CED8" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={radio} fill="#5FA8E8" />
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy], i) => (
      <g key={i}>
        <circle cx={sx * (w / 2 - radio * 0.3)} cy={sy * (h / 2 - radio * 0.3)} r={30 + 20 * estres} fill={C.red} opacity={estres * 0.7} filter="url(#brillo)" />
        {grieta > 0 ? <path d={`M ${sx * (w / 2 + 20)} ${sy * (h / 2 + 20)} l ${sx * 40 * grieta} ${sy * 20 * grieta} l ${sx * 20 * grieta} ${sy * 50 * grieta}`} stroke="#1A1A1A" strokeWidth={5} fill="none" /> : null}
      </g>
    ))}
    <rect x={-w / 2 - 20} y={-h / 2 - 20} width={w + 40} height={h + 40} rx={radio + 20} fill="none" stroke="#FFB04A" strokeWidth={10} opacity={reparte * 0.8} filter="url(#brillo)" />
  </g>
);

const Avion: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly cuadradas?: boolean; readonly infla?: number }> = ({ x, y, s = 1, cuadradas = false, infla = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s} ${s * (1 + 0.05 * infla)})`}>
    <path d="M -420 -60 L 360 -60 Q 460 -50 480 0 Q 460 50 360 60 L -420 60 Q -460 0 -420 -60 Z" fill="#E9EEF5" />
    <path d="M -380 -60 L -440 -170 L -360 -170 L -280 -60 Z" fill="#C8CED8" />
    <path d="M -60 40 L -200 200 L -100 200 L 80 40 Z" fill="#C8CED8" />
    {new Array(9).fill(0).map((_, i) => (
      <rect key={i} x={-300 + i * 70} y={-30} width={36} height={cuadradas ? 34 : 40} rx={cuadradas ? 3 : 16} fill="#3A6AA8" />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Ventana x={300} y={1000} radio={8} />
    <Cruz x={300} y={1000} s={90} />
    <Ventana x={780} y={1000} radio={90} />
    <Texto x={540} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
    <path d={`M 140 ${1300 + 6 * Math.sin(t * 2)} q 400 -40 800 0`} stroke="#5FC8FF" strokeWidth={4} fill="none" opacity={0.4} />
  </>
);

// A. Gancho: ¿por qué no hay ventanas cuadradas?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.ventanillas], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#5FC8FF" />
    </>
  );
};

// B. Todas las ventanillas tienen esquinas redondeadas + bucle abierto (para qué sirve el agujerito)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ventanillas, T.anos], [1, 1.05])}>
        <Avion x={540} y={1000} s={1.05} />
        <Texto x={540} y={1300} size={40} color={C.white} op={aparece(t, T.esquinas)}>
          esquinas redondeadas
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.anos} texto="para qué sirve el agujerito: al final" />
      </Lienzo>
    </>
  );
};

// C. Años 50: el Comet británico, primer avión comercial a reacción, con ventanas casi cuadradas; en 1954 dos se rompieron en vuelo
export const Comet: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const s = sacudida(t, T.rompieron, 14, 0.4);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.anos, T.presurizar], [1, 1.05])} dx={s.dx} dy={s.dy}>
        <Cifra x={540} y={680} texto="Comet" sub="primer avión comercial a reacción" op={aparece(t, T.comet - 0.2)} color={C.yellow} w={680} />
        <Avion x={540} y={1050} s={1.05} cuadradas />
        <g opacity={aparece(t, T.cuadradas2)}>
          <circle cx={295} cy={1035} r={70} fill="none" stroke={C.yellow} strokeWidth={6} />
          <Texto x={295} y={935} size={34} color={C.yellow}>
            casi cuadradas
          </Texto>
        </g>
        <path d="M 330 1000 L 360 980 L 350 960 L 385 945 M 330 1070 L 365 1090 L 350 1110 L 390 1130" stroke={C.red} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - interpolate(t, [T.rompieron - 0.1, T.rompieron + 0.5], [0, 1], clamp)} />
        <Texto x={540} y={1360} size={44} color={C.red} op={aparece(t, T.rompieron)}>
          1954: dos se rompieron en vuelo
        </Texto>
      </Lienzo>
      <Flash t={t} d={T.rompieron} color={C.red} />
    </>
  );
};

// D. Presurizar en cada viaje concentra la tensión en las esquinas: grietas que rompen el fuselaje; las curvas la reparten
export const Tension: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const infla = 0.5 + 0.5 * Math.sin((t - T.presurizar) * 4);
  const estres = aparece(t, T.esquinas2 - 0.3) * (0.6 + 0.4 * infla);
  const grieta = interpolate(t, [T.grietas, T.fuselaje + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.presurizar, T.agujerito2], [1, 1.04])}>
        <g opacity={1 - aparece(t, T.tension - 0.3)}>
          <Avion x={540} y={1000} s={1} infla={infla} />
          <Texto x={540} y={1300} size={36} color={C.white} op={aparece(t, T.cabina)}>
            presurizar y despresurizar en cada viaje
          </Texto>
        </g>
        <g opacity={aparece(t, T.tension - 0.3)}>
          <Ventana x={300} y={1000} radio={8} estres={estres} grieta={grieta} />
          <Ventana x={780} y={1000} radio={90} reparte={aparece(t, T.reparten)} />
          <Texto x={300} y={1240} size={32} color={C.red} op={aparece(t, T.grietas)}>
            grietas en las esquinas
          </Texto>
          <Texto x={780} y={1240} size={32} color="#FFB04A" op={aparece(t, T.curvas)}>
            las curvas la reparten
          </Texto>
          <Texto x={540} y={640} size={44} color={C.red} op={aparece(t, T.esquinas2)}>
            la tensión se concentra
          </Texto>
        </g>
      </Lienzo>
      <Onda t={t} d={T.fuselaje} x={300} y={1000} r={200} color={C.red} />
    </>
  );
};

// E. El agujerito está en el cristal del medio: equilibra la presión, el exterior soporta la carga y no se empaña
export const Agujerito: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.agujerito2, T.eso], [1, 1.05])}>
        {/* tres cristales de perfil */}
        {[["exterior", 360, "#5FA8E8"], ["medio", 540, "#8AC0F0"], ["interior", 720, "#BFE0FF"]].map(([n, x, c], i) => (
          <g key={n as string} opacity={aparece(t, T.agujerito2 + i * 0.15)}>
            <rect x={(x as number) - 14} y={760} width={28} height={520} rx={10} fill={c as string} />
            <Texto x={x as number} y={1340} size={30} color={C.white}>
              {n as string}
            </Texto>
          </g>
        ))}
        <circle cx={540} cy={1180} r={12} fill="#0B091D" stroke={C.yellow} strokeWidth={4} opacity={aparece(t, T.medio)} />
        <Flecha x1={620} y1={1180} x2={560} y2={1180} color={C.cyan} op={aparece(t, T.presion)} grosor={6} />
        <Flecha x1={520} y1={1180} x2={420} y2={1180} color={C.cyan} op={aparece(t, T.presion)} grosor={6} />
        <g opacity={aparece(t, T.exterior)}>
          {[860, 960, 1060].map((y) => (
            <Flecha key={y} x1={200} y1={y} x2={340} y2={y} color={C.orange} grosor={6} />
          ))}
          <Texto x={200} y={820} size={30} color={C.orange}>
            la carga
          </Texto>
        </g>
        <Texto x={540} y={660} size={40} color={C.yellow} op={aparece(t, T.agujerito2)}>
          el agujerito
        </Texto>
        <Visto x={860} y={900} s={44} op={aparece(t, T.empane)} />
        <Texto x={860} y={990} size={30} color={C.cyan} op={aparece(t, T.empane)}>
          sin empañarse
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.medio} x={540} y={1180} tam={70} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso no hay ventanas cuadradas (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
