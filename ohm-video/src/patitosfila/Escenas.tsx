import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/patitosfila/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Patitos en fila: impronta + «surf» en la estela de la madre; desde el tercero, la ola los empuja
// (Yuan et al., 2021; Ig Nobel de Física 2022).
export const T = {
  siguen: 2.84, // siguen
  perfecta: 4.51, // perfecta
  final: 5.60, // final
  nacer: 9.89, // nacer
  ventaja: 11.82, // ventaja
  pata: 13.38, // pata
  ola: 14.69, // ola
  ingenieros: 15.56, // ingenieros
  surfista: 21.34, // surfista
  propia: 23.49, // propia
  entera: 26.55, // entera
  ig: 29.60, // Ig
  yp: 31.59, // ¿Y
  tercer: 33.16, // tercer
  empujarlos: 34.80, // empujarlos
  eso: 37.89, // eso
  fin: 39.49, // FIN
};

const AGUA = "#3A8AB8";

const Pato: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly madre?: boolean; readonly t?: number }> = ({ x, y, s = 1, madre = false, t = 0 }) => (
  <g transform={`translate(${x} ${y + 4 * Math.sin(t * 3 + x * 0.01)}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={70} ry={40} fill={madre ? "#A87A4A" : "#FFD84A"} />
    <path d="M 50 -10 L 90 -30 L 70 10 Z" fill={madre ? "#8A5A2A" : "#F0C030"} />
    <circle cx={-50} cy={-40} r={30} fill={madre ? "#2A7A4A" : "#FFD84A"} />
    <path d="M -78 -40 L -110 -34 L -78 -28 Z" fill="#F08A2A" />
    <circle cx={-58} cy={-46} r={5} fill="#000" />
  </g>
);

// Estela: ondas detrás de la madre en x0 (los patos nadan hacia la izquierda)
const Estela: React.FC<{ readonly x0: number; readonly y: number; readonly t: number; readonly op?: number; readonly largo?: number }> = ({ x0, y, t, op = 1, largo = 900 }) => (
  <path
    d={`M ${x0} ${y} ${Array.from({ length: 50 }, (_, i) => `L ${x0 + i * (largo / 50)} ${y - 20 * Math.sin(i * 0.55 - t * 4) * Math.exp(-i / 40)}`).join(" ")}`}
    fill="none"
    stroke="#AEE0FF"
    strokeWidth={6}
    opacity={op}
  />
);

const Fila: React.FC<{ readonly t: number; readonly n?: number }> = ({ t, n = 5 }) => (
  <g>
    <Pato x={200} y={1060} s={1.3} madre t={t} />
    {Array.from({ length: n }, (_, i) => (
      <Pato key={i} x={370 + i * 140} y={1080} s={0.6} t={t + i * 0.4} />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={AGUA} />
    <Estela x0={260} y={1110} t={t} op={0.6} />
    <Fila t={t} />
    <Texto x={540} y={820} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué los patitos van en fila?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.siguen], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#FFD84A" />
    </>
  );
};

// B. Siguen a su madre en fila perfecta + bucle abierto (por qué el último trabaja menos)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.siguen, T.nacer], [1, 1.05])}>
      <Inicio t={t} q={0} />
      <BucleAbierto t={t} d={T.final} hasta={T.nacer} texto="por qué el último trabaja menos: al final" />
    </Lienzo>
  );
};

// C. Siguen lo primero que ven moverse al nacer; pero la fila tiene otra ventaja: la pata deja una ola
export const Ola: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.nacer, T.ingenieros], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={AGUA} />
      <g opacity={1 - aparece(t, T.pata)}>
        <ellipse cx={540} cy={1080} rx={110} ry={80} fill="#F0E8D8" />
        <Pato x={540} y={1040} s={0.8} t={t} />
        <Texto x={540} y={720} size={40} color={C.white}>
          siguen lo primero que ven moverse
        </Texto>
      </g>
      <g opacity={aparece(t, T.pata)}>
        <Estela x0={340} y={1110} t={t} op={aparece(t, T.ola)} />
        <Pato x={260} y={1060} s={1.4} madre t={t} />
        <Texto x={540} y={720} size={42} color={C.white} op={aparece(t, T.ola)}>
          la madre deja una ola
        </Texto>
      </g>
      <Texto x={540} y={1400} size={38} color={C.yellow} op={aparece(t, T.ventaja) * (1 - aparece(t, T.pata))}>
        otra ventaja…
      </Texto>
    </Lienzo>
  );
};

// D. En el punto justo de la ola, el patito gasta mucha menos energía, como un surfista; cada uno crea su ola: la fila ahorra
export const Surf: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ingenieros, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={AGUA} />
        <Estela x0={260} y={1110} t={t} />
        <Pato x={200} y={1060} s={1.3} madre t={t} />
        <Pato x={420} y={1080} s={0.7} t={t} />
        <g opacity={aparece(t, T.propia)}>
          <Estela x0={470} y={1120} t={t + 0.5} op={0.8} largo={600} />
          {[0, 1, 2].map((i) => (
            <Pato key={i} x={570 + i * 140} y={1085} s={0.6} t={t + i * 0.4} />
          ))}
        </g>
        <Texto x={540} y={660} size={42} color={C.white} op={aparece(t, T.ingenieros)}>
          en el punto justo de la ola
        </Texto>
        <Tarjeta x={190} y={1300} w={700} h={100} op={aparece(t, T.surfista)}>
          <Texto x={540} y={1366} size={42} color={C.yellow}>
            como un surfista
          </Texto>
        </Tarjeta>
        <Tarjeta x={240} y={760} w={600} h={100} op={aparece(t, T.ig)}>
          <Texto x={540} y={826} size={42} color={C.white}>
            Ig Nobel 2022
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.surfista} x={420} y={1080} tam={70} color={C.yellow} />
    </>
  );
};

// E. ¿Y el último? Desde el tercer patito, la ola los empuja hacia delante: casi no nadan
export const Ultimo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={AGUA} />
        <Estela x0={260} y={1110} t={t} op={0.7} />
        <Fila t={t} />
        <Texto x={540} y={660} size={44} color={C.yellow} op={aparece(t, T.yp)}>
          ¿y el último?
        </Texto>
        <g opacity={aparece(t, T.tercer)}>
          <circle cx={650} cy={1080} r={60} fill="none" stroke={C.yellow} strokeWidth={6} />
          <Texto x={650} y={980} size={34} color={C.yellow}>
            3.º
          </Texto>
        </g>
        <g opacity={aparece(t, T.empujarlos)}>
          {[650, 790, 930].map((x) => (
            <Flecha key={x} x1={x + 50} y1={1200} x2={x - 50} y2={1200} color={C.white} grosor={6} />
          ))}
          <Texto x={540} y={1340} size={40} color={C.white}>
            ¡la ola los empuja!
          </Texto>
        </g>
      </Lienzo>
      <Onda t={t} d={T.empujarlos} x={790} y={1080} r={240} color={C.white} />
    </>
  );
};

// F. Cierre: por eso los patitos van en fila (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
