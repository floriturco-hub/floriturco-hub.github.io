import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha, Medidor } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/bulbo/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Proa de bulbo: interferencia destructiva con la ola de proa; ahorros típicos 5-15 %.
export const T = {
  bola: 0.87, // bola
  barcos: 1.96, // barcos
  protuberancia: 4.80, // protuberancia
  punta: 6.04, // punta
  final: 7.05, // final
  avanza: 10.14, // avanza
  ola: 12.36, // ola
  energia: 15.31, // energía
  frena: 16.07, // frena
  bulbo: 18.25, // bulbo
  superficie: 20.73, // superficie
  propia: 22.11, // propia
  desfasada: 23.89, // desfasada
  sube: 25.75, // sube
  baja: 27.13, // baja
  cancelan: 28.84, // cancelan
  atras: 31.31, // atrás
  resistencia: 33.67, // resistencia
  velocidad: 35.49, // velocidad
  ahorro: 37.53, // ahorro
  quince: 38.91, // quince
  eso: 41.02, // eso
  fin: 42.18, // FIN
};

const MAR = "#1A4A7A";
const CASCO = "#C8303C";

// Proa vista de lado; nivel del agua en y
const Proa: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly brillo?: number; readonly op?: number }> = ({ x, y, s = 1, brillo = 0, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M -600 -260 L 120 -260 L 200 -40 L 160 100 L -600 100 Z" fill="#2A2A3A" />
    <path d="M -600 -40 L 200 -40 L 160 100 L -600 100 Z" fill={CASCO} />
    <ellipse cx={180} cy={150} rx={110} ry={70} fill={CASCO} />
    <ellipse cx={180} cy={150} rx={120} ry={80} fill={C.yellow} opacity={brillo * 0.5} filter="url(#brillo)" />
    <rect x={-560} y={-240} width={420} height={60} fill="#E8E8F0" />
  </g>
);

const Agua: React.FC<{ readonly y: number; readonly t: number; readonly amp?: number }> = ({ y, t, amp = 12 }) => {
  const pts = new Array(60).fill(0).map((_, i) => `${-60 + i * 21},${y + amp * Math.sin(i * 0.5 - t * 3)}`);
  return <path d={`M -60 1560 L ${pts.join(" L ")} L 1200 1560 Z`} fill={MAR} opacity={0.75} />;
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Proa x={540} y={980} s={1.1} brillo={0.6 + 0.4 * Math.sin(t * 3)} />
    <Agua y={940} t={t} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿para qué es esta bola?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.barcos], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.yellow} />
    </>
  );
};

// B. Barcos grandes con una protuberancia redonda bajo el agua en la punta + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.barcos, T.avanza], [1, 1.05])}>
      <Proa x={500} y={1000} brillo={aparece(t, T.protuberancia)} />
      <Agua y={960} t={t} />
      <Texto x={680} y={1330} size={34} color={C.yellow} op={aparece(t, T.punta)}>
        bajo el agua, en la punta
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.avanza} texto="cuánto combustible ahorra: al final" />
    </Lienzo>
  );
};

// C. Al avanzar levanta una ola en la proa: gasta mucha energía y frena al barco
export const OlaProa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ola = aparece(t, T.ola);
  return (
    <Lienzo zoom={interpolate(t, [T.avanza, T.bulbo], [1, 1.05])}>
      <g transform="translate(400 1000)">
        <path d="M -600 -260 L 120 -260 L 200 -40 L 160 100 L -600 100 Z" fill="#2A2A3A" />
        <path d="M -600 -40 L 200 -40 L 160 100 L -600 100 Z" fill={CASCO} />
      </g>
      <Agua y={960} t={t} />
      <path d={`M 560 960 Q 660 ${960 - 120 * ola} 760 960 Z`} fill="#6AC8FF" opacity={ola} />
      <Medidor x={230} y={700} w={620} valor={interpolate(t, [T.energia, T.energia + 1], [0.9, 0.4], clamp)} color={C.yellow} etiqueta="energía" op={aparece(t, T.energia)} />
      <Flecha x1={700} y1={1250} x2={420} y2={1250} color={C.red} op={aparece(t, T.frena)} />
      <Texto x={560} y={1340} size={34} color={C.red} op={aparece(t, T.frena)}>
        la ola frena al barco
      </Texto>
    </Lienzo>
  );
};

// D. El bulbo va adelante, bajo la superficie, y levanta su propia ola
export const Bulbo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.bulbo, T.desfasada], [1, 1.05])}>
        <Proa x={420} y={1000} brillo={aparece(t, T.bulbo)} />
        <Agua y={960} t={t} />
        <Tarjeta x={290} y={620} w={500} h={110} op={aparece(t, T.bulbo - 0.1)}>
          <Texto x={540} y={690} size={52} color={C.yellow}>
            bulbo
          </Texto>
        </Tarjeta>
        <path d={`M 560 960 Q 640 ${960 - 90 * aparece(t, T.propia)} 720 960 Z`} fill={C.yellow} opacity={0.6 * aparece(t, T.propia)} />
        <Texto x={600} y={1330} size={34} color={C.white} op={aparece(t, T.propia)}>
          levanta su propia ola
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.bulbo} x={600} y={1150} tam={70} color={C.yellow} />
    </>
  );
};

// E. Desfasadas: donde una sube, la otra baja; se cancelan, menos olas, menos resistencia
export const Cancela: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const suma = aparece(t, T.cancelan);
  const linea = (y: number, f: number, a: number) => new Array(70).fill(0).map((_, i) => `${180 + i * 10},${y + a * Math.sin(i * 0.25 - t * 3 + f)}`).join(" ");
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.desfasada, T.velocidad], [1, 1.05])}>
        <Texto x={540} y={660} size={30} color="#6AC8FF" op={aparece(t, T.sube)}>
          ola de la proa
        </Texto>
        <polyline points={linea(740, 0, 60)} fill="none" stroke="#6AC8FF" strokeWidth={8} opacity={aparece(t, T.desfasada)} />
        <Texto x={540} y={860} size={30} color={C.yellow} op={aparece(t, T.baja)}>
          ola del bulbo
        </Texto>
        <polyline points={linea(940, Math.PI, 60)} fill="none" stroke={C.yellow} strokeWidth={8} opacity={aparece(t, T.desfasada)} />
        <Texto x={540} y={1060} size={34} color="#3DFFA6" op={suma}>
          = se cancelan en parte
        </Texto>
        <polyline points={linea(1150, 0, 12)} fill="none" stroke="#3DFFA6" strokeWidth={8} opacity={suma} />
        <Medidor x={230} y={1330} w={620} valor={0.9 - 0.4 * aparece(t, T.resistencia)} color={C.red} etiqueta="resistencia" op={aparece(t, T.atras)} />
      </Lienzo>
      <Onda t={t} d={T.cancelan} x={540} y={1150} r={240} color="#3DFFA6" />
    </>
  );
};

// F. Funciona mejor a su velocidad de diseño; ahorro de hasta un 15 % de combustible
export const Ahorro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.velocidad, T.eso], [1, 1.06])}>
        <Texto x={540} y={680} size={34} color={C.white} op={aparece(t, T.velocidad)}>
          mejor a su velocidad de diseño
        </Texto>
        <Cifra x={540} y={940} texto="hasta 15 %" sub="menos combustible" op={aparece(t, T.quince - 0.3)} w={600} />
        <g opacity={aparece(t, T.quince)} transform="translate(540 1250)">
          <path d="M 0 -90 Q 70 0 60 40 Q 50 90 0 90 Q -50 90 -60 40 Q -70 0 0 -90 Z" fill="#2A2A34" stroke={C.yellow} strokeWidth={6} />
        </g>
      </Lienzo>
      <Destello t={t} d={T.quince} x={540} y={900} tam={90} color={C.yellow} />
    </>
  );
};

// G. Cierre: para eso es esta bola (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
