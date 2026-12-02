import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/todossaltan/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Inspirado en el libro «What If?» de Randall Munroe.
export const T = {
  juntos: 0.86, // juntos
  imagina: 1.76, // Imagina
  vez: 4.50, // vez
  final: 5.22, // final
  problema: 6.64, // problema
  somos: 7.44, // Somos
  millones: 8.64, // millones
  pesamos: 9.96, // pesamos
  toneladas: 11.96, // toneladas
  tierra: 13.06, // Tierra
  billones: 14.48, // billones
  saltar: 16.22, // saltar
  abajo: 17.90, // abajo
  atomo: 21.26, // átomo
  caer: 22.08, // caer
  temblor: 24.20, // temblor
  kilometros: 26.66, // kilómetros
  problema2: 28.30, // problema
  libro: 29.36, // libro
  reunen: 30.64, // reúnen
  caos: 33.36, // caos
  casa: 35.10, // casa
  saltar2: 35.78, // Saltar
  fin: 38.08, // FIN
};

const COLS = [C.purpleLight, C.cyan, "#F28AB8", C.yellow, "#3DDC84", C.orange];

// Multitud saltando sobre una franja de suelo
const Multitud: React.FC<{ readonly t: number; readonly y: number; readonly n?: number; readonly s?: number; readonly salto?: number }> = ({ t, y, n = 14, s = 0.5, salto = 1 }) => (
  <g>
    {new Array(n).fill(0).map((_, i) => {
      const x = 60 + (i % 7) * 150 + (Math.floor(i / 7) % 2) * 75;
      const fila = Math.floor(i / 7);
      const h = salto * Math.max(0, Math.sin(t * 5)) * 60;
      return <Persona key={i} x={x} y={y + fila * 70 - h} s={s} color={COLS[i % COLS.length]} />;
    })}
  </g>
);

const Planeta: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly dy?: number }> = ({ x, y, r, dy = 0 }) => (
  <g transform={`translate(0 ${dy})`}>
    <circle cx={x} cy={y} r={r} fill="#2F7FE0" />
    <ellipse cx={x - r * 0.3} cy={y - r * 0.2} rx={r * 0.35} ry={r * 0.25} fill="#3DBE6A" />
    <ellipse cx={x + r * 0.35} cy={y + r * 0.3} rx={r * 0.3} ry={r * 0.2} fill="#3DBE6A" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Planeta x={540} y={1900} r={900} />
    <Multitud t={t} y={1060} />
    <Texto x={540} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿y si saltamos todos juntos?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.imagina], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Todas las personas del mundo saltando a la vez + bucle abierto (el verdadero problema)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.imagina, T.somos], [1, 1.05])}>
        <Planeta x={540} y={1900} r={900} />
        <Multitud t={t} y={980} n={21} s={0.42} />
        <Texto x={540} y={1440} size={44} color={C.yellow} op={aparece(t, T.vez)}>
          ¡todos a la vez!
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.somos} texto="el verdadero problema: al final" />
      </Lienzo>
    </>
  );
};

// C. Somos unos 8000 millones (unos 400 millones de toneladas); la Tierra pesa más de 10 billones de veces más
export const Masa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const inclina = interpolate(t, [T.tierra - 0.2, T.billones + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.somos, T.saltar], [1, 1.04])}>
        <Cifra x={540} y={680} texto="8000 millones" sub="de personas" op={aparece(t, T.somos) * (1 - aparece(t, T.pesamos))} color={C.yellow} w={780} />
        <Cifra x={540} y={680} texto="400 millones t" sub="lo que pesamos juntos" op={aparece(t, T.pesamos)} color={C.cyan} w={800} />
        {/* balanza */}
        <g transform="translate(540 1100)">
          <rect x={-10} y={0} width={20} height={300} fill="#8A90A4" />
          <g transform={`rotate(${-18 * inclina})`}>
            <rect x={-360} y={-10} width={720} height={20} rx={10} fill="#C8CED8" />
            <g transform="translate(-320 -10)">
              <path d="M -90 0 L 90 0 L 60 50 L -60 50 Z" fill="#5A6070" />
              <Persona x={0} y={-10} s={0.4} color={C.purpleLight} />
            </g>
            <g transform="translate(320 -10)" opacity={aparece(t, T.tierra)}>
              <path d="M -90 0 L 90 0 L 60 50 L -60 50 Z" fill="#5A6070" />
              <Planeta x={0} y={-90} r={90} />
            </g>
          </g>
        </g>
        <Texto x={540} y={1460} size={40} color={C.white} op={aparece(t, T.billones)}>
          la Tierra: +10 billones de veces más
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Al saltar empujamos el planeta, pero se movería menos que el ancho de un átomo; al caer vuelve
export const Empuje: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const baja = interpolate(t, [T.abajo - 0.2, T.abajo + 0.4, T.caer, T.caer + 0.6], [0, 1, 1, 0], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.saltar, T.temblor], [1, 1.04])}>
        <Planeta x={540} y={1900} r={900} dy={baja * 2} />
        <Multitud t={t} y={1060} />
        <Flecha x1={540} y1={1200} x2={540} y2={1330} color={C.red} op={aparece(t, T.abajo)} />
        <g opacity={aparece(t, T.atomo - 0.3)} transform="translate(820 760)">
          <circle r={120} fill="#BFE8FF" opacity={0.15} stroke="#E9EEF5" strokeWidth={10} />
          <circle r={14} fill={C.yellow} />
          {[0, 60, 120].map((a) => (
            <ellipse key={a} rx={70} ry={24} fill="none" stroke={C.cyan} strokeWidth={4} transform={`rotate(${a + t * 40})`} />
          ))}
        </g>
        <Texto x={540} y={640} size={38} color={C.white} op={aparece(t, T.atomo)}>
          se movería menos que un átomo
        </Texto>
        <Texto x={540} y={1460} size={36} color={C.cyan} op={aparece(t, T.caer)}>
          y al caer, vuelve a su sitio
        </Texto>
      </Lienzo>
    </>
  );
};

// E. El temblor sería tan débil que no se notaría a unos kilómetros
export const Temblor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const pts = new Array(80).fill(0).map((_, i) => {
    const x = 120 + i * 10.6;
    const amp = i > 30 && i < 40 ? 30 * Math.sin(i * 2.3) : 2 * Math.sin(i * 1.7 + t * 3);
    return `${x},${1000 + amp * aparece(t, T.temblor)}`;
  });
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.temblor, T.problema2], [1, 1.05])}>
        <rect x={100} y={820} width={880} height={360} rx={20} fill="#F2F4F8" />
        <polyline points={pts.join(" ")} fill="none" stroke={C.red} strokeWidth={4} />
        <Texto x={540} y={760} size={40} color={C.white} op={aparece(t, T.temblor)}>
          un temblor muy débil
        </Texto>
        <Texto x={540} y={1300} size={38} color={C.cyan} op={aparece(t, T.kilometros)}>
          a unos kilómetros, nada
        </Texto>
      </Lienzo>
    </>
  );
};

// F. En «What If?» nos reúnen en un solo lugar, y el caos empieza al volver a casa
export const Caos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sale = aparece(t, T.caos);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.problema2, T.saltar2], [1, 1.05])}>
        <Tarjeta x={240} y={600} w={600} h={110} op={aparece(t, T.libro - 0.2)}>
          <Texto x={540} y={670} size={48} color={C.yellow}>
            «What If?»
          </Texto>
        </Tarjeta>
        <rect x={140} y={800} width={800} height={600} rx={20} fill="#1E2A44" />
        {new Array(60).fill(0).map((_, i) => {
          const a = random(`ca${i}`) * Math.PI * 2;
          const r0 = random(`cr${i}`) * 60;
          const r = r0 + sale * (120 + random(`cs${i}`) * 260) * (0.6 + 0.4 * Math.sin(t * 3 + i));
          return <circle key={i} cx={540 + Math.cos(a) * r} cy={1100 + Math.sin(a) * r * 0.7} r={7} fill={COLS[i % COLS.length]} opacity={aparece(t, T.reunen)} />;
        })}
        <Texto x={540} y={1460} size={38} color={C.red} op={aparece(t, T.casa)}>
          el caos: volver a casa
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.caos} x={540} y={1100} r={300} color={C.red} />
      <Particulas t={t} d={T.caos} x={540} y={1100} n={30} semilla="cao" velocidad={400} gravedad={0} vida={0.8} duracion={0.3} colores={[C.red, C.yellow]} />
    </>
  );
};

// G. Cierre: saltar todos juntos no mueve la Tierra (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.saltar2, T.fin + 0.5], [1, 1.12])}>
        <Inicio t={t} q={0} />
      </Lienzo>
      <Destello t={t} d={T.saltar2} x={540} y={760} tam={80} color={C.yellow} />
    </>
  );
};
