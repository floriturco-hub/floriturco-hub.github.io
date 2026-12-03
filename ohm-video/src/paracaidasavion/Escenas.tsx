import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/paracaidasavion/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Sin paracaídas en aviones comerciales: altitud, frío, presurización, sin entrenamiento;
// la mayoría de accidentes, en despegue/aterrizaje.
export const T = {
  aviones: 2.15, // aviones
  chalecos: 3.38, // chalecos
  ningun: 5.53, // ningún
  final: 7.13, // final
  diez: 11.27, // diez
  ochocientos: 13.20, // ochocientos
  oxigeno: 16.44, // oxígeno
  cincuenta: 17.75, // cincuenta
  presurizada: 20.29, // presurizada
  puerta: 21.82, // puerta
  saltar: 24.47, // saltar
  caos: 27.86, // caos
  yp: 30.55, // ¿Y
  despegar: 33.27, // despegar
  abra: 36.80, // abra
  eso: 37.38, // eso
  fin: 39.05, // FIN
};

const CIELO = "#6AA8E0";

const Avion: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -260 -30 L 200 -30 Q 270 -30 290 0 Q 270 30 200 30 L -260 30 Z" fill={C.white} />
    <path d="M -40 -20 L 60 -150 L 110 -150 L 50 -20 Z M -40 20 L 60 150 L 110 150 L 50 20 Z" fill="#D8E0E8" />
    <path d="M -240 -20 L -270 -110 L -220 -110 L -190 -20 Z" fill="#D83A3A" />
    {Array.from({ length: 9 }, (_, i) => (
      <circle key={i} cx={-200 + i * 42} cy={-8} r={8} fill="#5A7AA0" />
    ))}
  </g>
);

const Paracaidas: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -120 0 Q 0 -140 120 0 Q 60 -20 0 0 Q -60 -20 -120 0 Z" fill="#FF8A3A" />
    <path d="M -120 0 L 0 130 M 120 0 L 0 130 M 0 0 L 0 130" stroke="#3A3A3A" strokeWidth={3} />
    <circle cx={0} cy={140} r={14} fill="#3A3A3A" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
    <Avion x={540} y={1000 + 6 * Math.sin(t * 2)} s={1.3} />
    <Paracaidas x={540} y={1260} s={0.8} />
    <Cruz x={540} y={1310} s={110} op={0.9} />
    <Texto x={540} y={780} size={110} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué no hay paracaídas?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.aviones], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Hay chalecos y máscaras de oxígeno, pero ningún paracaídas + bucle abierto (cuándo ocurren los accidentes)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.aviones, T.diez], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#3A4A6A" />
      <g opacity={aparece(t, T.chalecos)}>
        <path d="M 200 900 L 260 820 L 320 900 L 320 1100 L 200 1100 Z" fill="#FFB020" />
        <Texto x={260} y={1170} size={30} color={C.white}>
          chaleco
        </Texto>
        <path d="M 480 860 Q 540 820 600 860 L 590 960 Q 540 990 490 960 Z" fill="#F8D8C8" />
        <path d="M 540 990 Q 540 1060 600 1100" fill="none" stroke="#C8C8D0" strokeWidth={6} />
        <Texto x={540} y={1170} size={30} color={C.white}>
          oxígeno
        </Texto>
      </g>
      <g opacity={aparece(t, T.ningun)}>
        <Paracaidas x={820} y={900} s={0.8} />
        <Cruz x={820} y={960} s={100} />
      </g>
      <BucleAbierto t={t} d={T.final} hasta={T.diez} texto="cuándo ocurren de verdad los accidentes: al final" />
    </Lienzo>
  );
};

// C. 10 km de altura, >800 km/h; haría falta oxígeno y hace −50 °C
export const Altura: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.diez, T.presurizada], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#1A3A7A" />
        <Avion x={540} y={760} s={0.7} />
        <g opacity={aparece(t, T.diez)}>
          <Cifra x={300} y={1000} texto="10 km" sub="de altura" color={C.white} />
        </g>
        <g opacity={aparece(t, T.ochocientos)}>
          <Cifra x={780} y={1000} texto="+800 km/h" color={C.yellow} />
        </g>
        <g opacity={aparece(t, T.oxigeno)}>
          <Texto x={300} y={1320} size={40} color={C.cyan}>
            sin oxígeno
          </Texto>
        </g>
        <g opacity={aparece(t, T.cincuenta)}>
          <Cifra x={780} y={1300} texto="−50 °C" color={C.cyan} />
        </g>
      </Lienzo>
      <Destello t={t} d={T.cincuenta} x={780} y={1280} tam={80} color={C.cyan} />
    </>
  );
};

// D. Cabina presurizada: abrir una puerta es casi imposible; saltar cientos sin entrenamiento sería un caos
export const Puerta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.presurizada, T.yp], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#D8DCE0" />
      <g opacity={1 - aparece(t, T.saltar)}>
        <rect x={340} y={760} width={400} height={640} rx={60} fill="#B8BCC4" stroke="#8A8E96" strokeWidth={10} />
        <rect x={640} y={1040} width={60} height={30} rx={10} fill="#5A5E66" />
        <g opacity={aparece(t, T.presurizada)}>
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M ${300 - i * 40} ${900 + i * 120} l 60 0 l -14 -14 m 14 14 l -14 14`} stroke="#3A6AC8" strokeWidth={8} fill="none" />
          ))}
          <Texto x={540} y={680} size={40} color="#2A2A2A">
            cabina presurizada
          </Texto>
        </g>
        <Cruz x={540} y={1080} s={90} op={aparece(t, T.puerta)} />
      </g>
      <g opacity={aparece(t, T.saltar)}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        {Array.from({ length: 16 }, (_, i) => (
          <g key={i} transform={`translate(${120 + ((i * 137) % 860)} ${760 + ((i * 89) % 560) + 20 * Math.sin(t * 4 + i)})`}>
            <circle r={14} fill="#3A3A3A" />
            <path d="M -18 10 L 18 10 L 0 50 Z" fill="#3A3A3A" />
          </g>
        ))}
        <Tarjeta x={190} y={620} w={700} h={100} op={aparece(t, T.caos)}>
          <Texto x={540} y={686} size={42} color="#FF6A5A">
            sería un caos
          </Texto>
        </Tarjeta>
      </g>
    </Lienzo>
  );
};

// E. ¿Y los accidentes? La mayoría al despegar o aterrizar, demasiado bajo para que un paracaídas se abra
export const Accidentes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <rect x={-60} y={1380} width={1200} height={140} fill="#6A6A6A" />
        <path d="M 120 1370 Q 540 700 960 1370" fill="none" stroke={C.white} strokeWidth={6} strokeDasharray="20 14" />
        <g opacity={aparece(t, T.despegar)}>
          <circle cx={200} cy={1260} r={90} fill="#FF6A5A" opacity={0.4} />
          <circle cx={880} cy={1260} r={90} fill="#FF6A5A" opacity={0.4} />
          <Avion x={230} y={1300} s={0.35} rot={-20} />
          <Avion x={850} y={1300} s={0.35} rot={20} />
        </g>
        <Texto x={540} y={650} size={44} color={C.yellow} op={aparece(t, T.yp)}>
          ¿y los accidentes?
        </Texto>
        <Tarjeta x={190} y={900} w={700} h={110} op={aparece(t, T.abra)}>
          <Texto x={540} y={970} size={40} color={C.white}>
            demasiado bajo para saltar
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.despegar} x={200} y={1260} r={160} color="#FF6A5A" />
    </>
  );
};

// F. Cierre: por eso no hay paracaídas (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
