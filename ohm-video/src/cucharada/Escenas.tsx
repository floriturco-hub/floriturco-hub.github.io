import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cucharada/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Densidad de una estrella de neutrones: ~4×10¹⁷ kg/m³ (5 ml ≈ 2×10⁹ t).
export const T = {
  cucharada: 0.80, // cucharada
  gris: 3.12, // gris
  tierra: 4.72, // Tierra
  final: 5.60, // final
  materia: 7.96, // materia
  neutrones: 9.22, // neutrones
  gigante: 11.48, // gigante
  explota: 11.88, // explota
  colapsa: 13.06, // colapsa
  masa: 14.08, // masa
  sol: 15.04, // Sol
  veinte: 16.90, // 20
  ciudad: 18.90, // ciudad
  atomos: 19.76, // átomos
  vacio: 22.18, // vacío
  pegados: 24.08, // pegados
  cucharadita2: 26.80, // cucharadita
  miles: 27.94, // miles
  compararla: 30.76, // compararla
  humanidad: 32.82, // humanidad
  cuatro: 34.04, // cuatro
  eso: 35.36, // Eso
  fin: 36.82, // FIN
};

const GRIS = "#A8B4D8";

const Cuchara: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t?: number; readonly r?: number }> = ({ x, y, s = 1, t = 0, r = -20 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={60} y={-14} width={340} height={28} rx={14} fill="#C8CED8" />
    <ellipse cx={0} cy={0} rx={110} ry={70} fill="#E9EEF5" />
    <ellipse cx={0} cy={-6} rx={84} ry={46} fill={GRIS} filter="url(#brillo)" opacity={0.85 + 0.15 * Math.sin(t * 4)} />
    {[0, 1, 2, 3, 4].map((i) => (
      <circle key={i} cx={-50 + i * 25} cy={-10 + 8 * Math.sin(i + t * 3)} r={5} fill="#FFFFFF" opacity={0.7} />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Cuchara x={440} y={1060} s={1.5} t={t} />
    <Texto x={860} y={780} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cuánto pesa esta cucharada?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.gris], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={GRIS} />
    </>
  );
};

// B. Parece algo gris, pero no es de la Tierra + bucle abierto (con qué compararla)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.gris, T.materia], [1, 1.05])}>
        <Cuchara x={440} y={1080} s={1.4} t={t} />
        <Texto x={540} y={1400} size={44} color={C.cyan} op={aparece(t, T.tierra)}>
          no es de la Tierra
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.materia} texto="con qué la podrías comparar: al final" />
      </Lienzo>
    </>
  );
};

// C. Estrella de neutrones: una estrella gigante explota y su centro colapsa
export const Estrella: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ex = aparece(t, T.explota);
  const col = interpolate(t, [T.colapsa - 0.2, T.colapsa + 0.6], [1, 0.12], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.materia, T.masa], [1, 1.05])}>
        <circle cx={540} cy={1040} r={260 * (ex > 0.5 ? col : 1)} fill={ex > 0.5 ? "#C8E0FF" : "#F87A3A"} filter="url(#brillo)" opacity={aparece(t, T.materia)} />
        <circle cx={540} cy={1040} r={(160 + 160 * ex) * (1 - aparece(t, T.colapsa + 0.6))} fill="none" stroke="#F8C848" strokeWidth={30} opacity={ex * 0.7} />
        <Texto x={540} y={680} size={44} color={C.cyan} op={aparece(t, T.neutrones)}>
          estrella de neutrones
        </Texto>
        <Texto x={540} y={1440} size={38} color={C.white} op={aparece(t, T.colapsa)}>
          su centro colapsa
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.explota} x={540} y={1040} tam={200} color="#F8C848" />
      <Particulas t={t} d={T.explota} x={540} y={1040} n={40} semilla="sn" velocidad={600} gravedad={0} vida={1} duracion={0.2} colores={["#F8C848", C.orange, "#FFFFFF"]} />
    </>
  );
};

// D. Más masa que el Sol en una bola de unos 20 km: el tamaño de una ciudad
export const Ciudad: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.masa, T.atomos], [1, 1.05])}>
        <g opacity={aparece(t, T.sol - 0.3) * (1 - aparece(t, T.veinte - 0.3))}>
          <circle cx={540} cy={1040} r={260} fill="#F8C848" filter="url(#brillo)" />
          <Texto x={540} y={1060} size={50} color="#5A3A10">
            masa del Sol
          </Texto>
        </g>
        <g opacity={aparece(t, T.veinte - 0.3)}>
          {new Array(9).fill(0).map((_, i) => (
            <rect key={i} x={170 + i * 82} y={1300 - (60 + random(`ci${i}`) * 200)} width={70} height={60 + random(`ci${i}`) * 200} fill="#3A4060" />
          ))}
          <circle cx={540} cy={1060} r={150} fill="#C8E0FF" filter="url(#brillo)" />
          <rect x={-60} y={1300} width={1200} height={10} fill="#5A6080" />
        </g>
        <Cifra x={540} y={720} texto="~20 km" sub="el tamaño de una ciudad" op={aparece(t, T.veinte - 0.2)} color={C.cyan} w={520} />
      </Lienzo>
    </>
  );
};

// E. Los átomos se aplastan: sin espacio vacío, neutrones pegados
export const Atomos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.vacio - 0.2, T.pegados + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.atomos, T.cucharadita2], [1, 1.05])}>
        <g opacity={1 - k}>
          <circle cx={540} cy={1040} r={280} fill="none" stroke={C.cyan} strokeWidth={4} strokeDasharray="10 10" />
          <circle cx={540} cy={1040} r={20} fill={C.red} />
          <circle cx={540 + 280 * Math.cos(t * 2)} cy={1040 + 280 * Math.sin(t * 2)} r={12} fill={C.cyan} />
          <Texto x={540} y={1380} size={36} color={C.grey}>
            átomo normal: casi todo vacío
          </Texto>
        </g>
        <g opacity={k}>
          {new Array(49).fill(0).map((_, i) => (
            <circle key={i} cx={360 + (i % 7) * 60 + (Math.floor(i / 7) % 2) * 30} cy={860 + Math.floor(i / 7) * 52} r={30} fill={GRIS} stroke="#5A6080" strokeWidth={3} />
          ))}
          <Texto x={540} y={1300} size={36} color={GRIS}>
            neutrones pegados
          </Texto>
        </g>
        <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.atomos)}>
          los átomos se aplastan
        </Texto>
      </Lienzo>
    </>
  );
};

// F. Una cucharadita pesaría miles de millones de toneladas
export const Peso: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const s = sacudida(t, T.miles, 16, 0.5);
  const hunde = interpolate(t, [T.miles - 0.2, T.miles + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cucharadita2, T.compararla], [1, 1.05])} dx={s.dx} dy={s.dy}>
        <rect x={300} y={1180 + 60 * hunde} width={480} height={40} rx={10} fill="#8A90A4" />
        <rect x={500} y={1220 + 60 * hunde} width={80} height={120 - 60 * hunde} fill="#5A6070" />
        <Cuchara x={470} y={1140 + 60 * hunde} s={0.9} t={t} r={0} />
        <Cifra x={540} y={760} texto="miles de millones" sub="de toneladas" op={aparece(t, T.miles - 0.2)} color={C.yellow} w={700} />
      </Lienzo>
      <Onda t={t} d={T.miles} x={540} y={1200} r={360} color={C.yellow} />
    </>
  );
};

// G. Pesaría más que toda la humanidad junta: unas cuatro veces más
export const Humanidad: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ang = interpolate(t, [T.humanidad, T.cuatro + 0.5], [0, -14], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.compararla, T.eso], [1, 1.06])}>
        <g transform="translate(540 1120)">
          <path d="M -30 220 L 30 220 L 8 0 L -8 0 Z" fill="#8A90A4" />
          <g transform={`rotate(${ang})`}>
            <rect x={-380} y={-10} width={760} height={20} rx={10} fill="#C8CED8" />
            <g transform="translate(-300 -10)">
              <Cuchara x={0} y={-50} s={0.5} t={t} r={0} />
            </g>
            <g transform="translate(260 -10)">
              {new Array(12).fill(0).map((_, i) => (
                <Persona key={i} x={-120 + (i % 6) * 48} y={-30 - Math.floor(i / 6) * 70} s={0.28} color={[C.purpleLight, C.cyan, "#F28AB8", C.yellow][i % 4]} op={aparece(t, T.humanidad)} />
              ))}
            </g>
          </g>
        </g>
        <Texto x={540} y={680} size={44} color={C.white} op={aparece(t, T.humanidad)}>
          más que toda la humanidad
        </Texto>
        <Texto x={540} y={1440} size={48} color={C.yellow} op={aparece(t, T.cuatro)}>
          ×4
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.cuatro} x={540} y={1420} tam={80} color={C.yellow} />
    </>
  );
};

// H. Cierre: eso pesa esta cucharada (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
