import { interpolate } from "remotion";
import { Destello, Onda, Particulas, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/lenguarana/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Lengua de rana (Noel et al., Georgia Tech, 2017): lengua blandísima + saliva no newtoniana.
export const T = {
  lengua: 2.15, // lengua
  disparada: 2.84, // disparada
  vuelve: 4.80, // vuelve
  decima: 6.33, // décima
  final: 7.86, // final
  saliva: 8.58, // saliva
  estados: 11.42, // Estados
  camara: 14.18, // cámara
  diez: 17.02, // diez
  cerebro: 19.71, // cerebro
  chocar: 20.69, // chocar
  aplasta: 22.40, // aplasta
  amortiguador: 24.22, // amortiguador
  rebotar: 25.45, // rebotar
  volver: 26.40, // volver
  resorte: 27.89, // resorte
  brutal: 30.98, // brutal
  ys: 31.86, // ¿Y
  golpea: 33.49, // golpea
  aguada: 34.58, // aguada
  rincon: 35.93, // rincón
  espesa: 37.74, // espesa
  pegamento: 38.91, // pegamento
  asi: 39.89, // Así
  fin: 41.89, // FIN
};

const FONDO = "#1E4A2A";
const RANA = "#5ABA4A";
const LENGUA = "#F08AA0";

// Rana de perfil mirando a la derecha con lengua de largo `l` (0-1)
const Rana: React.FC<{ readonly t: number; readonly l: number; readonly x?: number; readonly y?: number; readonly mosca?: boolean }> = ({ t, l, x = 260, y = 1150, mosca = true }) => {
  const largo = l * 520;
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={0} cy={60} rx={170} ry={110} fill={RANA} />
      <ellipse cx={60} cy={-20} rx={120} ry={80} fill={RANA} />
      <circle cx={70} cy={-90} r={40} fill={RANA} />
      <circle cx={80} cy={-95} r={22} fill="#F4E04A" />
      <circle cx={84} cy={-95} r={10} fill="#1A1A1A" />
      <path d="M 120 10 L 180 0" stroke="#2A6A2A" strokeWidth={6} />
      <path d={`M 170 0 Q ${170 + largo / 2} ${-40 * l} ${170 + largo} ${-60 * l}`} stroke={LENGUA} strokeWidth={26} fill="none" strokeLinecap="round" opacity={l > 0.02 ? 1 : 0} />
      {mosca && (
        <g transform={`translate(${170 + largo * (l > 0.95 ? 1 : 0) + (l > 0.95 ? 0 : 520)} ${l > 0.95 ? -60 : -60 + 10 * Math.sin(t * 9)})`}>
          <ellipse cx={0} cy={0} rx={22} ry={15} fill="#2A2A2A" />
          <ellipse cx={-6} cy={-14} rx={14} ry={8} fill="#B0D0F0" opacity={0.7} />
        </g>
      )}
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
    <Rana t={t} l={0} />
    <Texto x={760} y={900} size={140} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo atrapa la rana insectos?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.lengua], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.5, 0.8], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.5} color={LENGUA} />
    </>
  );
};

// B. La lengua sale, atrapa el insecto y vuelve en menos de una décima de segundo + bucle abierto (saliva)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const l = interpolate(t, [T.disparada, T.disparada + 0.25, T.vuelve, T.vuelve + 0.3], [0, 1, 1, 0], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.lengua, T.estados], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Rana t={t} l={l} mosca={t < T.vuelve + 0.3} />
        <g opacity={aparece(t, T.decima)}>
          <Cifra x={540} y={1430} texto="< 0,1 s" sub="ida y vuelta" color={C.yellow} />
        </g>
        <BucleAbierto t={t} d={T.final} hasta={T.estados} texto="la saliva que pasa de líquido a pegamento: al final" />
      </Lienzo>
      <Destello t={t} d={T.disparada + 0.25} x={950} y={1090} tam={70} color={LENGUA} />
    </>
  );
};

// C. EE. UU.: cámara lenta; lenguas ~10 veces más blandas que la tuya, casi como un cerebro
export const Blanda: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.estados, T.chocar], [1, 1.05])}>
      <Tarjeta x={190} y={600} w={700} h={100} op={aparece(t, T.estados)}>
        <Texto x={540} y={666} size={42} color={C.yellow}>
          EE. UU.: en cámara lenta
        </Texto>
      </Tarjeta>
      <g opacity={aparece(t, T.diez)}>
        <rect x={160} y={860} width={300} height={140} rx={60} fill="#E0909A" />
        <Texto x={310} y={1060} size={34} color={C.white}>
          tu lengua
        </Texto>
        <rect x={620} y={880 + 20 * Math.sin(t * 4)} width={300} height={120 - 20 * Math.sin(t * 4)} rx={60} fill={LENGUA} />
        <Texto x={770} y={1060} size={34} color={C.white}>
          rana
        </Texto>
        <Cifra x={540} y={1240} texto="×10" sub="más blanda" color={C.cyan} />
      </g>
      <Texto x={540} y={1440} size={38} color={C.white} op={aparece(t, T.cerebro)}>
        casi como un cerebro
      </Texto>
    </Lienzo>
  );
};

// D. Al chocar, se aplasta y envuelve al insecto como un amortiguador, en vez de rebotar
export const Choque: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ap = aparece(t, T.aplasta);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.chocar, T.volver], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <g transform="translate(540 1050)">
          <ellipse cx={120} cy={0} rx={60} ry={40} fill="#2A2A2A" />
          <ellipse cx={100} cy={-36} rx={36} ry={18} fill="#B0D0F0" opacity={0.6} />
          <path d={`M -500 0 L ${60 - ap * 20} 0`} stroke={LENGUA} strokeWidth={70} strokeLinecap="round" />
          <ellipse cx={90 - ap * 10} cy={0} rx={50 + ap * 60} ry={40 + ap * 50} fill={LENGUA} opacity={0.6 + ap * 0.3} />
        </g>
        <Texto x={540} y={760} size={42} color={C.yellow} op={aparece(t, T.amortiguador)}>
          como un amortiguador
        </Texto>
        <Texto x={540} y={1330} size={38} color={C.white} op={aparece(t, T.rebotar)}>
          en vez de rebotar
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.aplasta} x={620} y={1050} r={200} color={LENGUA} />
    </>
  );
};

// E. Al volver se estira como un resorte y el insecto no se suelta aunque el tirón es brutal
export const Resorte: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.volver, T.ys], [1, 0.2], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.volver, T.ys], [1, 1.05])}>
      <g transform={`translate(${sacudida(t, T.brutal).dx} 0)`}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Rana t={t} l={k} mosca={false} />
        <g transform={`translate(${430 + k * 520} ${1090 - 60 * k})`}>
          <ellipse cx={0} cy={0} rx={22} ry={15} fill="#2A2A2A" />
        </g>
      </g>
      <Texto x={540} y={720} size={42} color={C.yellow} op={aparece(t, T.resorte)}>
        se estira como un resorte
      </Texto>
      <Texto x={540} y={1430} size={38} color={C.white} op={aparece(t, T.brutal)}>
        el insecto no se suelta
      </Texto>
    </Lienzo>
  );
};

// F. ¿Y la saliva? Al golpear se vuelve aguada y entra en cada rincón; luego se espesa de golpe, como pegamento
export const Saliva: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const espesa = aparece(t, T.espesa);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ys, T.asi], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <Texto x={540} y={650} size={46} color={C.yellow} op={aparece(t, T.ys)}>
          ¿y la saliva?
        </Texto>
        <g transform="translate(540 1050)">
          <path d="M -260 -60 L -180 -100 L -100 -50 L -20 -110 L 60 -40 L 140 -100 L 220 -50 L 260 -80 L 260 60 L -260 60 Z" fill="#3A3A3A" />
          <path d={`M -260 ${-140 + aparece(t, T.aguada) * 60} ${aparece(t, T.rincon) ? "L -180 -100 L -100 -50 L -20 -110 L 60 -40 L 140 -100 L 220 -50 L 260 -80" : "L 260 -140"} L 260 -160 L -260 -160 Z`} fill={espesa ? "#E8C860" : "#A8D8F0"} opacity={aparece(t, T.golpea) * 0.85} />
        </g>
        <Texto x={540} y={1260} size={40} color="#A8D8F0" op={aparece(t, T.aguada) * (1 - espesa)}>
          aguada: entra en cada rincón
        </Texto>
        <Tarjeta x={240} y={1300} w={600} h={110} op={espesa}>
          <Texto x={540} y={1372} size={44} color="#E8C860">
            ¡se espesa como pegamento!
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.espesa} x={540} y={960} tam={100} color="#E8C860" />
      <Particulas t={t} d={T.pegamento} x={540} y={1000} n={18} color="#E8C860" semilla="saliva" />
    </>
  );
};

// G. Cierre: así atrapa la rana insectos (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
