import { interpolate } from "remotion";
import { Destello, Onda, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cuervoscaras/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). John Marzluff (Universidad de Washington, Seattle, 2006): cuervos atrapados con una máscara
// regañaban a quien la llevara; aprendieron también cuervos no atrapados y sus crías; ~17 años después aún regañaban.
export const T = {
  seattle: 1.96, // Seattle
  mascara: 4.07, // máscara
  olvidaron: 7.05, // olvidaron
  final: 8.14, // final
  seis: 11.56, // seis
  marzluff: 13.24, // Marzluff
  soltaron: 17.20, // soltaron
  campus: 21.09, // campus
  perseguian: 23.20, // perseguían
  raro: 24.98, // raro
  nunca: 26.98, // nunca
  ensenado: 29.67, // enseñado
  crias: 32.69, // crías
  yp: 33.38, // ¿Y
  diecisiete: 34.40, // Diecisiete
  todavia: 36.51, // todavía
  eso: 38.62, // eso
  fin: 40.44, // FIN
};

const CIELO = "#7A8A9A";

// Cuervo negro posado o volando (`vuela` 0..1 abre las alas)
const Cuervo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly vuela?: number; readonly op?: number }> = ({ x, y, s = 1, t, vuela = 0, op = 1 }) => {
  const ala = vuela * 40 * Math.sin(t * 14 + x);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      <path d={`M -10 0 Q -60 ${-30 - ala} -90 ${-10 - ala} Q -50 10 -10 10 Z`} fill="#1A1A22" />
      <path d={`M 10 0 Q 60 ${-30 - ala} 90 ${-10 - ala} Q 50 10 10 10 Z`} fill="#1A1A22" opacity={vuela} />
      <ellipse cx={0} cy={0} rx={50} ry={28} fill="#14141A" />
      <circle cx={46} cy={-20} r={22} fill="#14141A" />
      <path d="M 64 -24 L 92 -16 L 64 -10 Z" fill="#2A2A30" />
      <circle cx={52} cy={-26} r={4} fill="#E8E8F0" />
      <path d="M -50 0 L -84 14 L -50 16 Z" fill="#14141A" />
    </g>
  );
};

// Persona con la máscara de «cavernícola»
const ConMascara: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g>
    <Persona x={x} y={y} s={s} color="#3A4A6A" />
    <g transform={`translate(${x} ${y - 150 * s}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={50} ry={56} fill="#D8B888" />
      <path d="M -50 -20 Q 0 -80 50 -20 L 40 -40 Q 0 -70 -40 -40 Z" fill="#5A3A1A" />
      <rect x={-34} y={-14} width={24} height={8} fill="#3A2A1A" />
      <rect x={10} y={-14} width={24} height={8} fill="#3A2A1A" />
      <path d="M -20 26 Q 0 36 20 26" stroke="#3A2A1A" strokeWidth={5} fill="none" />
    </g>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
    <rect x={-60} y={1420} width={1200} height={100} fill="#4A5A3A" />
    <ConMascara x={540} y={1400} s={1.2} />
    <Cuervo x={260 + 30 * Math.sin(t * 2)} y={880} t={t} vuela={1} />
    <Cuervo x={820 + 30 * Math.sin(t * 2 + 1)} y={960} t={t} vuela={1} s={0.9} />
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿un cuervo te puede odiar?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.seattle], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. En Seattle, científicos con una máscara atrapan cuervos, y los cuervos no lo olvidan + bucle abierto (cuánto dura el rencor)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.seattle, T.seis], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
      <rect x={-60} y={1420} width={1200} height={100} fill="#4A5A3A" />
      <ConMascara x={360} y={1400} s={1.1} />
      <Cuervo x={760} y={1380} t={t} s={1.2} op={aparece(t, T.mascara)} />
      <Texto x={540} y={650} size={46} color="#1A2A3A" op={aparece(t, T.seattle)}>
        Seattle
      </Texto>
      <Tarjeta x={190} y={760} w={700} h={100} op={aparece(t, T.olvidaron)}>
        <Texto x={540} y={826} size={40} color={C.yellow}>
          no lo olvidaron
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.seis} texto="cuánto dura su rencor: al final" />
    </Lienzo>
  );
};

// C. 2006: John Marzluff y su equipo atrapan cuervos con la máscara puesta y los sueltan sin daño
export const Experimento: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const suelta = interpolate(t, [T.soltaron, T.soltaron + 1.5], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.seis, T.campus], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
      <rect x={-60} y={1420} width={1200} height={100} fill="#4A5A3A" />
      <Cifra x={540} y={760} texto="2006" op={aparece(t, T.seis)} w={360} />
      <ConMascara x={300} y={1400} s={1} />
      <g opacity={aparece(t, T.marzluff) * (1 - suelta)}>
        {Array.from({ length: 6 }, (_, i) => (
          <line key={i} x1={560 + i * 50} y1={1100} x2={560 + i * 50} y2={1400} stroke="#C8C8D0" strokeWidth={3} />
        ))}
        {Array.from({ length: 6 }, (_, i) => (
          <line key={i} x1={560} y1={1100 + i * 60} x2={810} y2={1100 + i * 60} stroke="#C8C8D0" strokeWidth={3} />
        ))}
      </g>
      <Cuervo x={interpolate(suelta, [0, 1], [690, 960])} y={interpolate(suelta, [0, 1], [1300, 900])} t={t} vuela={suelta} op={aparece(t, T.marzluff)} />
      <Texto x={700} y={1480} size={36} color={C.white} op={aparece(t, T.soltaron)}>
        sin hacerles daño
      </Texto>
    </Lienzo>
  );
};

// D. Después, quien caminaba por el campus con esa máscara era perseguido a graznidos
export const Persiguen: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const s = sacudida(t, T.perseguian, 12);
  const x = interpolate(t, [T.campus, T.raro], [200, 760], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.campus, T.raro], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#8A9AAA" />
        <rect x={-60} y={1420} width={1200} height={100} fill="#6A6A6A" />
        <rect x={60} y={800} width={300} height={460} fill="#B8A898" />
        <rect x={700} y={760} width={360} height={500} fill="#A89888" />
        <g transform={`translate(${s.dx} ${s.dy})`}>
          <ConMascara x={x} y={1400} s={1} />
        </g>
        {[0, 1, 2, 3].map((i) => (
          <Cuervo key={i} x={x - 120 + i * 80 + 20 * Math.sin(t * 3 + i)} y={1000 - (i % 2) * 70} t={t} vuela={1} s={0.7} op={aparece(t, T.perseguian)} />
        ))}
        <Texto x={540} y={650} size={44} color="#1A2A3A" op={aparece(t, T.campus)}>
          paseo con la máscara
        </Texto>
        <Texto x={540} y={760} size={40} color={C.red} op={aparece(t, T.perseguian)}>
          ¡cra, cra, cra!
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.perseguian} x={x} y={1000} r={240} color={C.red} />
    </>
  );
};

// E. Lo más raro: también atacaban cuervos nunca atrapados; los otros les enseñaron, y luego a sus crías
export const Aprenden: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.raro, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#2A2A3A" />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.raro)}>
          lo más raro…
        </Texto>
        <Cuervo x={300} y={950} t={t} s={1.3} />
        <Texto x={300} y={1060} size={32} color={C.grey}>
          atrapado
        </Texto>
        <Flecha x1={430} y1={950} x2={640} y2={950} color={C.yellow} grosor={6} op={aparece(t, T.ensenado)} />
        <Cuervo x={780} y={950} t={t} s={1.3} op={aparece(t, T.nunca)} />
        <Texto x={780} y={1060} size={32} color={C.yellow} op={aparece(t, T.nunca)}>
          nunca atrapado
        </Texto>
        <g opacity={aparece(t, T.crias)}>
          <Flecha x1={780} y1={1110} x2={780} y2={1220} color={C.yellow} grosor={6} />
          <Cuervo x={700} y={1300} t={t} s={0.7} />
          <Cuervo x={860} y={1300} t={t} s={0.7} />
          <Texto x={780} y={1400} size={32} color={C.yellow}>
            sus crías
          </Texto>
        </g>
        <Tarjeta x={60} y={1180} w={500} h={100} op={aparece(t, T.ensenado)}>
          <Texto x={310} y={1246} size={36} color={C.white}>
            qué cara odiar
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.nunca} x={780} y={950} tam={90} color={C.yellow} />
    </>
  );
};

// F. ¿Y el rencor? 17 años después, algunos todavía regañaban a la máscara
export const Rencor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <rect x={-60} y={1420} width={1200} height={100} fill="#4A5A3A" />
        <Texto x={540} y={650} size={44} color="#1A2A3A" op={aparece(t, T.yp)}>
          ¿y el rencor?
        </Texto>
        <Cifra x={540} y={830} texto="17 años" sub="después" op={aparece(t, T.diecisiete)} />
        <ConMascara x={380} y={1400} s={1} />
        <Cuervo x={760} y={1150} t={t} vuela={aparece(t, T.todavia)} s={1.1} op={aparece(t, T.todavia)} />
        <Texto x={760} y={1060} size={38} color={C.red} op={aparece(t, T.todavia)}>
          ¡cra!
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.todavia} x={760} y={1150} r={200} color={C.red} />
    </>
  );
};

// G. Cierre: por eso un cuervo te puede odiar (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
