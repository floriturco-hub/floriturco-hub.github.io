import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/renosojos/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Tapetum lucidum del reno: dorado en verano, azul en invierno (Stokkan et al., 2013): la
// dilatación prolongada eleva la presión intraocular y compacta las fibras de colágeno. Los renos ven ultravioleta (Hogg, 2011).
export const T = {
  renos: 2.33, // renos
  final: 6.04, // final
  retina: 8.51, // retina
  gatos: 11.42, // gatos
  invierno: 12.36, // invierno
  pupilas: 15.13, // pupilas
  presion: 18.44, // presión
  apretadas: 21.75, // apretadas
  azul: 22.84, // azul
  polar: 28.04, // polar
  yp: 28.73, // ¿Y
  ultravioleta: 30.33, // ultravioleta
  liquenes: 32.22, // líquenes
  lobos: 33.53, // lobos
  eso: 36.29, // eso
  fin: 38.04, // FIN
};

const DORADO = "#E8B83A";
const AZUL = "#3A9AFF";

// Cabeza de reno de perfil con el ojo de color `ojo`
const Reno: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly ojo: string; readonly brillo?: number }> = ({ x, y, s = 1, ojo, brillo = 0.6 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -60 -120 C -120 -260 -40 -300 -80 -380 M -70 -230 L -150 -270 M -75 -310 L -20 -360" stroke="#8A6A4A" strokeWidth={16} fill="none" strokeLinecap="round" />
    <path d="M 40 -120 C 60 -260 140 -280 120 -380 M 70 -240 L 150 -260 M 110 -320 L 60 -370" stroke="#8A6A4A" strokeWidth={16} fill="none" strokeLinecap="round" />
    <path d="M -80 -100 C -120 0 -60 120 120 160 C 200 170 230 120 200 80 C 140 0 120 -80 60 -120 Z" fill="#9A7A5A" />
    <ellipse cx={200} cy={110} rx={36} ry={28} fill="#3A2A2A" />
    <path d="M -80 -100 C -80 -40 -120 60 -100 260 L 60 260 C 40 120 40 0 60 -120 Z" fill="#8A6A4A" />
    <circle cx={60} cy={-10} r={36} fill="#1A1A1A" />
    <circle cx={60} cy={-10} r={24} fill={ojo} opacity={brillo} />
    <circle cx={72} cy={-22} r={7} fill="#FFFFFF" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill="#1A2238" />
    <Reno x={480} y={1180} s={1.1} ojo={Math.sin(t * 2) > 0 ? DORADO : AZUL} brillo={0.9} />
    <Texto x={760} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué sus ojos cambian de color?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.renos], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Dorados en verano y azules en invierno + bucle abierto (qué más pueden ver)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.renos, T.retina], [1, 1.05])}>
      <rect x={-60} y={560} width={540} height={960} fill="#6AA84A" />
      <rect x={480} y={560} width={660} height={960} fill="#D8E8F8" />
      <g opacity={aparece(t, T.renos + 0.6)}>
        <circle cx={260} cy={1000} r={150} fill="#1A1A1A" />
        <circle cx={260} cy={1000} r={110} fill={DORADO} />
        <Texto x={260} y={1240} size={44} color="#1A3A1A">
          verano
        </Texto>
      </g>
      <g opacity={aparece(t, T.renos + 1.8)}>
        <circle cx={800} cy={1000} r={150} fill="#1A1A1A" />
        <circle cx={800} cy={1000} r={110} fill={AZUL} />
        <Texto x={800} y={1240} size={44} color="#1A2A4A">
          invierno
        </Texto>
      </g>
      <BucleAbierto t={t} d={T.final} hasta={T.retina} texto="qué más pueden ver: al final" />
    </Lienzo>
  );
};

// C. Detrás de la retina, una capa que refleja la luz como la de los gatos; en el invierno ártico las pupilas pasan meses abiertas
export const Capa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const pup = interpolate(t, [T.pupilas - 0.3, T.pupilas + 1], [50, 120], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.retina, T.presion], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#0E1428" />
        <circle cx={540} cy={1080} r={300} fill="#F0F0F0" />
        <path d="M 540 780 A 300 300 0 0 1 540 1380" stroke={DORADO} strokeWidth={34} fill="none" opacity={aparece(t, T.retina)} />
        <ellipse cx={260} cy={1080} rx={40} ry={pup} fill="#1A1A1A" />
        {[0, 1, 2].map((i) => {
          const p = ((t - T.retina) * 0.6 + i / 3) % 1;
          return (
            <g key={i} opacity={aparece(t, T.retina + 0.5)}>
              <line x1={-40} y1={1040 + i * 40} x2={-40 + Math.min(p * 2, 1) * 860} y2={1040 + i * 40} stroke={C.yellow} strokeWidth={6} />
              <line x1={820} y1={1040 + i * 40} x2={820 - Math.max(0, p * 2 - 1) * 860} y2={1040 + i * 40 - 20} stroke={DORADO} strokeWidth={6} opacity={p > 0.5 ? 1 : 0} />
            </g>
          );
        })}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.retina)}>
          una capa que refleja la luz
        </Texto>
        <Tarjeta x={190} y={1420} w={700} h={90} op={aparece(t, T.invierno)}>
          <Texto x={540} y={1480} size={38} color={C.cyan}>
            invierno ártico: casi sin sol
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.gatos} x={800} y={1080} tam={100} color={DORADO} />
    </>
  );
};

// D. La presión aprieta las fibras de la capa: reflejan azul y dispersan más la poca luz; ven mejor en la noche polar
export const Fibras: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const g = interpolate(t, [T.presion, T.apretadas + 0.6], [44, 22], clamp);
  const col = t > T.azul ? AZUL : DORADO;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.presion, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#0E1428" />
        {Array.from({ length: 12 }, (_, i) => (
          <line key={i} x1={200} y1={820 + i * g} x2={880} y2={820 + i * g} stroke={col} strokeWidth={10} strokeLinecap="round" />
        ))}
        {[-1, 1].map((d) => (
          <path key={d} d={`M ${540 + d * 420} 1080 l ${-d * 60} -30 l 0 60 Z`} fill={C.red} opacity={aparece(t, T.presion)} transform={`translate(${-d * 20 * Math.sin(t * 4)} 0)`} />
        ))}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.presion)}>
          {t < T.azul ? "la presión aprieta las fibras" : "reflejan azul"}
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.polar - 0.8)}>
          <Texto x={540} y={1466} size={40} color={AZUL}>
            mejor visión en la noche polar
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.azul} x={540} y={1060} tam={140} color={AZUL} />
    </>
  );
};

// E. ¿Y qué más ven? Ultravioleta: en la nieve, líquenes y lobos se ven oscuros
export const Ultravioleta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const uv = aparece(t, T.ultravioleta);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={uv > 0.5 ? "#C8B8F8" : "#E8F0FA"} />
        <g opacity={aparece(t, T.liquenes)}>
          {[220, 380, 520].map((x, i) => (
            <ellipse key={x} cx={x} cy={1280 + (i % 2) * 40} rx={60} ry={26} fill={uv > 0.5 ? "#2A1A3A" : "#C8D8B8"} />
          ))}
          <Texto x={370} y={1400} size={34} color="#2A1A3A">
            líquenes
          </Texto>
        </g>
        <g opacity={aparece(t, T.lobos)} transform={`translate(${800 - 20 * Math.sin(t)} 1180)`}>
          <ellipse cx={0} cy={0} rx={120} ry={56} fill={uv > 0.5 ? "#2A1A3A" : "#F0F0F0"} />
          <circle cx={120} cy={-40} r={44} fill={uv > 0.5 ? "#2A1A3A" : "#F0F0F0"} />
          <path d="M 110 -80 l 10 -36 l 16 30 Z" fill={uv > 0.5 ? "#2A1A3A" : "#F0F0F0"} />
          {[-80, -40, 40, 80].map((dx) => (
            <rect key={dx} x={dx - 10} y={30} width={20} height={70} fill={uv > 0.5 ? "#2A1A3A" : "#F0F0F0"} />
          ))}
          <Texto x={0} y={160} size={34} color="#2A1A3A">
            lobo
          </Texto>
        </g>
        <Texto x={540} y={650} size={44} color="#1A1A3A" op={aparece(t, T.yp)}>
          ¿y qué más ven?
        </Texto>
        <Tarjeta x={190} y={760} w={700} h={100} op={uv}>
          <Texto x={540} y={826} size={44} color="#B87AFF">
            luz ultravioleta
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.ultravioleta} x={540} y={1100} r={380} color="#B87AFF" />
    </>
  );
};

// F. Cierre: por eso sus ojos cambian de color (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
