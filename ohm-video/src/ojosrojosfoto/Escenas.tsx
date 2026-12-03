import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/ojosrojosfoto/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Efecto de ojos rojos: con poca luz la pupila está dilatada; el flash, casi alineado con el
// objetivo, se refleja en el fondo de ojo (coroides vascularizada). Leucocoria (reflejo blanco): posible retinoblastoma, catarata…
export const T = {
  flash: 2.62, // flash
  final: 5.96, // final
  noche: 9.24, // noche
  abren: 10.44, // abren
  retina: 14.76, // retina
  vasos: 16.22, // vasos
  rebota: 17.75, // rebota
  camara: 20.66, // cámara
  rojo: 21.60, // rojo
  destello: 25.13, // destello
  cierran: 27.13, // cierran
  yp: 28.80, // ¿Y
  blanco: 32.73, // blanco
  medico: 36.36, // médico
  eso: 37.16, // eso
  fin: 38.62, // FIN
};

const FONDO = "#1A1A28";
const PIEL = "#F0C8A0";

// Cara con dos ojos; `pupila` radio; `izq` y `der` colores de la pupila
const Cara: React.FC<{ readonly pupila: number; readonly izq: string; readonly der: string }> = ({ pupila, izq, der }) => (
  <>
    <ellipse cx={540} cy={1080} rx={300} ry={380} fill={PIEL} />
    <path d="M 240 980 C 240 700 840 700 840 980 C 800 820 280 820 240 980 Z" fill="#4A2A1A" />
    {[[420, izq], [660, der]].map(([x, col]) => (
      <g key={x as number}>
        <ellipse cx={x as number} cy={1040} rx={80} ry={50} fill="#FFFFFF" />
        <circle cx={x as number} cy={1040} r={44} fill="#5A8A4A" />
        <circle cx={x as number} cy={1040} r={pupila} fill={col as string} />
        <circle cx={(x as number) + 14} cy={1026} r={8} fill="#FFFFFF" opacity={0.8} />
      </g>
    ))}
    <path d="M 480 1250 Q 540 1290 600 1250" stroke="#A8504A" strokeWidth={10} fill="none" strokeLinecap="round" />
  </>
);

// Cámara de fotos con flash; `luz` 0..1 enciende el flash
const Camara: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly luz?: number }> = ({ x, y, s = 1, luz = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-90} width={300} height={190} rx={24} fill="#2A2A32" stroke="#6A6A7A" strokeWidth={6} />
    <rect x={-60} y={-120} width={120} height={40} rx={8} fill="#2A2A32" />
    <circle cx={0} cy={10} r={64} fill="#4A4A5A" />
    <circle cx={0} cy={10} r={40} fill="#1A2A4A" />
    <rect x={80} y={-74} width={50} height={30} rx={6} fill={luz > 0.5 ? "#FFFFFF" : "#C8C8D0"} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Cara pupila={30 + 2 * Math.sin(t * 2)} izq={C.red} der={C.red} />
    <Texto x={540} y={680} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué salen ojos rojos?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.flash], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. En fotos con flash, la gente sale con ojos de demonio + bucle abierto (cuándo una foto puede salvar un ojo)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.flash, T.noche], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <rect x={180} y={720} width={720} height={760} rx={20} fill="#FFFFFF" />
        <g transform="translate(540 1100) scale(0.75) translate(-540 -1080)">
          <Cara pupila={30} izq={C.red} der={C.red} />
        </g>
        <Tarjeta x={190} y={600} w={700} h={90} op={aparece(t, T.flash + 1)}>
          <Texto x={540} y={660} size={40} color={C.red}>
            ojos de demonio
          </Texto>
        </Tarjeta>
        <BucleAbierto t={t} d={T.final} hasta={T.noche} texto="cuándo una foto salva un ojo: al final" />
      </Lienzo>
      <Flash t={t} d={T.flash} color={C.white} />
    </>
  );
};

// C. De noche, las pupilas se abren mucho; la luz llega a la retina, llena de vasos sanguíneos
export const Pupila: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const r = interpolate(t, [T.abren - 0.3, T.abren + 1], [40, 120], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.noche, T.rebota], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#0A0A14" />
      <g opacity={1 - aparece(t, T.retina)}>
        <circle cx={540} cy={1060} r={280} fill="#FFFFFF" />
        <circle cx={540} cy={1060} r={180} fill="#5A8A4A" />
        <circle cx={540} cy={1060} r={r} fill="#0A0A0A" />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.noche)}>
          de noche, la pupila se abre
        </Texto>
      </g>
      <g opacity={aparece(t, T.retina)}>
        <circle cx={540} cy={1060} r={340} fill="#F8F0F0" />
        <path d="M 200 1060 A 340 340 0 0 0 880 1060 A 340 340 0 0 0 200 1060 Z" fill="none" />
        <path d="M 540 720 A 340 340 0 0 1 540 1400" stroke="#C83A3A" strokeWidth={40} fill="none" opacity={0.85} />
        <g opacity={aparece(t, T.vasos)}>
          {Array.from({ length: 7 }, (_, i) => (
            <path key={i} d={`M 860 1060 Q ${760 - i * 10} ${800 + i * 70} ${700 - i * 20} ${760 + i * 90}`} stroke="#A82020" strokeWidth={6} fill="none" />
          ))}
        </g>
        <path d="M 220 1000 L 220 1120 L 300 1060 Z" fill="#1A1A1A" />
        <line x1={-40} y1={1060} x2={interpolate(t, [T.retina, T.retina + 1], [220, 860], clamp)} y2={1060} stroke={C.yellow} strokeWidth={10} />
        <Texto x={540} y={650} size={44} color={C.white}>
          la retina
        </Texto>
        <Tarjeta x={190} y={1420} w={700} h={90} op={aparece(t, T.vasos)}>
          <Texto x={540} y={1480} size={38} color={C.red}>
            llena de vasos sanguíneos
          </Texto>
        </Tarjeta>
      </g>
    </Lienzo>
  );
};

// D. Rebota y vuelve en línea recta a la cámara teñida de rojo, el color de la sangre
export const Rebote: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ida = interpolate(t, [T.rebota - 0.4, T.rebota + 0.6], [0, 1], clamp);
  const vuelta = interpolate(t, [T.rebota + 0.6, T.camara + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.rebota, T.destello], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#0A0A14" />
        <Camara x={200} y={1060} s={0.9} luz={ida > 0 && ida < 1 ? 1 : 0} />
        <circle cx={840} cy={1060} r={180} fill="#FFFFFF" />
        <circle cx={840} cy={1060} r={110} fill="#5A8A4A" />
        <circle cx={840} cy={1060} r={80} fill="#0A0A0A" />
        <line x1={320} y1={1000} x2={320 + 520 * ida} y2={1000 + 30 * ida} stroke="#FFFFFF" strokeWidth={10} />
        <line x1={840} y1={1060} x2={840 - 560 * vuelta} y2={1060 - 10 * vuelta} stroke={C.red} strokeWidth={12} opacity={vuelta > 0 ? 1 : 0} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.rebota)}>
          rebota y vuelve recta
        </Texto>
        <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.rojo)}>
          <Texto x={540} y={1446} size={40} color={C.red}>
            roja, color de la sangre
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.camara} x={200} y={1070} tam={100} color={C.red} />
    </>
  );
};

// E. Por eso las cámaras lanzan un destello previo: las pupilas se cierran antes de la foto
export const Previo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = interpolate(t, [T.cierran - 0.4, T.cierran + 0.6], [30, 12], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.destello, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Cara pupila={p} izq="#0A0A0A" der="#0A0A0A" />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.destello)}>
          destello previo
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.cierran)}>
          <Texto x={540} y={1466} size={40} color={C.yellow}>
            la pupila se cierra
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Flash t={t} d={T.destello} color={C.white} />
    </>
  );
};

// F. ¿Y salvar un ojo? Si un ojo sale rojo y el otro blanco, puede ser un problema en la retina: al médico
export const Blanco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Cara pupila={30} izq={C.red} der={t > T.blanco - 0.3 ? "#F0F0E8" : C.red} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          ¿y salvar un ojo?
        </Texto>
        <Tarjeta x={140} y={1400} w={800} h={100} op={aparece(t, T.medico - 0.8)}>
          <Texto x={540} y={1466} size={38} color={C.yellow}>
            ojo blanco: ve al médico
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.blanco - 0.3} x={660} y={1040} r={160} color={C.yellow} />
    </>
  );
};

// G. Cierre: por eso salen ojos rojos (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
