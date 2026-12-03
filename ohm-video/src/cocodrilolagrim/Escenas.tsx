import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cocodrilolagrim/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). «Lágrimas de cocodrilo»: de los viajes de Mandeville (s. XIV). Shaner y Vliet (2007,
// BioScience): 5 de 7 caimanes y cocodrilos comiendo en tierra lagrimearon; quizá por el aire que empujan al resoplar.
export const T = {
  decimos: 2.11, // Decimos
  finge: 4.51, // finge
  final: 6.04, // final
  frase: 9.24, // frase
  media: 11.35, // Media
  devoraban: 14.11, // devoraban
  glandulas: 17.20, // glándulas
  ojos: 20.58, // ojos
  duda: 22.73, // duda
  yp: 25.31, // ¿Y
  vliet: 27.64, // Vliet
  cinco: 30.84, // Cinco
  morder: 34.11, // morder
  aire: 35.34, // aire
  eso: 37.67, // eso
  fin: 39.85, // FIN
};

const VERDE = "#4A7A3A";

// Cocodrilo de perfil; `boca` 0..1 la abre; `lagrima` 0..1 hace caer una lágrima
const Cocodrilo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly boca?: number; readonly lagrima?: number; readonly t: number }> = ({
  x, y, s = 1, boca = 0, lagrima = 0, t,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -320 20 Q -200 -40 -40 -30 L -40 50 Q -200 60 -320 20 Z" fill={VERDE} />
    <ellipse cx={0} cy={0} rx={120} ry={60} fill={VERDE} />
    <g transform={`rotate(${-18 * boca} 100 -10)`}>
      <path d="M 100 -40 L 330 -20 L 330 0 L 100 0 Z" fill="#5A8A4A" />
      {[140, 180, 220, 260, 300].map((tx) => (
        <path key={tx} d={`M ${tx} 0 l 8 14 l 8 -14 Z`} fill="#FFFFFF" />
      ))}
    </g>
    <path d="M 100 0 L 330 6 L 330 26 L 100 30 Z" fill="#5A8A4A" />
    <circle cx={110} cy={-46} r={20} fill="#C8B848" />
    <ellipse cx={112} cy={-46} rx={5} ry={14} fill="#1A1A1A" />
    {[-60, 0, 60].map((dx) => (
      <rect key={dx} x={dx - 14} y={40} width={28} height={50} rx={10} fill="#3A6A2A" />
    ))}
    <ellipse cx={104} cy={-20 + ((t * 0.8) % 1) * 60 * lagrima} rx={7} ry={11} fill="#9AD8FF" opacity={lagrima} />
  </g>
);

const Rio: React.FC = () => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill="#8AB8C8" />
    <rect x={-60} y={1260} width={1200} height={260} fill="#3A6A7A" />
    <rect x={-60} y={1220} width={1200} height={50} fill="#A89868" />
  </>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Rio />
    <Cocodrilo x={500} y={1160} s={1.4} lagrima={1} t={t} />
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿los cocodrilos lloran de verdad?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.decimos], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. «Lágrimas de cocodrilo» cuando alguien finge tristeza + bucle abierto (lo que descubrió un científico de Florida)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.decimos, T.frase], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#2A2A3A" />
      <Persona x={540} y={1380} s={1.6} color="#5A4A7A" />
      <g opacity={aparece(t, T.finge)}>
        <ellipse cx={516} cy={1170 + ((t * 0.8) % 1) * 60} rx={8} ry={12} fill="#9AD8FF" />
        <path d="M 600 1150 Q 620 1130 640 1150" stroke={C.yellow} strokeWidth={6} fill="none" />
      </g>
      <Tarjeta x={140} y={760} w={800} h={100} op={aparece(t, T.decimos)}>
        <Texto x={540} y={826} size={42} color={C.yellow}>
          «lágrimas de cocodrilo»
        </Texto>
      </Tarjeta>
      <Texto x={540} y={1460} size={40} color={C.white} op={aparece(t, T.finge)}>
        tristeza fingida
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.frase} texto="qué descubrió un científico: al final" />
    </Lienzo>
  );
};

// C. La frase viene de libros medievales: cocodrilos que lloraban mientras devoraban a sus víctimas
export const Medieval: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.frase, T.glandulas], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#3A2A1A" />
      <rect x={120} y={760} width={840} height={660} rx={20} fill="#E8D8B0" stroke="#8A6A3A" strokeWidth={10} />
      <line x1={540} y1={770} x2={540} y2={1410} stroke="#B8A880" strokeWidth={6} />
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={i} x1={600} y1={840 + i * 50} x2={900} y2={840 + i * 50} stroke="#8A7A5A" strokeWidth={6} />
      ))}
      <g opacity={aparece(t, T.devoraban)} transform="translate(330 1100) scale(0.55)">
        <Cocodrilo x={0} y={0} boca={0.5 + 0.5 * Math.sin(t * 5)} lagrima={1} t={t} />
      </g>
      <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.media)}>
        libros de la Edad Media
      </Texto>
      <Texto x={750} y={1300} size={34} color="#8A2A1A" op={aparece(t, T.devoraban)}>
        lloran al devorar
      </Texto>
    </Lienzo>
  );
};

// D. Sí tienen glándulas lagrimales: limpian y protegen los ojos fuera del agua; la duda: ¿lagrimean al comer?
export const Glandulas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.glandulas, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#1E2A1A" />
        <ellipse cx={540} cy={1040} rx={320} ry={200} fill={VERDE} />
        <ellipse cx={540} cy={1040} rx={150} ry={110} fill="#C8B848" />
        <ellipse cx={540} cy={1040} rx={34} ry={100} fill="#1A1A1A" />
        <ellipse cx={720} cy={1000} rx={40} ry={26} fill="#9AD8FF" opacity={aparece(t, T.glandulas)} />
        <ellipse cx={680} cy={1060 + ((t * 0.8) % 1) * 140} rx={10} ry={15} fill="#9AD8FF" opacity={aparece(t, T.ojos)} />
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.glandulas)}>
          glándulas lagrimales
        </Texto>
        <Tarjeta x={190} y={1300} w={700} h={100} op={aparece(t, T.ojos) * (1 - aparece(t, T.duda))}>
          <Texto x={540} y={1366} size={40} color={C.cyan}>
            limpian y protegen el ojo
          </Texto>
        </Tarjeta>
        <Tarjeta x={190} y={1300} w={700} h={100} op={aparece(t, T.duda)}>
          <Texto x={540} y={1366} size={40} color={C.yellow}>
            ¿lagrimean al comer?
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.glandulas} x={720} y={1000} tam={70} color={C.cyan} />
    </>
  );
};

// E. ¿Y el científico? 2007, Kent Vliet: 5 de 7 lagrimearon comiendo en tierra; quizá el aire al morder y resoplar
export const Estudio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <Rio />
        <Cocodrilo x={480} y={1150} s={1.2} boca={0.5 + 0.5 * Math.abs(Math.sin(t * 4))} lagrima={aparece(t, T.cinco)} t={t} />
        <Texto x={540} y={650} size={44} color="#1A2A3A" op={aparece(t, T.yp)}>
          ¿y el científico?
        </Texto>
        <Cifra x={540} y={830} texto="5 de 7" sub="lagrimearon al comer (2007)" op={aparece(t, T.cinco)} w={620} />
        <g opacity={aparece(t, T.aire)}>
          {[0, 1, 2].map((i) => {
            const f = (t * 1.2 + i * 0.33) % 1;
            return <path key={i} d={`M ${820 + f * 120} ${1100 - i * 20} q 20 -10 40 0`} stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={1 - f} />;
          })}
        </g>
        <Tarjeta x={140} y={1380} w={800} h={100} op={aparece(t, T.morder)}>
          <Texto x={540} y={1446} size={38} color={C.yellow}>
            el aire empuja sus glándulas
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.cinco} x={605} y={1100} r={200} color={C.cyan} />
    </>
  );
};

// F. Cierre: por eso los cocodrilos lloran de verdad (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
