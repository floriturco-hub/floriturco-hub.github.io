import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pinagelatina/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11).
export const T = {
  pina: 0.98, // piña
  fresca: 2.48, // fresca
  liquida: 4.00, // líquida
  final: 4.88, // final
  red: 8.58, // red
  colageno: 9.88, // colágeno
  atrapa: 10.72, // atrapa
  solida: 12.00, // sólida
  bromelina: 13.80, // bromelina
  enzima: 14.78, // enzima
  trocitos: 16.54, // trocitos
  formar: 18.68, // formar
  cuaja2: 20.18, // cuaja
  kiwi: 21.88, // kiwi
  papaya: 22.52, // papaya
  carne: 24.96, // carne
  lengua: 26.08, // lengua
  ataca: 27.28, // ataca
  lata2: 30.06, // lata
  cocida: 30.86, // cocida
  destruye: 32.00, // destruye
  con2: 33.38, // Con
  fin: 35.82, // FIN
};

const GEL = "#E8415A";
const PINA = "#F6D24A";

// Molde de gelatina: cuaja = 0 líquida .. 1 firme
const Gelatina: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly cuaja: number; readonly t: number; readonly pina?: boolean }> = ({ x, y, s = 1, cuaja, t, pina = true }) => {
  const ola = (1 - cuaja) * 10 * Math.sin(t * 4);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -220 -60 L 220 -60 L 180 160 L -180 160 Z" fill="#E9F2FF" opacity={0.25} stroke="#FFFFFF" strokeWidth={4} />
      {cuaja > 0.5 ? (
        <path d="M -200 -20 Q 0 -60 200 -20 L 170 150 L -170 150 Z" fill={GEL} opacity={0.9} />
      ) : (
        <path d={`M -206 ${40 + ola} Q 0 ${30 - ola} 206 ${40 + ola} L 176 156 L -176 156 Z`} fill={GEL} opacity={0.7} />
      )}
      {pina
        ? [[-100, 70], [20, 90], [120, 60]].map(([px, py], i) => (
            <polygon key={i} points={`${px},${py - 26} ${px + 26},${py} ${px},${py + 26} ${px - 26},${py}`} fill={PINA} />
          ))
        : null}
    </g>
  );
};

// Red de proteínas: rota = 0 entera .. 1 cortada; agua atrapada
const Red: React.FC<{ readonly rota: number; readonly t: number; readonly agua?: number }> = ({ rota, t, agua = 1 }) => {
  const nodos = new Array(20).fill(0).map((_, i) => ({ x: 220 + (i % 5) * 160, y: 780 + Math.floor(i / 5) * 160 }));
  return (
    <g>
      {nodos.map((n, i) => (
        <g key={i}>
          {i % 5 < 4 ? <line x1={n.x} y1={n.y} x2={n.x + 160 - (random(`r${i}`) < rota ? 90 : 0)} y2={n.y} stroke="#F2E8D0" strokeWidth={8} /> : null}
          {i < 15 ? <line x1={n.x} y1={n.y} x2={n.x} y2={n.y + 160 - (random(`s${i}`) < rota ? 90 : 0)} stroke="#F2E8D0" strokeWidth={8} /> : null}
          <circle cx={n.x} cy={n.y} r={10} fill="#F2E8D0" />
        </g>
      ))}
      {new Array(12).fill(0).map((_, i) => {
        const cx = 300 + (i % 4) * 160;
        const cy = 860 + Math.floor(i / 4) * 160;
        const huye = rota * 200 * (random(`h${i}`) - 0.5);
        return <circle key={i} cx={cx + huye + 6 * Math.sin(t * 3 + i)} cy={cy + rota * 60 * Math.sin(t + i)} r={16} fill="#5FC8FF" opacity={0.8 * agua} />;
      })}
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Gelatina x={540} y={1080} s={1.4} cuaja={0} t={t} />
    <Texto x={540} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué no cuaja con piña?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.fresca], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={GEL} />
    </>
  );
};

// B. Con piña fresca se queda líquida + bucle abierto (por qué la de lata sí funciona)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.fresca, T.red], [1, 1.05])}>
        <Gelatina x={540} y={1080} s={1.4} cuaja={0} t={t} />
        <Texto x={540} y={1400} size={44} color={GEL} op={aparece(t, T.liquida)}>
          se queda líquida
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.red} texto="por qué la de lata sí funciona: al final" />
      </Lienzo>
    </>
  );
};

// C. La gelatina es una red de proteínas (colágeno) que atrapa el agua y la vuelve sólida
export const RedEscena: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.red, T.bromelina], [1, 1.05])}>
        <Red rota={0} t={t} agua={aparece(t, T.atrapa)} />
        <Tarjeta x={190} y={580} w={700} h={110} op={aparece(t, T.colageno - 0.2)}>
          <Texto x={540} y={650} size={46} color="#F2E8D0">
            red de proteínas: colágeno
          </Texto>
        </Tarjeta>
        <Texto x={540} y={1400} size={40} color={C.cyan} op={aparece(t, T.solida)}>
          atrapa el agua: sólida
        </Texto>
      </Lienzo>
    </>
  );
};

// D. La piña fresca tiene bromelina, una enzima que corta las proteínas: la red no se forma
export const Bromelina: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const rota = interpolate(t, [T.trocitos - 0.3, T.formar + 0.6], [0, 0.7], clamp);
  const px = 220 + ((t - T.enzima) * 220) % 700;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.bromelina, T.kiwi], [1, 1.05])}>
        <Red rota={rota} t={t} />
        <g opacity={aparece(t, T.enzima)} transform={`translate(${px} ${940 + 60 * Math.sin(t * 2)})`}>
          <path d={`M 0 0 L 50 ${-30 + 20 * Math.abs(Math.sin(t * 10))} A 58 58 0 1 0 50 ${30 - 20 * Math.abs(Math.sin(t * 10))} Z`} fill={PINA} />
          <circle cx={-10} cy={-28} r={7} fill="#2A2020" />
        </g>
        <Tarjeta x={290} y={580} w={500} h={110} op={aparece(t, T.bromelina - 0.2)}>
          <Texto x={540} y={650} size={50} color={PINA}>
            bromelina
          </Texto>
        </Tarjeta>
        <Texto x={540} y={1400} size={40} color={C.red} op={aparece(t, T.cuaja2)}>
          la red no se forma: no cuaja
        </Texto>
      </Lienzo>
    </>
  );
};

// E. Lo mismo con kiwi y papaya; por eso ablanda la carne y pica en la lengua
export const Otras: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.kiwi, T.lata2], [1, 1.05])}>
        <g opacity={aparece(t, T.kiwi)}>
          <circle cx={300} cy={820} r={110} fill="#8A6A3A" />
          <circle cx={300} cy={820} r={96} fill="#7ACC3A" />
          <circle cx={300} cy={820} r={30} fill="#F2F2C8" />
          <Texto x={300} y={980} size={34} color={C.white}>
            kiwi
          </Texto>
        </g>
        <g opacity={aparece(t, T.papaya)}>
          <ellipse cx={780} cy={820} rx={140} ry={100} fill="#F28A3A" />
          <ellipse cx={780} cy={820} rx={60} ry={36} fill="#3A2A1A" />
          <Texto x={780} y={980} size={34} color={C.white}>
            papaya
          </Texto>
        </g>
        <g opacity={aparece(t, T.carne)}>
          <path d="M 200 1240 Q 220 1120 340 1120 Q 460 1130 440 1240 Q 420 1320 310 1320 Q 210 1320 200 1240 Z" fill="#C83A3A" />
          <Texto x={320} y={1390} size={32} color={C.white}>
            ablanda la carne
          </Texto>
        </g>
        <g opacity={aparece(t, T.lengua)}>
          <path d="M 700 1150 Q 780 1110 860 1150 Q 880 1260 780 1320 Q 680 1260 700 1150 Z" fill="#E87A8A" />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${740 + i * 40} 1200 l 8 -16 l 8 16`} stroke={PINA} strokeWidth={5} fill="none" opacity={0.5 + 0.5 * Math.sin(t * 8 + i)} />
          ))}
          <Texto x={780} y={1390} size={32} color={C.white}>
            pica en la lengua
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// F. La de lata viene cocida: el calor destruye la enzima, y la gelatina sí cuaja
export const Lata: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.lata2, T.con2], [1, 1.05])}>
        <g transform="translate(300 940)">
          <rect x={-110} y={-150} width={220} height={300} rx={14} fill="#C8CED8" />
          <rect x={-110} y={-60} width={220} height={120} fill={PINA} />
          <ellipse cx={0} cy={-150} rx={110} ry={20} fill="#E9EEF5" />
        </g>
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M ${240 + i * 60} 1170 q -20 -40 0 ${-70 - 10 * Math.sin(t * 9 + i)} q 20 30 0 ${70 + 10 * Math.sin(t * 9 + i)} Z`} fill="#FF7A3A" opacity={aparece(t, T.cocida)} filter="url(#brillo)" />
        ))}
        <Texto x={300} y={1260} size={34} color="#FF9A4A" op={aparece(t, T.cocida)}>
          viene cocida
        </Texto>
        <Gelatina x={780} y={980} s={0.9} cuaja={aparece(t, T.destruye + 0.4)} t={t} />
        <Visto x={780} y={1220} s={46} op={aparece(t, T.destruye + 0.6)} />
        <Texto x={540} y={640} size={40} color={C.white} op={aparece(t, T.destruye)}>
          el calor destruye la enzima
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.destruye + 0.6} x={880} y={900} tam={90} color="#3DDC84" />
      <Particulas t={t} d={T.destruye + 0.6} x={780} y={980} n={24} semilla="cua" velocidad={260} gravedad={300} vida={0.8} duracion={0.2} colores={[GEL, "#FFFFFF"]} />
    </>
  );
};

// G. Cierre: con piña fresca, la gelatina no cuaja (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.con2, T.fin + 0.5], [1, 1.12])}>
        <Inicio t={t} q={0} />
      </Lienzo>
      <Onda t={t} d={T.con2} x={540} y={1080} r={300} color={GEL} />
    </>
  );
};
