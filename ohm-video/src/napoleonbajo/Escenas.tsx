import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/napoleonbajo/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Napoleón: «5 pieds 2 pouces» (pouce = 2,707 cm) ≈ 1,69 m; las caricaturas de James Gillray
// lo dibujaban diminuto. La mano en el chaleco era una pose convencional del retrato de los siglos XVIII-XIX.
export const T = {
  imagina: 2.58, // imagina
  final: 4.66, // final
  sesenta: 9.53, // sesenta
  normal: 11.16, // normal
  pulgadas: 13.89, // pulgadas
  francesa: 18.69, // francesa
  caricaturas: 23.56, // caricaturas
  guardia: 26.91, // guardia
  yp: 29.33, // ¿Y
  pose: 30.98, // pose
  estomago: 33.82, // estómago
  eso: 34.80, // eso
  fin: 36.58, // FIN
};

const FONDO = "#1E2238";
const AZUL = "#2A3A8A";

// Napoleón estilizado: `h` escala vertical; `mano` muestra la mano en el chaleco
const Napoleon: React.FC<{ readonly x: number; readonly y: number; readonly h?: number; readonly mano?: number }> = ({ x, y, h = 1, mano = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${h})`}>
    <rect x={-50} y={-120} width={100} height={200} rx={20} fill={AZUL} />
    <rect x={-20} y={-120} width={40} height={180} fill="#F0F0F0" />
    <rect x={-46} y={80} width={36} height={140} fill="#F0F0F0" />
    <rect x={10} y={80} width={36} height={140} fill="#F0F0F0" />
    <rect x={-50} y={210} width={44} height={20} fill="#1A1A1A" />
    <rect x={6} y={210} width={44} height={20} fill="#1A1A1A" />
    <circle cx={0} cy={-160} r={40} fill="#F0C8A0" />
    <path d="M -90 -180 Q 0 -260 90 -180 Q 0 -200 -90 -180 Z" fill="#1A1A1A" />
    <circle cx={8} cy={-60} r={14} fill="#F0C8A0" opacity={mano} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Napoleon x={540} y={1180} h={1.4 + 0.05 * Math.sin(t * 2)} mano={1} />
    <Texto x={840} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿Napoleón era bajito?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.imagina], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Todo el mundo lo imagina diminuto + bucle abierto (la mano en el chaleco)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.imagina, T.sesenta], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
      <Napoleon x={540} y={1280} h={interpolate(t, [T.imagina, T.imagina + 1], [1.4, 0.7], clamp)} mano={1} />
      <BucleAbierto t={t} d={T.final} hasta={T.sesenta} texto="la mano en el chaleco: al final" />
    </Lienzo>
  );
};

// C. Medía ~1,69 m, lo normal en un francés de su época
export const Altura: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.sesenta, T.pulgadas], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <rect x={120} y={780} width={24} height={640} fill={C.yellow} />
        {Array.from({ length: 9 }, (_, i) => (
          <line key={i} x1={120} y1={800 + i * 72} x2={170} y2={800 + i * 72} stroke={C.yellow} strokeWidth={4} />
        ))}
        <Napoleon x={420} y={1180} h={1.4} mano={1} />
        <g opacity={aparece(t, T.normal)}>
          <Persona x={700} y={1180} s={1.75} color="#6A5A4A" />
          <Persona x={920} y={1180} s={1.7} color="#4A5A6A" />
        </g>
        <Tarjeta x={290} y={640} w={500} h={110} op={aparece(t, T.sesenta)}>
          <Texto x={540} y={714} size={56} color={C.yellow}>
            ~1,69 m
          </Texto>
        </Tarjeta>
        <Texto x={540} y={1470} size={40} color={C.white} op={aparece(t, T.normal)}>
          lo normal en su época
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.sesenta} x={540} y={700} tam={110} color={C.yellow} />
    </>
  );
};

// D. El error: la pulgada francesa era más larga que la inglesa; caricaturas inglesas; su guardia era muy alta
export const Error: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pulgadas, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={t < T.caricaturas ? FONDO : t < T.guardia ? "#F0E8D0" : FONDO} />
        {t < T.caricaturas ? (
          <g>
            <rect x={200} y={960} width={271 * 2.2} height={60} fill={C.cyan} opacity={aparece(t, T.francesa - 0.4)} />
            <Texto x={200 + 271 * 1.1} y={940} size={34} color={C.cyan} op={aparece(t, T.francesa - 0.4)}>
              pulgada francesa 2,71 cm
            </Texto>
            <rect x={200} y={1120} width={254 * 2.2} height={60} fill={C.red} opacity={aparece(t, T.francesa)} />
            <Texto x={200 + 254 * 1.1} y={1100} size={34} color={C.red} op={aparece(t, T.francesa)}>
              pulgada inglesa 2,54 cm
            </Texto>
          </g>
        ) : t < T.guardia ? (
          <g>
            <Napoleon x={540} y={1260} h={0.5} />
            <Persona x={800} y={1260} s={2.2} color="#C83A2A" />
            <Texto x={540} y={1440} size={36} color="#3A2A1A">
              caricatura inglesa
            </Texto>
          </g>
        ) : (
          <g>
            {[200, 360, 720, 880].map((x) => (
              <Persona key={x} x={x} y={1200} s={2.1} color="#3A3A6A" />
            ))}
            <Napoleon x={540} y={1200} h={1.3} mano={1} />
          </g>
        )}
        <Texto x={540} y={650} size={44} color={t >= T.caricaturas && t < T.guardia ? "#3A2A1A" : C.white} op={aparece(t, T.pulgadas)}>
          {t < T.caricaturas ? "el error de las pulgadas" : t < T.guardia ? "lo dibujaban enano" : "su guardia era muy alta"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.caricaturas} x={540} y={1100} tam={110} color={C.red} />
    </>
  );
};

// E. ¿Y la mano en el chaleco? Una pose elegante de los retratos de la época, no un dolor de estómago
export const Mano: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <rect x={300} y={740} width={480} height={640} fill="#8A6A2A" />
        <rect x={330} y={770} width={420} height={580} fill="#3A2A2A" />
        <Napoleon x={540} y={1170} h={1.3} mano={1} />
        <circle cx={550} cy={1092} r={40} fill="none" stroke={C.yellow} strokeWidth={5} opacity={aparece(t, T.yp)} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          {t < T.pose ? "¿y la mano en el chaleco?" : "una pose elegante"}
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.estomago - 0.6)}>
          <Texto x={540} y={1466} size={40} color={C.yellow}>
            no un dolor de estómago
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.pose} x={550} y={1092} r={240} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso crees que Napoleón era bajito (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
