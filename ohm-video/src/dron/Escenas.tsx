import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Flecha, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/dron/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Cuadricóptero: dos hélices en cada sentido; guiñada por diferencia de par.
export const T = {
  timon: 1.06, // timón
  avion: 2.08, // avión
  helicoptero: 3.48, // helicóptero
  cuatro: 6.80, // cuatro
  final: 8.34, // final
  mismo: 9.84, // sí mismo
  empuja: 11.36, // empuja
  levanta: 13.10, // levanta
  contrario: 17.46, // contrario
  frasco: 19.08, // frasco
  vueltas: 21.98, // dé vueltas
  cancelan: 26.68, // cancelan
  avanzar: 27.76, // avanzar
  inclina: 30.44, // inclina
  girar2: 32.34, // girar
  acelera: 33.00, // Acelera
  frena: 34.98, // frena
  desequilibrio: 36.42, // desequilibrio
  asi: 38.58, // Así
  fin: 39.94, // FIN
};

const HORARIO = C.cyan;
const ANTI = "#F28AB8";

// Dron visto desde arriba; giro = rotación del cuerpo (grados); vel = [4] velocidades relativas; flechas = muestra sentidos
const Dron: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly giro?: number; readonly vel?: number[]; readonly flechas?: number }> = ({ x, y, s = 1, t, giro = 0, vel = [1, 1, 1, 1], flechas = 0 }) => {
  const pos = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  return (
    <g transform={`translate(${x} ${y}) rotate(${giro}) scale(${s})`}>
      <path d="M -170 -170 L 170 170 M 170 -170 L -170 170" stroke="#5A6070" strokeWidth={26} strokeLinecap="round" />
      <rect x={-70} y={-70} width={140} height={140} rx={30} fill="#3A4050" />
      <circle cx={0} cy={-40} r={10} fill={C.red} />
      {pos.map(([px, py], i) => {
        const sentido = i % 2 === 0 ? 1 : -1;
        const color = i % 2 === 0 ? HORARIO : ANTI;
        return (
          <g key={i} transform={`translate(${px * 170} ${py * 170})`}>
            <circle r={110} fill={color} opacity={0.12 + 0.1 * vel[i]} />
            <g transform={`rotate(${sentido * t * 900 * vel[i]})`}>
              <rect x={-100} y={-10} width={200} height={20} rx={10} fill="#C8CED8" opacity={0.8} />
            </g>
            <circle r={16} fill="#8A90A4" />
            <path d={sentido > 0 ? "M 70 -80 A 106 106 0 0 1 106 0" : "M -70 -80 A 106 106 0 0 0 -106 0"} stroke={color} strokeWidth={8} fill="none" opacity={flechas} />
          </g>
        );
      })}
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Dron x={540} y={1060} s={1.1} t={t} giro={10 * Math.sin(t)} />
    <Texto x={540} y={680} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo gira un dron sin timón?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.avion], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.cyan} />
    </>
  );
};

// B. Avión con timón, helicóptero con hélice de cola; el dron solo tiene cuatro hélices + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.avion, T.empuja], [1, 1.05])}>
        <g opacity={aparece(t, T.avion) * (1 - aparece(t, T.cuatro - 0.3))}>
          <path d="M 120 900 L 460 900 Q 500 900 500 920 Q 500 940 460 940 L 120 940 Z" fill="#E9EEF5" />
          <path d="M 140 900 L 110 820 L 170 820 L 200 900 Z" fill={C.yellow} />
          <Texto x={300} y={1010} size={30} color={C.yellow}>
            timón
          </Texto>
        </g>
        <g opacity={aparece(t, T.helicoptero) * (1 - aparece(t, T.cuatro - 0.3))}>
          <ellipse cx={780} cy={920} rx={110} ry={60} fill="#E9EEF5" />
          <rect x={860} y={910} width={160} height={16} fill="#E9EEF5" />
          <g transform={`translate(1010 918) rotate(${t * 900})`}>
            <rect x={-40} y={-5} width={80} height={10} fill={C.yellow} />
          </g>
          <rect x={660} y={850} width={240} height={10} fill="#C8CED8" />
          <Texto x={800} y={1040} size={30} color={C.yellow}>
            hélice de cola
          </Texto>
        </g>
        <g opacity={aparece(t, T.cuatro - 0.3)}>
          <Dron x={540} y={1100} s={0.9} t={t} />
          <Texto x={540} y={1440} size={40} color={C.white}>
            solo 4 hélices
          </Texto>
        </g>
        <BucleAbierto t={t} d={T.final} hasta={T.empuja} texto="cómo gira sobre sí mismo: al final" />
      </Lienzo>
    </>
  );
};

// C. Cada hélice empuja el aire hacia abajo y levanta el dron
export const Empuja: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sube = 30 * Math.sin(t * 2) * aparece(t, T.levanta);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.empuja, T.contrario], [1, 1.05])}>
        <g transform={`translate(0 ${-sube})`}>
          <rect x={360} y={960} width={360} height={60} rx={20} fill="#3A4050" />
          {[380, 700].map((x) => (
            <g key={x}>
              <rect x={x - 10} y={900} width={20} height={60} fill="#5A6070" />
              <rect x={x - 120 + 40 * Math.sin(t * 30)} y={890} width={240 - 80 * Math.abs(Math.sin(t * 30))} height={14} rx={7} fill="#C8CED8" />
            </g>
          ))}
        </g>
        {[380, 700].map((x) =>
          [0, 1, 2].map((i) => {
            const u = (t * 1.2 + i / 3) % 1;
            return <line key={`${x}${i}`} x1={x - 60 + i * 60} y1={1060 + u * 300} x2={x - 60 + i * 60} y2={1100 + u * 300} stroke={C.cyan} strokeWidth={6} opacity={(1 - u) * aparece(t, T.empuja)} />;
          }),
        )}
        <Flecha x1={540} y1={880} x2={540} y2={720} color="#3DDC84" op={aparece(t, T.levanta)} />
        <Texto x={540} y={680} size={36} color={C.cyan} op={aparece(t, T.empuja)}>
          empuja el aire hacia abajo
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Al girar, la hélice intenta hacer girar al dron al revés (como al abrir un frasco)
export const Par: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const g = interpolate(t, [T.contrario, T.vueltas], [0, -120], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.contrario, T.vueltas], [1, 1.05])}>
        <Dron x={540} y={1060} s={0.9} t={t} giro={g} vel={[1, 0, 1, 0]} flechas={1} />
        <Texto x={540} y={680} size={36} color={C.white} op={aparece(t, T.contrario)}>
          el dron quiere girar al revés
        </Texto>
        <g opacity={aparece(t, T.frasco)} transform="translate(860 1400)">
          <rect x={-50} y={-60} width={100} height={110} rx={14} fill="#BFE8FF" opacity={0.5} />
          <rect x={-56} y={-80} width={112} height={30} rx={8} fill={C.red} transform={`rotate(${20 * Math.sin(t * 4)})`} />
        </g>
      </Lienzo>
    </>
  );
};

// E. Dos hélices giran en un sentido y dos en el otro: se cancelan
export const Cancelan: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.vueltas, T.avanzar], [1, 1.05])}>
        <Dron x={540} y={1060} s={0.95} t={t} flechas={1} />
        <Texto x={540} y={680} size={38} color={C.white} op={aparece(t, T.vueltas)}>
          2 en un sentido, 2 en el otro
        </Texto>
        <Visto x={540} y={1460} s={46} op={aparece(t, T.cancelan)} />
        <Texto x={540} y={1400} size={36} color="#3DDC84" op={aparece(t, T.cancelan)}>
          se cancelan
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.cancelan} x={540} y={1060} r={300} color="#3DDC84" />
    </>
  );
};

// F. Para avanzar, las de atrás aceleran y el dron se inclina hacia adelante
export const Avanza: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const inc = interpolate(t, [T.inclina - 0.3, T.inclina + 0.5], [0, -14], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.avanzar, T.girar2], [1, 1.05])}>
        <g transform={`translate(540 1040) rotate(${inc})`}>
          <rect x={-180} y={-30} width={360} height={60} rx={20} fill="#3A4050" />
          {[-160, 160].map((x, i) => (
            <g key={x}>
              <rect x={x - 10} y={-90} width={20} height={60} fill="#5A6070" />
              <rect x={x - 120} y={-100} width={240} height={14} rx={7} fill={i === 0 ? C.orange : "#C8CED8"} />
            </g>
          ))}
        </g>
        <Flecha x1={620} y1={1240} x2={860} y2={1240} color={C.yellow} op={aparece(t, T.inclina)} />
        <Texto x={300} y={880} size={30} color={C.orange} op={aparece(t, T.avanzar)}>
          atrás: más rápido
        </Texto>
        <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.avanzar)}>
          para avanzar
        </Texto>
      </Lienzo>
    </>
  );
};

// G. Para girar: acelera las de un sentido y frena las del otro; el desequilibrio lo hace girar
export const Gira: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = aparece(t, T.acelera);
  const f = aparece(t, T.frena);
  const giro = interpolate(t, [T.desequilibrio - 0.2, T.asi], [0, 160], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.girar2, T.asi], [1, 1.06])}>
        <Dron x={540} y={1060} s={0.95} t={t} giro={giro} vel={[1 + 0.6 * k, 1 - 0.5 * f, 1 + 0.6 * k, 1 - 0.5 * f]} flechas={1} />
        <Texto x={540} y={680} size={36} color={HORARIO} op={aparece(t, T.acelera)}>
          un sentido: más rápido
        </Texto>
        <Texto x={540} y={740} size={36} color={ANTI} op={aparece(t, T.frena)}>
          el otro: más lento
        </Texto>
        <Texto x={540} y={1440} size={40} color={C.yellow} op={aparece(t, T.desequilibrio)}>
          ¡y gira!
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.desequilibrio} x={760} y={900} tam={90} color={C.yellow} />
      <Particulas t={t} d={T.desequilibrio} x={540} y={1060} n={20} semilla="dr" velocidad={260} gravedad={0} vida={0.8} duracion={0.3} colores={[HORARIO, ANTI]} />
    </>
  );
};

// H. Cierre: así gira un dron sin timón (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
