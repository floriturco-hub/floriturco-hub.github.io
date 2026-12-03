import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/ranacongelada/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Rana de bosque (Lithobates sylvaticus): hasta ~2/3 del agua corporal congelada, sin latido
// ni respiración durante meses; la glucosa del hígado protege el interior de las células y el hielo se forma fuera.
export const T = {
  alaska: 2.47, // Alaska
  hielo: 5.38, // hielo
  final: 6.40, // final
  bosque: 9.60, // bosque
  hojas: 12.22, // hojas
  tercios: 14.26, // tercios
  corazon: 16.87, // corazón
  meses: 20.22, // meses
  primavera: 21.16, // primavera
  latir: 23.56, // latir
  cristales: 26.55, // cristales
  agujas: 29.38, // agujas
  yp: 30.18, // ¿Y
  azucar: 33.16, // azúcar
  fuera: 36.95, // fuera
  eso: 38.29, // eso
  fin: 40.36, // FIN
};

const HOJAS = "#6A4A2A";

// Rana sentada; `hielo` 0..1 la cubre de escarcha azulada
const Rana: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly hielo?: number; readonly salto?: number }> = ({ x, y, s = 1, hielo = 0, salto = 0 }) => (
  <g transform={`translate(${x} ${y - salto}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={110} ry={70} fill="#8A6A3A" />
    <ellipse cx={-80} cy={50} rx={50} ry={22} fill="#7A5A2A" />
    <ellipse cx={80} cy={50} rx={50} ry={22} fill="#7A5A2A" />
    <circle cx={-50} cy={-60} r={28} fill="#8A6A3A" />
    <circle cx={50} cy={-60} r={28} fill="#8A6A3A" />
    <circle cx={-50} cy={-64} r={12} fill="#1A1A1A" />
    <circle cx={50} cy={-64} r={12} fill="#1A1A1A" />
    <path d="M -70 -20 L -20 -10 M 20 -10 L 70 -20" stroke="#3A2A1A" strokeWidth={10} />
    <g opacity={hielo}>
      <ellipse cx={0} cy={-10} rx={130} ry={100} fill="#CFE8FF" opacity={0.65} />
      {[-60, -10, 40, 80].map((dx, i) => (
        <path key={dx} d={`M ${dx} ${-60 + i * 10} l 14 14 m -14 0 l 14 -14`} stroke="#FFFFFF" strokeWidth={4} />
      ))}
    </g>
  </g>
);

const Nieve: React.FC<{ readonly t: number }> = ({ t }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill="#2A3A5A" />
    {Array.from({ length: 30 }, (_, i) => (
      <circle key={i} cx={(i * 113 + 20 * Math.sin(t + i)) % 1140} cy={580 + ((t * 60 + i * 71) % 900)} r={5} fill="#FFFFFF" opacity={0.8} />
    ))}
    <rect x={-60} y={1300} width={1200} height={220} fill="#E8F0F8" />
  </>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Nieve t={t} />
    <Rana x={540} y={1240} s={1.4} hielo={1} />
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿una rana que revive congelada?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.alaska], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. En Alaska, una rana que pasa el invierno convertida en hielo + bucle abierto (su anticongelante)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.alaska, T.bosque], [1, 1.05])}>
      <Nieve t={t} />
      <Rana x={540} y={1240} s={1.3} hielo={aparece(t, T.hielo)} />
      <Texto x={540} y={650} size={46} color={C.white} op={aparece(t, T.alaska)}>
        Alaska
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.bosque} texto="el anticongelante que fabrica: al final" />
    </Lienzo>
  );
};

// C. Rana de bosque: se esconde entre hojas y se congela; 2/3 del agua en hielo; el corazón se detiene, meses así
export const Congela: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const late = aparece(t, T.corazon);
  return (
    <Lienzo zoom={interpolate(t, [T.bosque, T.primavera], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#1E2A3A" />
      {Array.from({ length: 22 }, (_, i) => (
        <ellipse key={i} cx={60 + ((i * 97) % 960)} cy={1300 + ((i * 37) % 160)} rx={60} ry={20} fill={i % 2 ? HOJAS : "#8A5A2A"} transform={`rotate(${i * 23} ${60 + ((i * 97) % 960)} ${1300 + ((i * 37) % 160)})`} opacity={aparece(t, T.hojas)} />
      ))}
      <Rana x={540} y={1260} s={1.1} hielo={interpolate(t, [T.hojas, T.tercios + 0.5], [0, 1], clamp)} />
      <Texto x={540} y={650} size={46} color={C.white} op={aparece(t, T.bosque)}>
        rana de bosque
      </Texto>
      <Cifra x={300} y={880} texto="2/3" sub="del agua, hielo" op={aparece(t, T.tercios)} w={420} />
      <g opacity={late} transform="translate(780 860)">
        <rect x={-170} y={-90} width={340} height={170} rx={20} fill={C.card} />
        <path d={`M -150 0 L -60 0 L -40 ${-50 * (1 - late)} L -20 ${40 * (1 - late)} L 0 0 L 150 0`} stroke={C.red} strokeWidth={6} fill="none" />
      </g>
      <Tarjeta x={190} y={1040} w={700} h={100} op={aparece(t, T.meses)}>
        <Texto x={540} y={1106} size={40} color={C.cyan}>
          así pasa meses
        </Texto>
      </Tarjeta>
    </Lienzo>
  );
};

// D. En primavera se descongela, el corazón vuelve a latir y sale saltando
export const Revive: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const desh = interpolate(t, [T.primavera, T.latir], [1, 0], clamp);
  const salta = t > T.latir + 0.6 ? 120 * Math.abs(Math.sin((t - T.latir - 0.6) * 4)) : 0;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.primavera, T.cristales], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#8AC8E8" />
        <circle cx={880} cy={700} r={70} fill={C.yellow} />
        <rect x={-60} y={1320} width={1200} height={200} fill="#5A9A3A" />
        <Rana x={540} y={1260} s={1.1} hielo={desh} salto={salta} />
        <Texto x={540} y={650} size={46} color="#1A2A3A" op={aparece(t, T.primavera)}>
          primavera
        </Texto>
        <g opacity={aparece(t, T.latir)} transform={`translate(260 880) scale(${1 + 0.12 * Math.abs(Math.sin(t * 6))})`}>
          <path d="M 0 30 C -60 -20 -40 -70 0 -40 C 40 -70 60 -20 0 30 Z" fill={C.red} />
        </g>
      </Lienzo>
      <Destello t={t} d={T.latir} x={260} y={880} tam={80} color={C.red} />
    </>
  );
};

// E. El peligro del hielo: los cristales dentro de las células las rompen como agujas
export const Cristales: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const crece = interpolate(t, [T.cristales, T.agujas + 0.5], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.cristales, T.yp], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#10182A" />
      <circle cx={540} cy={1060} r={280} fill="#E8A8A8" fillOpacity={0.3} stroke="#E8A8A8" strokeWidth={8} strokeDasharray={crece > 0.8 ? "40 30" : "none"} />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return <line key={i} x1={540} y1={1060} x2={540 + Math.cos(a) * 320 * crece} y2={1060 + Math.sin(a) * 320 * crece} stroke="#CFE8FF" strokeWidth={10} />;
      })}
      <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.cristales)}>
        cristales dentro de la célula
      </Texto>
      <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.agujas)}>
        <Texto x={540} y={1446} size={40} color={C.red}>
          la rompen como agujas
        </Texto>
      </Tarjeta>
    </Lienzo>
  );
};

// F. ¿Y el anticongelante? El hígado llena las células de azúcar; el hielo solo se forma fuera de ellas
export const Azucar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#CFE8FF" opacity={0.15 + 0.6 * aparece(t, T.fuera)} />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <circle cx={260 + i * 280} cy={1060} r={120} fill="#E8A8A8" fillOpacity={0.35} stroke="#E8A8A8" strokeWidth={6} />
            {Array.from({ length: 7 }, (_, j) => (
              <rect key={j} x={220 + i * 280 + ((j * 37) % 80)} y={1010 + ((j * 29) % 90)} width={16} height={16} fill="#FFFFFF" transform={`rotate(45 ${228 + i * 280 + ((j * 37) % 80)} ${1018 + ((j * 29) % 90)})`} opacity={aparece(t, T.azucar)} />
            ))}
          </g>
        ))}
        <g opacity={aparece(t, T.fuera)}>
          {Array.from({ length: 10 }, (_, i) => (
            <path key={i} d={`M ${120 + i * 90} ${880 + (i % 2) * 360} l 20 20 m -20 0 l 20 -20`} stroke="#5A8AC8" strokeWidth={5} />
          ))}
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
          ¿y el anticongelante?
        </Texto>
        <Tarjeta x={190} y={760} w={700} h={100} op={aparece(t, T.azucar)}>
          <Texto x={540} y={826} size={42} color={C.yellow}>
            células llenas de azúcar
          </Texto>
        </Tarjeta>
        <Tarjeta x={190} y={1300} w={700} h={100} op={aparece(t, T.fuera)}>
          <Texto x={540} y={1366} size={40} color={C.cyan}>
            el hielo, solo fuera
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.azucar} x={540} y={1060} r={340} color={C.yellow} />
    </>
  );
};

// G. Cierre: por eso esta rana revive congelada (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
