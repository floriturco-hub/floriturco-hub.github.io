import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/burjviento/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Burj Khalifa (828 m): desprendimiento de vórtices; retranqueos y planta en Y para «confundir al viento»;
// la punta oscila ~1,5 m.
export const T = {
  burj: 2.69, // Burj
  ochocientos: 4.66, // ochocientos
  final: 9.78, // final
  choca: 12.95, // choca
  remolinos: 14.62, // remolinos
  empujan: 17.45, // empujan
  ritmo: 20.07, // ritmo
  oscila: 21.64, // oscila
  escalones: 26.25, // escalones
  planta: 27.05, // planta
  ancho: 28.73, // ancho
  destiempo: 30.66, // destiempo
  yp: 33.19, // ¿Y
  metro: 36.51, // metro
  asi: 37.64, // Así
  fin: 39.71, // FIN
};

const CIELO = "#E8C08A";
const VIDRIO = "#8AA8C8";

// Silueta escalonada del Burj (o un prisma recto si `recto`)
const Torre: React.FC<{ readonly x: number; readonly base: number; readonly h: number; readonly rot?: number; readonly recto?: boolean }> = ({ x, base, h, rot = 0, recto = false }) => {
  const esc = recto ? [[1, 1]] : [[1, 0.3], [0.78, 0.55], [0.58, 0.75], [0.38, 0.9], [0.2, 1]];
  return (
    <g transform={`rotate(${rot} ${x} ${base})`}>
      {esc.map(([w, top], i) => (
        <rect key={i} x={x - 70 * w} y={base - h * top} width={140 * w} height={h * top} fill={i % 2 ? "#9AB8D8" : VIDRIO} stroke="#5A7898" strokeWidth={2} />
      ))}
      <rect x={x - 3} y={base - h - 60} width={6} height={60} fill="#C8D0D8" />
    </g>
  );
};

// Remolinos alternos a los lados de una columna a la altura y
const Remolinos: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly fase?: number; readonly op?: number }> = ({ x, y, t, fase = 0, op = 1 }) => (
  <g opacity={op}>
    {[0, 1, 2].map((i) => {
      const k = (t * 0.8 + i / 3 + fase) % 1;
      const lado = i % 2 ? 1 : -1;
      return <circle key={i} cx={x + 60 + 380 * k} cy={y + lado * 60} r={26 + 20 * k} fill="none" stroke={C.white} strokeWidth={5} strokeDasharray="60 20" opacity={1 - k} />;
    })}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
    <rect x={-60} y={1440} width={1200} height={80} fill="#C8A070" />
    <Torre x={400} base={1440} h={820} rot={0.4 * Math.sin(t * 2)} />
    {[700, 900, 1100].map((y, i) => (
      <path key={y} d={`M ${-60 + ((t * 300 + i * 200) % 400)} ${y} h 160`} stroke={C.white} strokeWidth={6} strokeLinecap="round" opacity={0.6} />
    ))}
    <Texto x={780} y={900} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo engaña al viento este rascacielos?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.burj], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Burj Khalifa, más de 830 m; arriba el viento sopla fortísimo + bucle abierto (cuánto se balancea la punta)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.burj, T.choca], [1, 1.05])}>
        <Inicio t={t} q={0} />
        <g opacity={aparece(t, T.ochocientos)}>
          <Cifra x={780} y={760} texto="+830 m" sub="Dubái" color={C.white} />
        </g>
        <BucleAbierto t={t} d={T.final} hasta={T.choca} texto="cuánto se balancea su punta: al final" />
      </Lienzo>
      <Destello t={t} d={T.ochocientos} x={780} y={740} tam={80} color={C.white} />
    </>
  );
};

// C. El viento choca, se forman remolinos a los lados que lo empujan; si llevan su ritmo, oscila cada vez más
export const Vortices: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const amp = interpolate(t, [T.oscila, T.escalones], [0, 4], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.choca, T.escalones], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#2A3448" />
      <g opacity={aparece(t, T.choca)}>
        {[860, 1000, 1140].map((y) => (
          <Flecha key={y} x1={-40} y1={y} x2={200} y2={y} color={C.white} grosor={6} />
        ))}
      </g>
      <Torre x={300} base={1440} h={760} recto rot={amp * Math.sin(t * 5)} />
      <Remolinos x={300} y={1000} t={t} op={aparece(t, T.remolinos)} />
      <Texto x={680} y={680} size={40} color={C.white} op={aparece(t, T.remolinos)}>
        remolinos
      </Texto>
      <Tarjeta x={380} y={1300} w={640} h={100} op={aparece(t, T.oscila)}>
        <Texto x={700} y={1366} size={40} color="#FF8A7A">
          oscila cada vez más
        </Texto>
      </Tarjeta>
    </Lienzo>
  );
};

// D. Por eso cambia de forma con la altura: escalones y planta en Y; los remolinos se forman a destiempo
export const Forma: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.escalones, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#2A3448" />
        <Torre x={300} base={1440} h={780} />
        <g opacity={aparece(t, T.ancho)}>
          {[0, 1, 2, 3].map((i) => (
            <Remolinos key={i} x={300 - 50 + i * 12} y={1380 - i * 190} t={t * (1 + i * 0.37)} fase={i * 0.29} />
          ))}
        </g>
        <g opacity={aparece(t, T.planta)} transform="translate(800 800)">
          {[0, 120, 240].map((a) => (
            <rect key={a} x={-26} y={-150} width={52} height={150} rx={20} fill={VIDRIO} transform={`rotate(${a})`} />
          ))}
          <circle r={40} fill="#9AB8D8" />
          <Texto x={0} y={230} size={34} color={C.white}>
            planta en Y
          </Texto>
        </g>
        <Tarjeta x={460} y={1300} w={560} h={100} op={aparece(t, T.destiempo)}>
          <Texto x={740} y={1366} size={40} color={C.yellow}>
            ¡a destiempo!
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.planta} x={800} y={800} tam={70} color={C.white} />
    </>
  );
};

// E. ¿Y la punta? Con vientos fuertes, se balancea alrededor de un metro y medio
export const Punta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.asi], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <rect x={-60} y={1440} width={1200} height={80} fill="#C8A070" />
        <Torre x={540} base={1440} h={760} rot={1.2 * Math.sin(t * 1.6) * aparece(t, T.metro - 1)} />
        <Texto x={540} y={630} size={44} color={C.yellow} op={aparece(t, T.yp)}>
          ¿y la punta?
        </Texto>
        <g opacity={aparece(t, T.metro)}>
          <Flecha x1={400} y1={660} x2={680} y2={660} color={C.white} grosor={5} />
          <Cifra x={880} y={900} texto="1,5 m" color={C.yellow} />
        </g>
      </Lienzo>
      <Onda t={t} d={T.metro} x={540} y={680} r={160} color={C.yellow} />
    </>
  );
};

// F. Cierre: así engaña al viento este rascacielos (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
