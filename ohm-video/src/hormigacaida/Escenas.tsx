import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Flecha, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/hormigacaida/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Ley cuadrado-cubo: la hormiga cae a velocidad terminal baja. Haldane, «On Being the Right Size» (1926).
export const T = {
  hormiga: 2.22, // hormiga
  rascacielos: 3.71, // rascacielos
  levanta: 4.73, // levanta
  final: 6.91, // final
  caballo: 9.02, // caballo
  tamano: 10.69, // tamaño
  aire: 12.22, // aire
  superficie: 13.38, // superficie
  volumen: 15.46, // volumen
  encoges: 16.44, // encoges
  baja: 17.82, // baja
  ligera: 21.24, // ligera
  enseguida: 23.34, // enseguida
  seis: 24.91, // seis
  caminando: 26.58, // caminando
  yc: 27.49, // ¿Y
  haldane: 29.09, // Haldane
  raton: 32.36, // ratón
  rata: 33.96, // rata
  hombre: 35.09, // hombre
  revienta: 37.02, // revienta
  eso: 38.18, // eso
  fin: 40.58, // FIN
};

const CIELO = "#2A3A6A";

const Hormiga: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly rot?: number }> = ({ x, y, s = 1, t, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
    {[-1, 0, 1].map((k) => (
      <g key={k}>
        <line x1={k * 22} y1={0} x2={k * 30 - 10} y2={-40 + 6 * Math.sin(t * 10 + k)} stroke="#1A0A0A" strokeWidth={5} />
        <line x1={k * 22} y1={0} x2={k * 30 + 10} y2={40 - 6 * Math.sin(t * 10 + k)} stroke="#1A0A0A" strokeWidth={5} />
      </g>
    ))}
    <ellipse cx={-50} cy={0} rx={34} ry={24} fill="#5A1A10" />
    <ellipse cx={0} cy={0} rx={22} ry={16} fill="#5A1A10" />
    <circle cx={42} cy={0} r={20} fill="#5A1A10" />
    <path d="M 55 -12 q 20 -20 30 -10 M 55 12 q 20 20 30 10" stroke="#1A0A0A" strokeWidth={4} fill="none" />
  </g>
);

const Edificio: React.FC = () => (
  <g>
    <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
    <rect x={120} y={560} width={260} height={960} fill="#4A5A7A" />
    {Array.from({ length: 24 }, (_, i) => (
      <rect key={i} x={145 + (i % 3) * 75} y={590 + Math.floor(i / 3) * 110} width={50} height={60} fill="#F4D880" opacity={0.6} />
    ))}
    <rect x={-60} y={1480} width={1200} height={40} fill="#5A7A4A" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Edificio />
    <Hormiga x={660} y={1040} s={1.6} t={t} rot={20} />
    <Texto x={760} y={820} size={140} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿sobrevive a cualquier caída?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.hormiga], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.yellow} />
    </>
  );
};

// B. Una hormiga cae de un rascacielos, se levanta y sigue + bucle abierto (el caballo)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const y = interpolate(t, [T.rascacielos, T.levanta], [620, 1450], clamp);
  const caminando = aparece(t, T.levanta);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.hormiga, T.tamano], [1, 1.05])}>
        <Edificio />
        <Hormiga x={480 + caminando * (t - T.levanta) * 60} y={y} s={0.9} t={t} rot={(1 - caminando) * t * 200} />
        <g opacity={caminando}>
          <Visto x={800} y={1300} s={70} op={1} />
        </g>
        <BucleAbierto t={t} d={T.final} hasta={T.tamano} texto="la frase de un científico sobre el caballo: al final" />
      </Lienzo>
      <Destello t={t} d={T.levanta} x={480} y={1450} tam={60} color={C.yellow} />
    </>
  );
};

// C. Todo depende del tamaño: el aire frena según la superficie, el peso según el volumen; al encoger, el peso baja más rápido
export const Escala: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.encoges, T.baja + 0.8], [1, 0.4], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.tamano, T.ligera], [1, 1.05])}>
      <Tarjeta x={190} y={590} w={700} h={100} op={aparece(t, T.tamano)}>
        <Texto x={540} y={656} size={42} color={C.yellow}>
          todo depende del tamaño
        </Texto>
      </Tarjeta>
      <g transform="translate(540 1030)">
        <rect x={-150 * k} y={-150 * k} width={300 * k} height={300 * k} fill="#5A7AD8" stroke={C.white} strokeWidth={5} />
      </g>
      <g opacity={aparece(t, T.superficie)}>
        <Texto x={270} y={1330} size={36} color={C.cyan}>
          superficie (freno)
        </Texto>
        <Texto x={270} y={1390} size={44} color={C.cyan}>
          {`×${(k * k).toFixed(2)}`}
        </Texto>
      </g>
      <g opacity={aparece(t, T.volumen)}>
        <Texto x={810} y={1330} size={36} color="#FF8A5A">
          volumen (peso)
        </Texto>
        <Texto x={810} y={1390} size={44} color="#FF8A5A">
          {`×${(k * k * k).toFixed(2)}`}
        </Texto>
      </g>
      <g opacity={aparece(t, T.aire)}>
        <Flecha x1={540} y1={1250} x2={540} y2={1200 - 150 * k} color={C.cyan} />
      </g>
    </Lienzo>
  );
};

// D. Tan ligera que el aire la frena enseguida: nunca pasa de ~6 km/h, como alguien caminando
export const Frena: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ligera, T.yc], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <Hormiga x={540} y={950 + 10 * Math.sin(t * 2)} s={2} t={t} rot={90} />
        <g opacity={aparece(t, T.enseguida)}>
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1={400 + i * 90} y1={1250 - ((t * 300 + i * 50) % 200)} x2={400 + i * 90} y2={1310 - ((t * 300 + i * 50) % 200)} stroke={C.cyan} strokeWidth={5} opacity={0.7} />
          ))}
        </g>
        <g opacity={aparece(t, T.seis)}>
          <Cifra x={540} y={1380} texto="~6 km/h" sub="velocidad máxima al caer" color={C.yellow} />
        </g>
        <Texto x={540} y={660} size={42} color={C.white} op={aparece(t, T.caminando)}>
          ¡como alguien caminando!
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.seis} x={540} y={1350} r={260} color={C.yellow} />
    </>
  );
};

const Animal: React.FC<{ readonly x: number; readonly txt: string; readonly r: number; readonly op: number; readonly color: string; readonly mal: number }> = ({ x, txt, r, op, color, mal }) => (
  <g opacity={op}>
    <circle cx={x} cy={1100 - r} r={r} fill={color} />
    <Texto x={x} y={1200} size={30} color={C.white}>
      {txt}
    </Texto>
    {mal ? <Cruz x={x} y={1290} s={30} op={1} /> : <Visto x={x} y={1290} s={30} op={1} />}
  </g>
);

// E. ¿Y el caballo? Haldane: en un pozo de mina, el ratón se va, la rata muere, el hombre se rompe, el caballo revienta
export const Haldane: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yc, T.eso], [1, 1.06])}>
        <Tarjeta x={240} y={600} w={600} h={110} op={aparece(t, T.haldane)}>
          <Texto x={540} y={672} size={44} color={C.yellow}>
            J. B. S. Haldane
          </Texto>
        </Tarjeta>
        <Animal x={160} txt="ratón" r={20} op={aparece(t, T.raton)} color="#C8C8D0" mal={0} />
        <Animal x={400} txt="rata" r={40} op={aparece(t, T.rata)} color="#8A7A6A" mal={1} />
        <Animal x={640} txt="hombre" r={70} op={aparece(t, T.hombre)} color="#E0B090" mal={1} />
        <Animal x={900} txt="caballo" r={110} op={aparece(t, T.revienta)} color="#8A5A3A" mal={1} />
        <Texto x={540} y={1400} size={38} color={C.white} op={aparece(t, T.raton)}>
          cayendo por un pozo de mina
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.revienta} x={900} y={990} n={24} color="#8A5A3A" semilla="caballo" />
    </>
  );
};

// F. Cierre: por eso una hormiga sobrevive a cualquier caída (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
