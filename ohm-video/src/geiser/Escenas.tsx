import { interpolate, random } from "remotion";
import { Destello, Particulas, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha, Medidor, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/geiser/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Strokkur (Islandia): erupciones cada 5-10 min de 15-20 m; agua sobrecalentada y vaporización súbita.
export const T = {
  geiser: 0.58, // géiser
  islandia: 2.11, // Islandia
  chorro: 3.75, // chorro
  veinte: 4.95, // veinte
  minutos: 6.76, // minutos
  final: 7.93, // final
  lluvia: 11.20, // lluvia
  magma: 14.11, // magma
  conducto: 15.78, // conducto
  peso: 17.89, // peso
  presion: 20.87, // presión
  cien: 22.76, // cien
  hervir: 23.60, // hervir
  burbuja: 24.73, // burbuja
  golpe: 28.58, // golpe
  sobrecalentada: 30.58, // sobrecalentada
  disparada: 33.60, // disparada
  palabra2: 34.69, // palabra
  geysir: 35.93, // Geysir
  brotar: 39.20, // brotar
  eso: 40.15, // eso
  fin: 41.89, // FIN
};

const SUELO = "#5A4A3A";

const Chorro: React.FC<{ readonly x: number; readonly base: number; readonly h: number; readonly t: number; readonly op?: number }> = ({ x, base, h, t, op = 1 }) => (
  <g opacity={op}>
    <path d={`M ${x - 30} ${base} Q ${x - 50} ${base - h * 0.6} ${x - 20 + 10 * Math.sin(t * 8)} ${base - h} L ${x + 20 + 10 * Math.sin(t * 8)} ${base - h} Q ${x + 50} ${base - h * 0.6} ${x + 30} ${base} Z`} fill="#E8F4FF" opacity={0.9} />
    {new Array(10).fill(0).map((_, i) => {
      const u = (t * 0.8 + random(`v${i}`)) % 1;
      return <circle key={i} cx={x + (random(`vx${i}`) - 0.5) * 200 * u} cy={base - h - 40 + u * 60} r={40 + 50 * u} fill="#FFFFFF" opacity={0.4 * (1 - u)} />;
    })}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={1280} width={1200} height={240} fill={SUELO} />
    <Chorro x={540} base={1280} h={600 + 40 * Math.sin(t * 3)} t={t} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué el géiser explota?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.islandia], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#E8F4FF" />
    </>
  );
};

// B. En Islandia, uno lanza agua hirviendo a 20 m cada pocos minutos + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const h = interpolate(t, [T.chorro - 0.2, T.veinte + 0.3], [0, 600], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.islandia, T.lluvia], [1, 1.05])}>
      <rect x={-60} y={1280} width={1200} height={240} fill={SUELO} />
      <Chorro x={420} base={1280} h={h} t={t} />
      <Tarjeta x={600} y={640} w={380} h={100} op={aparece(t, T.islandia - 0.1)}>
        <Texto x={790} y={705} size={40} color={C.white}>
          Islandia
        </Texto>
      </Tarjeta>
      <Cifra x={790} y={900} texto="20 m" op={aparece(t, T.veinte - 0.2)} w={300} />
      <Reloj x={790} y={1140} r={80} frac={(t * 0.4) % 1} op={aparece(t, T.minutos)} />
      <BucleAbierto t={t} d={T.final} hasta={T.lluvia} texto="de dónde viene la palabra géiser: al final" />
    </Lienzo>
  );
};

// Corte del subsuelo: conducto; nivel = 0..1 de agua; calor del fondo
const Corte: React.FC<{ readonly t: number; readonly nivel?: number; readonly burbuja?: number; readonly op?: number }> = ({ t, nivel = 1, burbuja = -1, op = 1 }) => (
  <g opacity={op}>
    <rect x={-60} y={680} width={1200} height={840} fill={SUELO} />
    <rect x={-60} y={1380} width={1200} height={140} fill={C.red} opacity={0.5 + 0.2 * Math.sin(t * 3)} filter="url(#brillo)" />
    <path d="M 500 680 L 580 680 L 600 1000 L 640 1100 L 600 1340 L 480 1340 L 440 1100 L 480 1000 Z" fill="#2A2018" />
    <path d={`M 480 ${1340 - 660 * nivel} L 600 ${1340 - 660 * nivel} L 600 1340 L 480 1340 Z`} fill="#3A8AE8" opacity={0.8} />
    {burbuja >= 0 ? <circle cx={540} cy={1300 - 560 * burbuja} r={30 + 20 * burbuja} fill="#FFFFFF" opacity={0.8} /> : null}
  </g>
);

// C. La lluvia se filtra hasta rocas muy calientes cerca del magma; abajo, un conducto estrecho lleno de agua
export const Subsuelo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.lluvia, T.peso], [1, 1.05])}>
      <Corte t={t} nivel={aparece(t, T.conducto)} />
      {new Array(12).fill(0).map((_, i) => {
        const u = (t * 0.6 + random(`l${i}`)) % 1;
        return <circle key={i} cx={160 + random(`lx${i}`) * 760} cy={700 + u * 600} r={8} fill="#6AC8FF" opacity={aparece(t, T.lluvia) * (1 - aparece(t, T.conducto))} />;
      })}
      <Texto x={540} y={640} size={34} color="#6AC8FF" op={aparece(t, T.lluvia)}>
        la lluvia se filtra
      </Texto>
      <Texto x={540} y={1460} size={34} color={C.yellow} op={aparece(t, T.magma)}>
        rocas calientes, cerca del magma
      </Texto>
      <Texto x={820} y={1060} size={30} color={C.white} op={aparece(t, T.conducto)}>
        conducto estrecho
      </Texto>
    </Lienzo>
  );
};

// D. El peso del agua de arriba aplasta la de abajo: pasa de 100 °C sin hervir
export const Presion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.peso, T.burbuja], [1, 1.05])}>
        <Corte t={t} />
        {[0, 1, 2].map((i) => (
          <Flecha key={i} x1={540} y1={720 + i * 180} x2={540} y2={820 + i * 180} color={C.white} grosor={6 + i * 3} op={aparece(t, T.peso + i * 0.2)} />
        ))}
        <Texto x={820} y={800} size={32} color={C.white} op={aparece(t, T.presion)}>
          mucha presión
        </Texto>
        <Cifra x={820} y={1180} texto="+100 °C" op={aparece(t, T.cien - 0.2)} color={C.orange} w={320} />
        <Texto x={540} y={1460} size={34} color={C.orange} op={aparece(t, T.hervir)}>
          ¡y sin hervir!
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.hervir} x={540} y={1300} tam={60} color={C.orange} />
    </>
  );
};

// E. Una burbuja empuja agua afuera, la presión baja de golpe y todo se vuelve vapor: sale disparada
export const Erupcion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const b = interpolate(t, [T.burbuja, T.golpe], [0, 1], clamp);
  const s = sacudida(t, T.sobrecalentada, 22);
  const h = interpolate(t, [T.disparada - 0.3, T.disparada + 0.5], [0, 560], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.burbuja, T.palabra2], [1, 1.05])} dx={s.dx} dy={s.dy}>
        <Corte t={t} burbuja={b < 1 ? b : -1} nivel={t > T.sobrecalentada ? 0.2 : 1} />
        <Chorro x={540} base={680} h={h} t={t} op={aparece(t, T.disparada - 0.3)} />
        <Medidor x={760} y={1000} w={260} valor={t > T.golpe ? 0.2 : 0.9} color={C.cyan} etiqueta="presión" op={aparece(t, T.golpe - 0.3)} />
        <Texto x={540} y={1460} size={36} color="#FFFFFF" op={aparece(t, T.sobrecalentada)}>
          ¡vapor al instante!
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.disparada} x={540} y={680} n={26} semilla="gs" velocidad={420} gravedad={500} vida={1} duracion={0.4} colores={["#FFFFFF", "#BFE8FF"]} />
    </>
  );
};

// F. La palabra viene de Geysir, un géiser islandés, de un verbo que significa brotar
export const Palabra: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.palabra2, T.eso], [1, 1.06])}>
        <Tarjeta x={240} y={700} w={600} h={130} op={aparece(t, T.geysir - 0.1)}>
          <Texto x={540} y={785} size={64} color={C.yellow}>
            Geysir
          </Texto>
        </Tarjeta>
        <Texto x={540} y={930} size={32} color={C.white} op={aparece(t, T.geysir)}>
          un géiser de Islandia
        </Texto>
        <Texto x={540} y={1080} size={44} color="#BFE8FF" op={aparece(t, T.brotar)}>
          = «brotar»
        </Texto>
        <rect x={-60} y={1380} width={1200} height={140} fill={SUELO} />
        <Chorro x={540} base={1380} h={180} t={t} op={aparece(t, T.brotar)} />
      </Lienzo>
      <Destello t={t} d={T.brotar} x={540} y={1060} tam={80} color="#BFE8FF" />
    </>
  );
};

// G. Cierre: por eso el géiser explota (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
