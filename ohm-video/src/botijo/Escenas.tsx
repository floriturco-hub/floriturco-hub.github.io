import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/botijo/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Enfriamiento por evaporación: botijo (España) y matka (India).
export const T = {
  botijo: 0.74, // botijo
  barro: 2.30, // barro
  electricidad: 3.04, // electricidad
  fresca: 5.06, // fresca
  final: 6.52, // final
  esmaltado: 9.46, // esmaltado
  poros: 10.52, // poros
  filtra: 12.76, // filtra
  superficie: 14.28, // superficie
  evaporarse: 15.76, // evaporarse
  calor: 17.40, // calor
  sudor: 18.52, // sudor
  adentro: 21.50, // adentro
  seco: 24.04, // seco
  grados: 26.60, // grados
  espana: 28.84, // España
  india2: 31.30, // India
  matka: 32.74, // matka
  modo: 36.04, // modo
  asi: 36.66, // Así
  fin: 37.94, // FIN
};

const BARRO = "#C8784A";

const Botijo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t?: number; readonly gotas?: number }> = ({ x, y, s = 1, t = 0, gotas = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -150 40 Q -170 -140 0 -150 Q 170 -140 150 40 Q 140 180 0 190 Q -140 180 -150 40 Z" fill={BARRO} />
    <path d="M -60 -140 Q -40 -260 0 -260 Q 40 -260 60 -140" stroke="#A85A30" strokeWidth={22} fill="none" />
    <path d="M 100 -120 L 170 -210 L 186 -196 L 130 -100 Z" fill="#A85A30" />
    <rect x={-22} y={-200} width={44} height={60} rx={10} fill="#A85A30" />
    <path d="M -110 0 Q 0 20 110 0" stroke="#E8A070" strokeWidth={6} fill="none" opacity={0.6} />
    {gotas > 0
      ? new Array(10).fill(0).map((_, i) => (
          <circle key={i} cx={-120 + random(`bg${i}`) * 240} cy={-80 + random(`bh${i}`) * 220} r={8} fill="#BFE8FF" opacity={gotas * (0.6 + 0.4 * Math.sin(t * 3 + i))} />
        ))
      : null}
  </g>
);

const Matka: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={20} rx={180} ry={160} fill="#B8603A" />
    <rect x={-70} y={-170} width={140} height={60} rx={10} fill="#A85030" />
    <ellipse cx={0} cy={-170} rx={80} ry={20} fill="#8A4020" />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M -170 ${-20 + i * 40} Q 0 ${0 + i * 40} 170 ${-20 + i * 40}`} stroke="#E8A070" strokeWidth={5} fill="none" opacity={0.5} />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Botijo x={500} y={1100} s={1.4} t={t} gotas={0.6} />
    <Texto x={860} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo enfría el botijo?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.barro], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={BARRO} />
    </>
  );
};

// B. Jarra de barro, sin electricidad: el agua sale más fresca que el aire + bucle abierto (India)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.barro, T.esmaltado], [1, 1.05])}>
        <Botijo x={420} y={1100} s={1.1} t={t} />
        <g opacity={aparece(t, T.electricidad)}>
          <rect x={720} y={700} width={110} height={70} rx={14} fill="#E9EEF5" />
          <rect x={745} y={660} width={14} height={50} fill="#C8CED8" />
          <rect x={790} y={660} width={14} height={50} fill="#C8CED8" />
          <Cruz x={775} y={735} s={60} />
        </g>
        <g opacity={aparece(t, T.fresca)}>
          <path d="M 760 1060 Q 720 1140 760 1180 Q 800 1140 760 1060 Z" fill="#6AB8FF" />
          <Texto x={760} y={1260} size={36} color={C.cyan}>
            más fresca
          </Texto>
        </g>
        <BucleAbierto t={t} d={T.final} hasta={T.esmaltado} texto="la versión de la India: al final" />
      </Lienzo>
    </>
  );
};

// C. Barro sin esmaltar, con poros: un poco de agua se filtra y humedece la superficie
export const Poros: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.esmaltado, T.evaporarse], [1, 1.05])}>
        <rect x={160} y={800} width={360} height={560} fill="#3A8FD8" opacity={0.6} />
        <rect x={520} y={800} width={160} height={560} fill={BARRO} />
        {new Array(8).fill(0).map((_, i) => {
          const y = 840 + i * 66;
          const u = (t * 0.5 + i / 8) % 1;
          return (
            <g key={i}>
              <rect x={520} y={y} width={160} height={10} fill="#8A4A2A" opacity={aparece(t, T.poros)} />
              <circle cx={520 + u * 180} cy={y + 5} r={8} fill="#6AB8FF" opacity={aparece(t, T.filtra)} />
            </g>
          );
        })}
        {new Array(6).fill(0).map((_, i) => (
          <circle key={`g${i}`} cx={700} cy={860 + i * 90} r={14} fill="#BFE8FF" opacity={aparece(t, T.superficie)} />
        ))}
        <Texto x={340} y={1420} size={32} color={C.cyan}>
          adentro
        </Texto>
        <Texto x={860} y={1420} size={32} color={C.white}>
          afuera
        </Texto>
        <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.poros)}>
          barro sin esmaltar: poros
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Al evaporarse se lleva calor, como el sudor; el agua de adentro se enfría
export const Evapora: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const frio = interpolate(t, [T.adentro, T.adentro + 1.2], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.evaporarse, T.seco], [1, 1.05])}>
        <Botijo x={420} y={1120} s={1.1} t={t} gotas={1} />
        <ellipse cx={420} cy={1180} rx={110} ry={90} fill={frio > 0.5 ? "#6AB8FF" : "#3A8FD8"} opacity={0.5 * aparece(t, T.adentro)} />
        {[0, 1, 2, 3].map((i) => {
          const u = (t * 0.6 + i / 4) % 1;
          return <path key={i} d={`M ${540 + i * 40} ${1000 - u * 260} q 20 -30 0 -60`} stroke={C.orange} strokeWidth={8} fill="none" opacity={(1 - u) * aparece(t, T.calor)} />;
        })}
        <Texto x={760} y={760} size={36} color={C.orange} op={aparece(t, T.calor)}>
          se lleva el calor
        </Texto>
        <Texto x={760} y={820} size={30} color={C.white} op={aparece(t, T.sudor)}>
          como el sudor en tu piel
        </Texto>
        <Texto x={420} y={1440} size={36} color={C.cyan} op={aparece(t, T.adentro)}>
          el agua de adentro se enfría
        </Texto>
      </Lienzo>
    </>
  );
};

// E. Mejor con aire seco y caluroso: muchos grados por debajo; en España, desde hace siglos
export const Seco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.seco, T.india2], [1, 1.05])}>
        <circle cx={850} cy={760} r={80} fill={C.yellow} filter="url(#brillo)" />
        <Botijo x={360} y={1150} s={0.9} t={t} gotas={1} />
        <Cifra x={420} y={760} texto="−muchos °C" sub="respecto al aire" op={aparece(t, T.grados - 0.3)} color={C.cyan} w={480} />
        <Flecha x1={700} y1={1060} x2={700} y2={1240} color={C.cyan} op={aparece(t, T.grados)} />
        <Texto x={760} y={1400} size={34} color={C.yellow} op={aparece(t, T.espana)}>
          España: desde hace siglos
        </Texto>
      </Lienzo>
    </>
  );
};

// F. En la India: la matka, una vasija de barro que enfría igual
export const India: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.india2, T.asi], [1, 1.06])}>
        <g opacity={aparece(t, T.matka - 0.3)}>
          <Matka x={540} y={1080} s={1.2} />
          {new Array(8).fill(0).map((_, i) => (
            <circle key={i} cx={380 + random(`mk${i}`) * 320} cy={1000 + random(`ml${i}`) * 200} r={8} fill="#BFE8FF" opacity={0.6 + 0.4 * Math.sin(t * 3 + i)} />
          ))}
        </g>
        <Texto x={540} y={680} size={44} color={C.white} op={aparece(t, T.india2)}>
          en la India...
        </Texto>
        <Texto x={540} y={1400} size={48} color={C.orange} op={aparece(t, T.matka)}>
          la matka
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.matka} x={700} y={900} tam={90} color={C.orange} />
      <Particulas t={t} d={T.modo} x={540} y={1000} n={20} semilla="mt" velocidad={220} gravedad={-100} vida={0.8} duracion={0.3} colores={["#BFE8FF", "#FFFFFF"]} />
      <Onda t={t} d={T.matka} x={540} y={1080} r={300} color={C.orange} />
    </>
  );
};

// G. Cierre: así enfría el botijo (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
