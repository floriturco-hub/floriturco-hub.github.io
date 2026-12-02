import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Flecha, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/agujeronegro/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11).
export const T = {
  negro: 1.06, // negro
  imagina: 1.88, // Imagina
  pies: 2.88, // pies
  amigo: 4.42, // amigo
  final: 6.26, // final
  gravedad: 8.76, // gravedad
  pies2: 10.58, // pies
  cabeza: 12.38, // cabeza
  estira: 14.12, // estira
  aprieta: 15.64, // aprieta
  espagueti: 17.90, // espagueti
  literalmente: 20.00, // literalmente
  pequeno: 23.20, // pequeño
  borde: 25.20, // borde
  gigante: 26.00, // gigante
  raro: 28.28, // raro
  amigo2: 29.24, // amigo
  despacio: 31.22, // despacio
  rojo: 32.24, // rojo
  congelado: 33.86, // congelado
  desaparecer: 35.36, // desaparecer
  eso: 36.46, // Eso
  fin: 37.94, // FIN
};

const Agujero: React.FC<{ readonly x: number; readonly y: number; readonly r?: number; readonly t: number }> = ({ x, y, r = 160, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse rx={r * 2.4} ry={r * 0.55} fill="none" stroke="#F8A040" strokeWidth={r * 0.35} opacity={0.75} filter="url(#brillo)" />
    <ellipse rx={r * 1.9} ry={r * 0.4} fill="none" stroke="#FFE0A0" strokeWidth={r * 0.12} opacity={0.6} transform={`rotate(${2 * Math.sin(t)})`} />
    <circle r={r * 1.15} fill="#F8A040" opacity={0.25} filter="url(#brillo)" />
    <circle r={r} fill="#000000" />
    <path d={`M ${-r * 2.4} 0 A ${r * 2.4} ${r * 0.55} 0 0 0 ${r * 2.4} 0`} fill="none" stroke="#F8A040" strokeWidth={r * 0.35} opacity={0.9} filter="url(#brillo)" />
  </g>
);

// Astronauta; estira = factor vertical (1 normal), rojo = 0..1, op
const Astronauta: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly estira?: number; readonly rojo?: number; readonly op?: number; readonly r?: number }> = ({ x, y, s = 1, estira = 1, rojo = 0, op = 1, r = 0 }) => {
  const col = `rgb(${Math.round(233 - 20 * rojo)},${Math.round(238 - 160 * rojo)},${Math.round(245 - 190 * rojo)})`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s / Math.sqrt(estira)} ${s * estira})`} opacity={op}>
      <rect x={-40} y={-50} width={80} height={110} rx={30} fill={col} />
      <circle cx={0} cy={-90} r={42} fill={col} />
      <circle cx={8} cy={-92} r={26} fill="#3A6AA8" />
      <path d="M -30 60 L -34 140 M 30 60 L 34 140" stroke={col} strokeWidth={26} strokeLinecap="round" />
      <path d="M -40 -30 L -80 30 M 40 -30 L 80 30" stroke={col} strokeWidth={22} strokeLinecap="round" />
    </g>
  );
};

const Nave: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse rx={90} ry={40} fill="#C8CED8" />
    <circle cx={20} cy={-10} r={18} fill="#6AB8FF" />
    <path d="M -90 0 L -130 -30 L -130 30 Z" fill={C.red} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Agujero x={540} y={1040} r={170} t={t} />
    <Texto x={540} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿qué pasa en un agujero negro?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.imagina], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#F8A040" />
    </>
  );
};

// B. Caes de pies hacia uno; un amigo te mira desde lejos + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cae = interpolate(t, [T.imagina, T.gravedad], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.imagina, T.gravedad], [1, 1.05])}>
        <Agujero x={540} y={1250} r={120} t={t} />
        <Astronauta x={540} y={780 + 200 * cae} s={0.8} op={aparece(t, T.imagina)} />
        <g opacity={aparece(t, T.amigo)}>
          <Nave x={880} y={760} s={0.9} />
          <Texto x={880} y={850} size={30} color={C.cyan}>
            tu amigo
          </Texto>
        </g>
        <BucleAbierto t={t} d={T.final} hasta={T.gravedad} texto="lo que ve tu amigo desde fuera: al final" />
      </Lienzo>
    </>
  );
};

// C. La gravedad tira mucho más de tus pies que de tu cabeza
export const Tira: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.gravedad, T.estira], [1, 1.05])}>
        <Agujero x={540} y={1400} r={100} t={t} />
        <Astronauta x={540} y={960} s={1.4} />
        <Flecha x1={540} y1={1150} x2={540} y2={1300} color={C.red} grosor={14} op={aparece(t, T.pies2)} />
        <Flecha x1={680} y1={760} x2={680} y2={800} color={C.yellow} grosor={8} op={aparece(t, T.cabeza)} />
        <Texto x={300} y={1220} size={36} color={C.red} op={aparece(t, T.pies2)}>
          pies: más fuerte
        </Texto>
        <Texto x={820} y={740} size={36} color={C.yellow} op={aparece(t, T.cabeza)}>
          cabeza: menos
        </Texto>
        <Texto x={540} y={660} size={40} color={C.white} op={aparece(t, T.gravedad)}>
          la gravedad no tira igual
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Te estira y te aprieta hasta dejarte como un espagueti: espaguetización
export const Espagueti: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const e = interpolate(t, [T.estira, T.espagueti + 0.5], [1, 4], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.estira, T.pequeno], [1, 1.05])}>
        <Agujero x={540} y={1390} r={90} t={t} />
        <Astronauta x={540} y={1000} s={0.9} estira={e} />
        <Flecha x1={540} y1={720 - 40 * (e - 1)} x2={540} y2={640 - 40 * (e - 1)} color={C.yellow} op={aparece(t, T.estira)} />
        <Flecha x1={340} y1={1000} x2={460} y2={1000} color={C.cyan} op={aparece(t, T.aprieta)} />
        <Flecha x1={740} y1={1000} x2={620} y2={1000} color={C.cyan} op={aparece(t, T.aprieta)} />
        <Tarjeta x={190} y={600} w={700} h={100} op={aparece(t, T.literalmente)}>
          <Texto x={540} y={665} size={44} color={C.yellow}>
            «espaguetización»
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.literalmente} x={860} y={610} tam={80} color={C.yellow} />
    </>
  );
};

// E. Agujero pequeño: antes del borde. Gigante: cruzas el borde sin notar nada
export const Tamano: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pequeno, T.amigo2], [1, 1.05])}>
        <g opacity={aparece(t, T.pequeno - 0.2)}>
          <Agujero x={280} y={1180} r={50} t={t} />
          <Astronauta x={280} y={960} s={0.5} estira={3.5} />
          <Texto x={280} y={1340} size={32} color={C.white}>
            pequeño
          </Texto>
          <Texto x={280} y={1390} size={28} color={C.red}>
            antes del borde
          </Texto>
        </g>
        <g opacity={aparece(t, T.gigante - 0.2)}>
          <circle cx={800} cy={1500} r={420} fill="#000000" stroke="#F8A040" strokeWidth={10} />
          <Astronauta x={800} y={1000} s={0.5} />
          <Visto x={900} y={900} s={40} op={aparece(t, T.raro)} />
          <Texto x={800} y={760} size={32} color={C.white}>
            gigante
          </Texto>
          <Texto x={800} y={810} size={28} color="#3DDC84">
            cruzas sin notar nada
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// F. Tu amigo te ve caer cada vez más despacio, más rojo y tenue, como congelado, hasta desaparecer
export const Amigo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.despacio, T.desaparecer + 0.4], [0, 1], clamp);
  const y = 820 + 300 * (1 - Math.pow(1 - k, 3));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.amigo2, T.eso], [1, 1.06])}>
        <Agujero x={540} y={1300} r={120} t={t} />
        <Astronauta x={540} y={y} s={0.7} rojo={aparece(t, T.rojo) * k} op={1 - aparece(t, T.desaparecer)} />
        <Nave x={880} y={700} s={0.8} />
        <Texto x={540} y={680} size={40} color={C.cyan} op={aparece(t, T.amigo2)}>
          lo que ve tu amigo:
        </Texto>
        <Texto x={540} y={1460} size={36} color={C.red} op={aparece(t, T.congelado)}>
          como congelado en el borde
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.desaparecer} x={540} y={1120} n={20} semilla="ag" velocidad={160} gravedad={0} vida={1} duracion={0.3} colores={[C.red, "#F8A040"]} />
      <Onda t={t} d={T.desaparecer} x={540} y={1300} r={300} color="#F8A040" />
    </>
  );
};

// G. Cierre: eso pasa en un agujero negro (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
