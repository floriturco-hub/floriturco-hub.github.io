import { interpolate } from "remotion";
import { Destello, Onda, sacudida } from "../components/Efectos";
import { BucleAbierto, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/caida10km/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Vesna Vulović, vuelo JAT 367 (26-1-1972), récord Guinness de caída sin paracaídas
// (10.160 m). Velocidad terminal humana ~200 km/h: no depende de la altura una vez alcanzada.
export const T = {
  azafata: 4.07, // azafata
  final: 8.80, // final
  vesna: 11.71, // Vesna
  partio: 13.71, // partió
  cola: 15.93, // cola
  acelerar: 20.00, // acelerar
  frena: 21.09, // frena
  doscientos: 22.47, // doscientos
  uno: 25.75, // uno
  salvo: 26.62, // salvó
  fuselaje: 28.87, // fuselaje
  nevada: 30.36, // nevada
  arboles: 31.13, // árboles
  yp: 32.99, // ¿Y
  coma: 35.78, // coma
  eso: 37.60, // eso
  fin: 39.85, // FIN
};

const CIELO = "#3A6AA8";

const Avion: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly roto?: number; readonly rot?: number }> = ({ x, y, s = 1, roto = 0, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
    <g transform={`translate(${-roto * 80} ${roto * 60}) rotate(${-roto * 20})`}>
      <path d="M -300 -30 L 40 -30 L 40 30 L -300 30 Q -340 0 -300 -30 Z" fill="#F0F0F0" />
      <path d="M -100 0 L -40 120 L 0 120 L -20 0 Z" fill="#C8C8D0" />
      {Array.from({ length: 6 }, (_, i) => (
        <circle key={i} cx={-260 + i * 50} cy={-8} r={8} fill="#5A8AC8" />
      ))}
    </g>
    <g transform={`translate(${roto * 80} ${roto * 40}) rotate(${roto * 30})`}>
      <path d="M 50 -30 L 260 -20 L 330 -110 L 360 -110 L 330 20 L 50 30 Z" fill="#E8E8E8" />
      <rect x={250} y={-120} width={20} height={6} fill={C.red} />
    </g>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
    {Array.from({ length: 6 }, (_, i) => (
      <ellipse key={i} cx={(i * 230 + t * 40) % 1300 - 100} cy={620 + i * 150} rx={140} ry={30} fill="#FFFFFF" opacity={0.4} />
    ))}
    <g transform={`translate(${540 + 10 * Math.sin(t * 3)} ${1000 + ((t * 120) % 300)})`}>
      <circle cx={0} cy={-60} r={30} fill="#F0D8B8" />
      <path d="M -30 -30 L 30 -30 L 50 60 L -50 60 Z" fill="#2A4A8A" />
      <path d="M -30 -20 L -90 -70 M 30 -20 L 90 -70 M -20 60 L -40 140 M 20 60 L 40 140" stroke="#2A4A8A" strokeWidth={18} strokeLinecap="round" />
    </g>
    <Texto x={540} y={760} size={110} color={C.yellow} op={q}>
      10 km?
    </Texto>
  </>
);

// A. Gancho: ¿cómo sobrevivió a diez kilómetros?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.azafata], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. 1972: una azafata cayó desde más de 10.000 m sin paracaídas y vivió + bucle abierto (qué recordaba)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const alt = Math.round(interpolate(t, [T.azafata, T.final], [10160, 0], clamp));
  return (
    <Lienzo zoom={interpolate(t, [T.azafata, T.vesna], [1, 1.05])}>
      <Inicio t={t} q={0} />
      <Tarjeta x={290} y={620} w={500} h={110} op={aparece(t, T.azafata)}>
        <Texto x={540} y={694} size={56} color={C.yellow}>
          {`${alt.toLocaleString("es-ES")} m`}
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.vesna} texto="qué recordaba de la caída: al final" />
    </Lienzo>
  );
};

// C. Vesna Vulović: el avión se partió en el aire y ella quedó en la cola, sujeta por un carrito de comida
export const Vesna: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const roto = interpolate(t, [T.partio, T.partio + 1.2], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.vesna, T.acelerar], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <Avion x={540} y={1050} s={1.3} roto={roto} />
        <circle cx={540 + 220 * 1.3 + roto * 80} cy={1050 + roto * 40} r={70} fill="none" stroke={C.yellow} strokeWidth={6} opacity={aparece(t, T.cola)} />
        <Texto x={540} y={650} size={46} color={C.white} op={aparece(t, T.vesna)}>
          {t < T.partio ? "Vesna Vulović" : t < T.cola ? "el avión se partió" : "ella quedó en la cola"}
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.cola + 1)}>
          <Texto x={540} y={1466} size={40} color={C.yellow}>
            sujeta por un carrito de comida
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.partio} x={590} y={1050} tam={150} color={C.orange} />
    </>
  );
};

// D. El aire frena: ~200 km/h de velocidad máxima, desde 10 km o desde 1
export const Terminal: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const v = Math.round(200 * (1 - Math.exp(-Math.max(0, t - T.acelerar) * 0.9)));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.acelerar, T.salvo], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <circle cx={540} cy={1080} r={60} fill="#F0D8B8" />
        <Flecha x1={540} y1={1160} x2={540} y2={1400} color={C.red} op={aparece(t, T.acelerar)} />
        <Flecha x1={540} y1={980} x2={540} y2={interpolate(t, [T.frena, T.frena + 1.2], [960, 760], clamp)} color={C.cyan} op={aparece(t, T.frena)} />
        <Texto x={820} y={1300} size={34} color={C.red} op={aparece(t, T.acelerar)}>
          gravedad
        </Texto>
        <Texto x={820} y={860} size={34} color={C.cyan} op={aparece(t, T.frena)}>
          aire
        </Texto>
        <Tarjeta x={60} y={1000} w={330} h={120} op={aparece(t, T.acelerar)}>
          <Texto x={225} y={1078} size={52} color={C.yellow}>
            {`${v} km/h`}
          </Texto>
        </Tarjeta>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.acelerar)}>
          {t < T.uno ? "el aire la frena" : "desde 10 km o desde 1"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.doscientos} x={225} y={1060} tam={110} color={C.yellow} />
    </>
  );
};

// E. La salvó cómo cayó: dentro del fuselaje, en una ladera nevada, con árboles que amortiguaron el golpe
export const Ladera: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const y = interpolate(t, [T.fuselaje, T.arboles + 0.6], [700, 1080], clamp);
  const sk = sacudida(t, T.arboles + 0.6, 16, 0.5);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.salvo, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#B8D0E8" />
        <path d="M -60 1520 L -60 1300 L 1140 900 L 1140 1520 Z" fill="#F8FAFC" opacity={aparece(t, T.nevada)} />
        {[[700, 1100], [860, 1040], [1000, 990], [560, 1150]].map(([x, yy], i) => (
          <g key={i} opacity={aparece(t, T.arboles + i * 0.15)}>
            <path d={`M ${x} ${yy - 160} L ${x + 60} ${yy} L ${x - 60} ${yy} Z`} fill="#2A6A3A" />
          </g>
        ))}
        <g transform={`translate(${sk.dx} ${sk.dy})`}>
          <Avion x={600} y={y} s={0.8} rot={interpolate(t, [T.fuselaje, T.arboles + 0.6], [-30, 18], clamp)} roto={1} />
        </g>
        <Texto x={540} y={650} size={44} color="#1A2A3A" op={aparece(t, T.salvo)}>
          {t < T.nevada ? "dentro del fuselaje" : t < T.arboles ? "sobre una ladera nevada" : "árboles que frenaron el golpe"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.arboles + 0.6} x={700} y={1080} tam={120} color={C.white} />
    </>
  );
};

// F. ¿Y qué recordaba? Nada: despertó del coma sin recordar la caída
export const Recuerdo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#1A2238" />
        <rect x={200} y={1100} width={680} height={140} rx={20} fill="#E8ECF0" />
        <circle cx={300} cy={1060} r={60} fill="#F0D8B8" />
        <rect x={360} y={1040} width={460} height={80} rx={30} fill="#8AB8E8" />
        <path d="M 920 900 l 40 0 l 30 -80 l 40 160 l 30 -80 l 60 0" stroke="#3AE87A" strokeWidth={6} fill="none" opacity={aparece(t, T.coma - 0.6)} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          ¿y qué recordaba?
        </Texto>
        <Tarjeta x={340} y={760} w={400} h={110} op={aparece(t, T.coma - 1.4)}>
          <Texto x={540} y={834} size={60} color={C.yellow}>
            nada
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.coma - 1.4} x={540} y={815} r={260} color={C.yellow} />
    </>
  );
};

// G. Cierre: por eso sobrevivió a diez kilómetros (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
