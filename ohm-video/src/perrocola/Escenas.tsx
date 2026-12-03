import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Emoji } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/perrocola/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Quaranta, Siniscalchi y Vallortigara (Current Biology, 2007): asimetría del meneo, a la derecha
// ante el dueño y a la izquierda ante un perro desconocido dominante. Cola alta y rígida = alerta; baja = miedo.
export const T = {
  crees: 1.96, // Crees
  final: 5.13, // final
  siempre: 8.51, // siempre
  comunicacion: 10.76, // comunicación
  alta: 13.53, // alta
  tension: 16.29, // tensión
  baja: 18.25, // baja
  miedo: 20.14, // miedo
  relajada: 21.38, // relajada
  circulos: 23.86, // círculos
  yp: 26.25, // ¿Y
  italiano: 27.67, // italiano
  derecha: 31.49, // derecha
  izquierda: 34.69, // izquierda
  eso: 35.56, // eso
  fin: 38.11, // FIN
};

const FONDO = "#1E2A30";

// Perro de perfil (mirando a la derecha); `ang` ángulo base de la cola (grados, 0 = horizontal, negativo = arriba);
// `amp` amplitud del meneo; `vel` velocidad; `sesgo` desplaza el meneo hacia un lado
const Perro: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly ang?: number; readonly amp?: number; readonly vel?: number; readonly s?: number }> = ({ x, y, t, ang = -30, amp = 20, vel = 8, s = 1 }) => {
  const a = ang + amp * Math.sin(t * vel);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform={`translate(-170 -40) rotate(${a})`}>
        <path d="M 0 0 Q -80 -10 -150 0" stroke="#C8925A" strokeWidth={26} strokeLinecap="round" fill="none" />
      </g>
      <ellipse cx={0} cy={0} rx={190} ry={90} fill="#C8925A" />
      {[-130, -60, 70, 140].map((px) => (
        <rect key={px} x={px - 18} y={50} width={36} height={130} rx={14} fill="#B07A42" />
      ))}
      <circle cx={200} cy={-80} r={80} fill="#C8925A" />
      <ellipse cx={270} cy={-60} rx={50} ry={34} fill="#D8A26A" />
      <circle cx={318} cy={-70} r={14} fill="#2A1A1A" />
      <circle cx={210} cy={-100} r={12} fill="#2A1A1A" />
      <path d="M 160 -140 Q 140 -60 180 -50" fill="#8A5A2A" stroke="#8A5A2A" strokeWidth={30} strokeLinecap="round" />
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Perro x={500} y={1120} t={t} s={1.3} amp={35} vel={10} />
    <Texto x={860} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿tu perro mueve la cola feliz?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.crees], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Crees que si mueve la cola está contento + bucle abierto (qué lado)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.crees, T.siempre], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Perro x={480} y={1140} t={t} s={1.2} amp={35} vel={10} />
      <Emoji x={840} y={820} s={130} op={aparece(t, T.crees + 1.2)}>
        😊
      </Emoji>
      <BucleAbierto t={t} d={T.final} hasta={T.siempre} texto="qué lado de la cola: al final" />
    </Lienzo>
  );
};

// C. No siempre: es comunicación. Alta y rígida que vibra rápido = tensión o alerta
export const Alerta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const alta = t >= T.alta;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.siempre, T.baja], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Perro x={520} y={1140} t={t} s={1.2} ang={alta ? -75 : -30} amp={alta ? 6 : 30} vel={alta ? 30 : 9} />
        {t < T.alta && (
          <Emoji x={840} y={820} s={120} op={aparece(t, T.comunicacion)}>
            💬
          </Emoji>
        )}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.siempre)}>
          {t < T.comunicacion ? "no siempre" : t < T.alta ? "es una forma de comunicación" : t < T.tension ? "alta, rígida y vibrando..." : "...tensión o alerta"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.tension} x={330} y={900} tam={120} color={C.red} />
    </>
  );
};

// D. Baja, entre las patas = miedo. Relajada, a media altura, en grandes círculos = alegría
export const Emociones: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const relaj = t >= T.relajada;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.baja, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Perro x={520} y={1140} t={t} s={1.2} ang={relaj ? -10 : 60} amp={relaj ? 40 : 3} vel={relaj ? 7 : 4} />
        <Tarjeta x={240} y={1390} w={600} h={100} op={aparece(t, relaj ? T.circulos : T.miedo)}>
          <Texto x={540} y={1456} size={46} color={relaj ? C.yellow : C.cyan}>
            {relaj ? "😄 alegría" : "😨 miedo"}
          </Texto>
        </Tarjeta>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.baja)}>
          {t < T.relajada ? "baja, entre las patas" : "relajada, en grandes círculos"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.circulos} x={330} y={1100} r={240} color={C.yellow} />
    </>
  );
};

// E. ¿Y el lado? Estudio italiano: ante el dueño, más a la derecha; ante un perro desconocido que intimida, a la izquierda
export const Lado: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const der = t >= T.derecha - 1 && t < T.izquierda - 0.8;
  const izq = t >= T.izquierda - 0.8;
  const sesgo = der ? 1 : izq ? -1 : 0;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <g transform="translate(540 1080)">
          <ellipse cx={0} cy={0} rx={150} ry={150} fill="#C8925A" />
          <g transform={`rotate(${180 + sesgo * 25 + 25 * Math.sin(t * 9)})`}>
            <path d="M 0 0 L 0 300" stroke="#C8925A" strokeWidth={30} strokeLinecap="round" />
          </g>
          <circle cx={0} cy={0} r={150} fill="#C8925A" />
        </g>
        <Emoji x={250} y={860} s={130} op={der ? 1 : 0.2}>
          🧑
        </Emoji>
        <Emoji x={830} y={860} s={130} op={izq ? 1 : 0.2}>
          🐕
        </Emoji>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.italiano ? "¿y el lado?" : t < T.derecha - 1 ? "un estudio italiano" : t < T.izquierda - 0.8 ? "su dueño: más a la derecha" : "perro intimidante: izquierda"}
        </Texto>
        <Texto x={540} y={1450} size={34} color={C.grey} op={aparece(t, T.italiano)}>
          (vista desde atrás)
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.derecha} x={250} y={860} tam={110} color={C.yellow} />
      <Destello t={t} d={T.izquierda} x={830} y={860} tam={110} color={C.red} />
    </>
  );
};

// F. Cierre: por eso tu perro no siempre mueve la cola feliz (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
