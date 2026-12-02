import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Persona, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/reactor/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Inspirado en «What If?» (Randall Munroe): piscina de combustible gastado.
export const T = {
  nuclear: 1.26, // nuclear
  centrales: 2.48, // centrales
  combustible: 3.74, // combustible
  profundas: 6.14, // profundas
  final: 7.30, // final
  agua: 9.78, // agua
  escudo: 10.38, // escudo
  frena: 12.70, // frena
  trabajadores: 15.52, // trabajadores
  borde: 17.04, // borde
  nadaras: 17.92, // nadaras
  superficie: 18.44, // superficie
  calle: 21.50, // calle
  peligro: 22.28, // peligro
  bucear: 22.94, // bucear
  mortal: 25.94, // mortal
  azul2: 28.18, // azul
  particulas: 29.02, // partículas
  rapido: 30.72, // rápido
  brillo: 33.36, // brillo
  cherenkov: 35.14, // Cherenkov
  si: 36.16, // Sí
  fin: 38.16, // FIN
};

const AGUA = "#1E6AC8";
const CHER = "#4AB8FF";

// Piscina en corte: barras de combustible al fondo
const Piscina: React.FC<{ readonly t: number; readonly glow?: number }> = ({ t, glow = 0.5 }) => (
  <g>
    <rect x={120} y={760} width={840} height={700} fill="#5A6070" />
    <rect x={140} y={780} width={800} height={660} fill={AGUA} />
    <path d={`M 140 ${790 + 6 * Math.sin(t * 2)} Q 540 ${780 - 6 * Math.sin(t * 2)} 940 ${790 + 6 * Math.sin(t * 2)}`} stroke="#BFE8FF" strokeWidth={6} fill="none" />
    <ellipse cx={540} cy={1360} rx={340} ry={110} fill={CHER} opacity={glow * (0.7 + 0.3 * Math.sin(t * 3))} filter="url(#brillo)" />
    {new Array(9).fill(0).map((_, i) => (
      <rect key={i} x={260 + i * 64} y={1280} width={40} height={150} rx={6} fill="#8A90A4" />
    ))}
  </g>
);

const Nadador: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly s?: number }> = ({ x, y, t, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={70} ry={18} fill="#E8B48E" />
    <circle cx={80} cy={-6} r={22} fill="#E8B48E" />
    <path d={`M 40 0 L ${70 + 30 * Math.cos(t * 6)} ${-30 + 20 * Math.sin(t * 6)}`} stroke="#E8B48E" strokeWidth={14} strokeLinecap="round" />
    <path d={`M -60 0 L -110 ${10 * Math.sin(t * 8)}`} stroke="#E8B48E" strokeWidth={14} strokeLinecap="round" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Piscina t={t} glow={0.9} />
    <Nadador x={540 + 60 * Math.sin(t)} y={800} t={t} s={1.1} />
    <Texto x={860} y={700} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿puedes nadar en una piscina nuclear?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.centrales], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={CHER} />
    </>
  );
};

// B. El combustible usado se guarda al fondo de piscinas profundas + bucle abierto (el azul)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.centrales, T.agua], [1, 1.05])}>
        <Piscina t={t} glow={0.9 * aparece(t, T.combustible)} />
        <Texto x={540} y={1250} size={34} color={C.white} op={aparece(t, T.combustible)}>
          combustible usado
        </Texto>
        <g opacity={aparece(t, T.profundas)}>
          <line x1={990} y1={790} x2={990} y2={1420} stroke={C.yellow} strokeWidth={4} />
          <Texto x={1000} y={1120} size={30} color={C.yellow} anchor="end">
            profunda
          </Texto>
        </g>
        <BucleAbierto t={t} d={T.final} hasta={T.agua} texto="por qué brilla azul: al final" />
      </Lienzo>
    </>
  );
};

// C. El agua es un escudo: cada pocos centímetros frena buena parte de la radiación
export const Escudo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.agua, T.nadaras], [1, 1.05])}>
        <Piscina t={t} glow={0.6} />
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1={140} y1={1260 - i * 100} x2={940} y2={1260 - i * 100} stroke="#BFE8FF" strokeWidth={2} strokeDasharray="10 10" opacity={0.5 * aparece(t, T.frena)} />
        ))}
        {[0, 1, 2, 3, 4, 5].map((k) => {
          const u = (t * 0.6 + k / 6) % 1;
          const y = 1270 - u * 480;
          return <circle key={k} cx={300 + k * 100} cy={y} r={14 * (1 - u)} fill={C.yellow} opacity={(1 - u) * aparece(t, T.escudo)} />;
        })}
        <g opacity={aparece(t, T.trabajadores)}>
          <Persona x={880} y={730} s={0.6} color={C.yellow} />
          <Visto x={970} y={660} s={36} />
        </g>
        <Texto x={540} y={660} size={40} color={C.cyan} op={aparece(t, T.escudo)}>
          el agua: un escudo
        </Texto>
      </Lienzo>
    </>
  );
};

// D. En la superficie recibirías menos radiación que paseando por la calle
export const Superficie: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.nadaras, T.peligro], [1, 1.05])}>
        <Piscina t={t} glow={0.6} />
        <Nadador x={540 + 60 * Math.sin(t)} y={800} t={t} />
        <Tarjeta x={190} y={600} w={700} h={130} op={aparece(t, T.calle - 0.3)}>
          <Texto x={540} y={655} size={34} color={C.white}>
            menos radiación que
          </Texto>
          <Texto x={540} y={705} size={38} color={C.yellow}>
            paseando por la calle
          </Texto>
        </Tarjeta>
        <Visto x={760} y={900} s={50} op={aparece(t, T.calle)} />
      </Lienzo>
    </>
  );
};

// E. El peligro: bucear hasta el fondo, donde podrías recibir una dosis mortal
export const Fondo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const baja = interpolate(t, [T.bucear - 0.2, T.mortal], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.peligro, T.azul2], [1, 1.05])}>
        <Piscina t={t} glow={0.6} />
        <g transform={`translate(540 ${830 + 360 * baja}) rotate(${90 * baja})`}>
          <Nadador x={0} y={0} t={t} />
        </g>
        <rect x={140} y={1180} width={800} height={260} fill={C.red} opacity={0.35 * aparece(t, T.mortal)} />
        <Texto x={540} y={660} size={48} color={C.red} op={aparece(t, T.peligro)}>
          el peligro: el fondo
        </Texto>
        <Texto x={540} y={1500} size={36} color={C.red} op={aparece(t, T.mortal)}>
          dosis mortal en poco tiempo
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.mortal} x={540} y={1300} r={300} color={C.red} />
    </>
  );
};

// F. Partículas más rápidas que la luz en el agua: radiación de Cherenkov
export const Cherenkov: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const px = 160 + 760 * Math.min(1, Math.max(0, (t - T.particulas) * 0.4));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.azul2, T.si], [1, 1.06])}>
        <rect x={60} y={760} width={960} height={600} rx={20} fill={AGUA} />
        <g opacity={aparece(t, T.particulas)}>
          {[0, 1, 2, 3, 4].map((k) => {
            const r = 40 + k * 70;
            return <circle key={k} cx={px - r * 1.6} cy={1060} r={r} fill="none" stroke={CHER} strokeWidth={4} opacity={0.6 - k * 0.1} />;
          })}
          <path d={`M ${px} 1060 L ${px - 600} ${1060 - 330} M ${px} 1060 L ${px - 600} ${1060 + 330}`} stroke={CHER} strokeWidth={10} opacity={aparece(t, T.brillo)} filter="url(#brillo)" />
          <circle cx={px} cy={1060} r={16} fill={C.yellow} filter="url(#brillo)" />
        </g>
        <Texto x={540} y={680} size={36} color={C.white} op={aparece(t, T.rapido)}>
          más rápido que la luz... en el agua
        </Texto>
        <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.cherenkov - 0.3)}>
          <Texto x={540} y={1445} size={40} color={CHER}>
            radiación de Cherenkov
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.brillo} x={760} y={1060} tam={100} color={CHER} />
      <Particulas t={t} d={T.brillo} x={760} y={1060} n={24} semilla="ch" velocidad={300} gravedad={0} vida={0.8} duracion={0.3} colores={[CHER, "#FFFFFF"]} />
    </>
  );
};

// G. Cierre: sí, puedes nadar en una piscina nuclear (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.si, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
