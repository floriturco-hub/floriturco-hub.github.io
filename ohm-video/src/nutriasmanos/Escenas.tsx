import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/nutriasmanos/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Nutria marina (Enhydra lutris): duerme flotando, se agarra a otras o a las algas para no
// derivar; sin capa de grasa, el pelaje más denso del reino animal (>100.000 pelos/cm²); bolsa de piel bajo la axila.
export const T = {
  marinas: 2.18, // marinas
  patas: 5.31, // patas
  final: 6.33, // final
  california: 10.04, // California
  corriente: 13.67, // corriente
  agarran: 16.58, // agarran
  algas: 18.62, // algas
  decenas: 20.87, // decenas
  grasa: 22.29, // grasa
  pelaje: 24.29, // pelaje
  cien: 27.20, // cien
  yp: 29.57, // ¿Y
  bolsa: 31.31, // bolsa
  piedra: 33.38, // piedra
  conchas: 35.27, // conchas
  eso: 36.15, // eso
  fin: 37.38, // FIN
};

const MAR = "#1A5A8A";
const PIEL = "#7A5A3A";

// Nutria flotando boca arriba; `brazo` desplaza la pata hacia un lado (para darse la mano)
const Nutria: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly brazo?: number; readonly giro?: number }> = ({ x, y, s = 1, t, brazo = 0, giro = 0 }) => (
  <g transform={`translate(${x} ${y + 6 * Math.sin(t * 2 + x)}) rotate(${giro}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={130} ry={46} fill={PIEL} />
    <ellipse cx={0} cy={-6} rx={90} ry={26} fill="#9A7A5A" />
    <circle cx={140} cy={-14} r={44} fill="#C8B8A0" />
    <circle cx={156} cy={-28} r={6} fill="#1A1A1A" />
    <circle cx={176} cy={-12} r={7} fill="#3A2A1A" />
    <path d="M -130 0 L -190 -10 L -130 20 Z" fill={PIEL} />
    <ellipse cx={60 + brazo * 0.6} cy={-40 - Math.abs(brazo) * 0.3} rx={16} ry={12} fill="#5A3A2A" />
  </g>
);

const Mar: React.FC<{ readonly t: number }> = ({ t }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={MAR} />
    {Array.from({ length: 8 }, (_, i) => (
      <path key={i} d={`M ${((t * 40 + i * 160) % 1300) - 140} ${640 + i * 110} q 30 -14 60 0 t 60 0`} stroke="#5A9ACA" strokeWidth={4} fill="none" opacity={0.6} />
    ))}
  </>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Mar t={t} />
    <Nutria x={380} y={1050} t={t} brazo={60} />
    <Nutria x={700} y={1150} t={t} giro={180} brazo={60} />
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué duermen de la mano?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.marinas], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Las nutrias marinas duermen flotando boca arriba, tomadas de las patas + bucle abierto (qué guardan bajo el brazo)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.marinas, T.california], [1, 1.05])}>
      <Mar t={t} />
      <Nutria x={380} y={1050} t={t} brazo={60 * aparece(t, T.patas)} />
      <Nutria x={700} y={1150} t={t} giro={180} brazo={60 * aparece(t, T.patas)} />
      <Texto x={540} y={650} size={46} color={C.white} op={aparece(t, T.marinas)}>
        nutrias marinas
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.california} texto="qué guardan bajo el brazo: al final" />
    </Lienzo>
  );
};

// C. California y Alaska: la corriente las separa al dormir; se agarran o se enrollan en algas, en grupos de decenas
export const Corriente: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sep = interpolate(t, [T.corriente, T.agarran], [0, 1], clamp) * (1 - aparece(t, T.agarran));
  return (
    <Lienzo zoom={interpolate(t, [T.california, T.grasa], [1, 1.05])}>
      <Mar t={t} />
      <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.california)}>
        California y Alaska
      </Texto>
      <g opacity={aparece(t, T.corriente)}>
        <Flecha x1={120} y1={800} x2={960} y2={800} color={C.white} grosor={6} op={0.7} />
      </g>
      <Nutria x={420 - 220 * sep} y={1000} t={t} s={0.8} brazo={50 * aparece(t, T.agarran)} />
      <Nutria x={660 + 220 * sep} y={1100} t={t} s={0.8} giro={180} brazo={50 * aparece(t, T.agarran)} />
      <Cruz x={540} y={1050} s={60} op={sep > 0.5 ? 1 : 0} />
      <g opacity={aparece(t, T.algas)}>
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M ${200 + i * 300} 1520 Q ${220 + i * 300 + 30 * Math.sin(t + i)} 1300 ${200 + i * 300} 1100`} stroke="#4A8A3A" strokeWidth={14} fill="none" />
        ))}
      </g>
      {Array.from({ length: 5 }, (_, i) => (
        <Nutria key={i} x={160 + i * 190} y={1340 + (i % 2) * 40} t={t + i} s={0.45} brazo={40} giro={i % 2 ? 180 : 0} />
      )).map((n, i) => (
        <g key={i} opacity={aparece(t, T.decenas + i * 0.1)}>
          {n}
        </g>
      ))}
    </Lienzo>
  );
};

// D. Sin grasa como las focas: el pelaje más denso, más de 100.000 pelos por cm²
export const Pelaje: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.grasa, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#1A1A2A" />
        <Tarjeta x={190} y={760} w={700} h={100} op={aparece(t, T.grasa)}>
          <Texto x={540} y={826} size={42} color={C.white}>
            sin grasa como las focas
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.pelaje)}>
          <circle cx={540} cy={1140} r={250} fill={PIEL} stroke={C.white} strokeWidth={6} />
          {Array.from({ length: 140 }, (_, i) => {
            const x = 330 + ((i * 37) % 420);
            const y = 940 + ((i * 53) % 400);
            const dentro = (x - 540) ** 2 + (y - 1140) ** 2 < 230 ** 2;
            return dentro ? <line key={i} x1={x} y1={y} x2={x + 6} y2={y - 22} stroke="#C8A878" strokeWidth={3} /> : null;
          })}
        </g>
        <Texto x={540} y={650} size={44} color={C.yellow} op={aparece(t, T.pelaje)}>
          el pelaje más denso
        </Texto>
        <Cifra x={540} y={1440} texto="100.000" sub="pelos por cm²" op={aparece(t, T.cien)} w={560} />
      </Lienzo>
      <Destello t={t} d={T.cien} x={540} y={1140} tam={110} color={C.white} />
    </>
  );
};

// E. ¿Y bajo el brazo? Una bolsa de piel con comida y su piedra favorita para romper conchas
export const Bolsa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const golpe = t > T.conchas ? Math.abs(Math.sin((t - T.conchas) * 6)) : 0;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <Mar t={t} />
        <Nutria x={540} y={1150} t={t} s={1.6} />
        <g opacity={aparece(t, T.bolsa)}>
          <ellipse cx={500} cy={1060} rx={70} ry={44} fill="#5A3A2A" stroke={C.yellow} strokeWidth={5} />
        </g>
        <ellipse cx={500} cy={1060 - 120 * aparece(t, T.piedra)} rx={34} ry={24} fill="#8A8A8A" opacity={aparece(t, T.piedra)} />
        <g opacity={aparece(t, T.conchas)} transform={`translate(640 ${960 - 30 * golpe})`}>
          <path d="M -40 0 Q 0 -50 40 0 Z" fill="#C8B8D8" />
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          ¿y bajo el brazo?
        </Texto>
        <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.piedra)}>
          <Texto x={540} y={1446} size={40} color={C.yellow}>
            su piedra favorita
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.conchas} x={600} y={960} r={180} color={C.white} />
    </>
  );
};

// F. Cierre: por eso duermen de la mano (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
