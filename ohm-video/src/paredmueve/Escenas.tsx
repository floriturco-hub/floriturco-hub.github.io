import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha, Medidor } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/paredmueve/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Efecto de movimiento posterior («ilusión de la cascada»), Robert Addams, cascada de Foyers, 1834.
export const T = {
  mira: 1.75, // Mira
  espiral: 2.76, // espiral
  final: 4.51, // final
  cerebro: 6.84, // cerebro
  neuronas: 7.49, // neuronas
  lado: 9.86, // lado
  gira: 11.71, // gira
  cae: 12.22, // cae
  cansan: 14.44, // cansan
  senal: 15.49, // señal
  quieto: 16.87, // quieto
  contrario: 18.62, // contrario
  inventa: 20.29, // inventa
  efecto: 23.05, // efecto
  posterior: 24.22, // posterior
  m1834: 25.31, // 1834
  viajero: 26.91, // viajero
  cascada: 28.47, // cascada
  foyers: 29.02, // Foyers
  rocas: 31.93, // rocas
  subir: 32.91, // subir
  ahora: 33.60, // Ahora
  treinta: 34.69, // treinta
  pared2: 36.80, // pared
  eso: 37.60, // eso
  fin: 38.98, // FIN
};

const MURO = "#8A7A6A";

// Espiral de cuatro brazos que gira `giro` grados
const Espiral: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly giro: number; readonly op?: number }> = ({ x, y, r, giro, op = 1 }) => {
  const brazos = [0, 1, 2, 3].map((k) => {
    const pts: string[] = [];
    for (let i = 0; i <= 60; i++) {
      const f = i / 60;
      const a = f * Math.PI * 3 + (k * Math.PI) / 2;
      pts.push(`${(Math.cos(a) * r * f).toFixed(1)},${(Math.sin(a) * r * f).toFixed(1)}`);
    }
    return pts.join(" ");
  });
  return (
    <g transform={`translate(${x} ${y}) rotate(${giro})`} opacity={op}>
      <circle cx={0} cy={0} r={r} fill="#F4F0E8" />
      {brazos.map((p, k) => (
        <polyline key={k} points={p} fill="none" stroke="#1A1A22" strokeWidth={r * 0.13} strokeLinecap="round" />
      ))}
      <circle cx={0} cy={0} r={r * 0.06} fill="#E8414F" />
    </g>
  );
};

// Pared de ladrillos que ondula (ilusión)
const Pared: React.FC<{ readonly t: number; readonly onda?: number; readonly op?: number }> = ({ t, onda = 0, op = 1 }) => (
  <g opacity={op}>
    {Array.from({ length: 12 }, (_, fila) =>
      Array.from({ length: 6 }, (_, col) => {
        const dx = onda * 18 * Math.sin(t * 3 + fila * 0.6);
        return <rect key={`${fila}-${col}`} x={60 + col * 170 + (fila % 2) * 85 - 85 + dx} y={620 + fila * 72} width={160} height={62} rx={6} fill={MURO} opacity={0.8} />;
      }),
    )}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Pared t={t} onda={1} />
    <Texto x={540} y={1060} size={170} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué la pared se mueve?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.mira], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.yellow} />
    </>
  );
};

// B. Mira el centro de esta espiral sin parpadear + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.mira, T.cerebro], [1, 1.04])}>
      <Espiral x={540} y={1000} r={330} giro={t * 160} op={aparece(t, T.mira)} />
      <Texto x={540} y={1420} size={36} color={C.yellow} op={aparece(t, T.espiral)}>
        mira el punto rojo sin parpadear
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.cerebro} texto="funciona contigo: al final" />
    </Lienzo>
  );
};

// Neurona simple con flecha de dirección
const Neurona: React.FC<{ readonly x: number; readonly y: number; readonly dir: number; readonly brillo: number; readonly color: string }> = ({ x, y, dir, brillo, color }) => (
  <g>
    <circle cx={x} cy={y} r={70} fill={color} opacity={0.25 + 0.75 * brillo} filter={brillo > 0.6 ? "url(#brillo)" : undefined} />
    {[0, 1, 2, 3, 4].map((i) => (
      <line key={i} x1={x} y1={y} x2={x + 110 * Math.cos(i * 1.26)} y2={y + 110 * Math.sin(i * 1.26)} stroke={color} strokeWidth={6} opacity={0.4 + 0.6 * brillo} />
    ))}
    <Flecha x1={x - 40 * dir} y1={y} x2={x + 40 * dir} y2={y} color={C.white} grosor={7} brillo={false} />
  </g>
);

// C. Neuronas que detectan movimiento hacia un lado; si miras algo que gira, se cansan; al mirar algo quieto, ganan las contrarias
export const Neuronas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cansa = interpolate(t, [T.cansan, T.senal + 0.4], [1, 0.2], clamp);
  const quieto = t > T.quieto;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cerebro, T.efecto], [1, 1.05])}>
        <Texto x={540} y={660} size={40} color={C.white} op={aparece(t, T.neuronas)}>
          neuronas del movimiento
        </Texto>
        <g opacity={aparece(t, T.neuronas)}>
          <Neurona x={300} y={880} dir={1} brillo={quieto ? 0.2 : cansa} color={C.cyan} />
          <Neurona x={780} y={880} dir={-1} brillo={quieto ? 1 : 0.5} color="#FF6A9A" />
        </g>
        <Texto x={300} y={1030} size={28} color={C.cyan} op={aparece(t, T.lado)}>
          → derecha
        </Texto>
        <Texto x={780} y={1030} size={28} color="#FF6A9A" op={aparece(t, T.lado)}>
          ← izquierda
        </Texto>
        <Medidor x={150} y={1150} w={300} valor={quieto ? 0.15 : 0.5 * cansa + 0.1} color={C.cyan} op={aparece(t, T.gira)} />
        <Medidor x={630} y={1150} w={300} valor={0.5} color="#FF6A9A" op={aparece(t, T.gira)} />
        <Texto x={300} y={1250} size={30} color={C.white} op={aparece(t, T.cansan)}>
          se cansan
        </Texto>
        <Texto x={780} y={1250} size={30} color="#FF6A9A" op={aparece(t, T.contrario)}>
          ¡ganan!
        </Texto>
        <Texto x={540} y={1400} size={36} color={C.yellow} op={aparece(t, T.inventa)}>
          tu cerebro inventa un movimiento
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.contrario} x={780} y={880} tam={80} color="#FF6A9A" />
    </>
  );
};

// D. Se llama efecto de movimiento posterior; 1834: un viajero lo describió en la cascada de Foyers, Escocia
export const Foyers: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sube = t > T.rocas ? ((t - T.rocas) * 60) % 120 : 0;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.efecto, T.ahora], [1, 1.05])}>
        <Tarjeta x={140} y={600} w={800} h={110} op={aparece(t, T.efecto) * (1 - aparece(t, T.m1834))}>
          <Texto x={540} y={672} size={40} color={C.yellow}>
            efecto de movimiento posterior
          </Texto>
        </Tarjeta>
        <Cifra x={540} y={720} texto="1834" op={aparece(t, T.m1834)} w={400} />
        <g opacity={aparece(t, T.cascada)}>
          <rect x={120} y={860} width={260} height={560} fill="#5A5048" />
          <rect x={700} y={860} width={260} height={560} fill="#5A5048" />
          <rect x={380} y={860} width={320} height={560} fill="#7AB8E8" />
          {Array.from({ length: 8 }, (_, i) => (
            <line key={i} x1={400 + i * 40} y1={860 + ((t * 300 + i * 70) % 560)} x2={400 + i * 40} y2={920 + ((t * 300 + i * 70) % 560)} stroke="#FFFFFF" strokeWidth={6} opacity={t > T.rocas ? 0.2 : 0.8} />
          ))}
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} cx={i % 2 ? 830 : 250} cy={1350 - ((i * 150 + sube) % 480)} r={34} fill="#8A7A6A" />
          ))}
        </g>
        <Texto x={540} y={830} size={34} color={C.white} op={aparece(t, T.foyers)}>
          cascada de Foyers, Escocia
        </Texto>
        <Texto x={540} y={1480} size={34} color={C.yellow} op={aparece(t, T.subir)}>
          ¡las rocas parecían subir!
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.rocas} x={540} y={1100} r={300} color={C.cyan} />
    </>
  );
};

// E. Ahora mira la espiral treinta segundos y después mira una pared
export const Prueba: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const pared = aparece(t, T.pared2);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ahora, T.eso], [1, 1.04])}>
        <Espiral x={540} y={1000} r={330} giro={t * 160} op={1 - pared} />
        <Texto x={540} y={680} size={44} color={C.yellow} op={aparece(t, T.treinta) * (1 - pared)}>
          30 segundos
        </Texto>
        <Pared t={t} onda={pared} op={pared} />
      </Lienzo>
      <Particulas t={t} d={T.pared2} x={540} y={1000} n={20} color={C.yellow} semilla="pared" />
    </>
  );
};

// F. Cierre: por eso la pared se mueve (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
