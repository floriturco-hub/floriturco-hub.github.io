import { interpolate } from "remotion";
import { Destello, Onda, Particulas, Rayos } from "../components/Efectos";
import { BucleAbierto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/frijolsaltarin/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Frijoles saltarines (Sebastiania pavoniana + larva de Cydia saltitans), Sonora/Chihuahua.
export const T = {
  mexico: 2.25, // México
  sol: 5.13, // sol
  brincar: 5.96, // brincar
  final: 7.34, // final
  sierras: 10.04, // sierras
  sonora: 10.47, // Sonora
  semillas: 13.60, // semillas
  arbusto: 14.40, // arbusto
  calienta: 16.07, // calienta
  inquilino: 16.80, // inquilino
  seda: 18.69, // seda
  tirones: 19.34, // tirones
  salta: 22.33, // salta
  huir: 23.60, // huir
  seca: 25.67, // seca
  cientificos: 27.09, // científicos
  azar: 28.66, // azar
  sombra: 30.69, // sombra
  yq: 31.39, // ¿Y
  oruga: 33.09, // oruga
  polilla: 34.18, // polilla
  volando: 36.07, // volando
  eso: 36.95, // eso
  fin: 38.62, // FIN
};

const MESA = "#C89A5A";
const FRIJOL = "#B8864A";

// Semilla de tres caras redondeada; `abierta` muestra el interior
const Semilla: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly salto?: number; readonly s?: number; readonly abierta?: number; readonly i?: number }> = ({ x, y, t, salto = 0, s = 1, abierta = 0, i = 0 }) => {
  const dy = -salto * 30 * Math.abs(Math.sin(t * 9 + i * 1.7));
  const rot = salto * 15 * Math.sin(t * 7 + i);
  return (
    <g transform={`translate(${x} ${y + dy}) rotate(${rot}) scale(${s})`}>
      <path d="M -60 30 Q -70 -40 0 -50 Q 70 -40 60 30 Q 0 55 -60 30 Z" fill={FRIJOL} stroke="#7A5A2A" strokeWidth={5} />
      <path d="M 0 -50 L 0 40" stroke="#8A6A3A" strokeWidth={3} opacity={0.6} />
      <g opacity={abierta}>
        <path d="M -48 22 Q -55 -30 0 -38 Q 55 -30 48 22 Q 0 42 -48 22 Z" fill="#F4E4C0" />
        <path d={`M -30 0 q 15 ${-10 + 6 * Math.sin(t * 6)} 30 0 q 15 ${10 - 6 * Math.sin(t * 6)} 30 0`} stroke="#F0D8A0" strokeWidth={20} fill="none" strokeLinecap="round" />
        <circle cx={32} cy={-2} r={8} fill="#8A5A2A" />
      </g>
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill="#3A2A4A" />
    <rect x={-60} y={1150} width={1200} height={370} fill={MESA} />
    {[0, 1, 2].map((i) => (
      <Semilla key={i} x={360 + i * 180} y={1170} t={t} salto={1} i={i} s={1.2} />
    ))}
    <Texto x={540} y={900} size={140} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué saltan estos frijoles?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.mexico], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.5, 0.8], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.5} color={FRIJOL} />
    </>
  );
};

// B. En México se venden frijoles que, al sol, brincan solos + bucle abierto (quién vive adentro)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sol = aparece(t, T.sol);
  return (
    <Lienzo zoom={interpolate(t, [T.mexico, T.sierras], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#3A2A4A" />
      <rect x={-60} y={1150} width={1200} height={370} fill={MESA} />
      <g opacity={sol}>
        <Rayos x={860} y={780} t={t} n={12} largo={80} color={C.yellow} id="solfrijol" />
        <circle cx={860} cy={780} r={80} fill={C.yellow} filter="url(#brillo)" />
      </g>
      {[0, 1, 2, 3].map((i) => (
        <Semilla key={i} x={300 + i * 160} y={1170} t={t} salto={aparece(t, T.brincar)} i={i} />
      ))}
      <Tarjeta x={140} y={700} w={400} h={110} op={aparece(t, T.mexico)}>
        <Texto x={340} y={772} size={46} color={C.yellow}>
          México
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.sierras} texto="quién vive adentro: al final" />
    </Lienzo>
  );
};

// C. Vienen de las sierras de Sonora y Chihuahua: no son frijoles, son semillas de un arbusto
export const Arbusto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.sierras, T.calienta], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#E8B878" />
      <path d="M -60 1000 L 200 760 L 420 940 L 680 700 L 1000 960 L 1140 860 L 1140 1520 L -60 1520 Z" fill="#B8784A" />
      <Tarjeta x={190} y={590} w={700} h={100} op={aparece(t, T.sonora)}>
        <Texto x={540} y={656} size={42} color={C.yellow}>
          Sonora y Chihuahua
        </Texto>
      </Tarjeta>
      <g opacity={aparece(t, T.arbusto)} transform="translate(540 1300)">
        <rect x={-12} y={-200} width={24} height={200} fill="#5A3A1A" />
        {[[-80, -220], [70, -240], [0, -300], [-110, -150], [110, -160]].map(([x, y], i) => (
          <ellipse key={i} cx={x} cy={y} rx={70} ry={45} fill="#5A8A3A" />
        ))}
        {[[-60, -200], [50, -230], [10, -280]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={16} fill={FRIJOL} />
        ))}
      </g>
      <Texto x={540} y={1460} size={40} color={C.white} op={aparece(t, T.semillas)}>
        no son frijoles: son semillas
      </Texto>
    </Lienzo>
  );
};

// D. Al calentarse, su inquilino se agarra con hilos de seda y da tirones; la semilla rueda o salta
export const Tirones: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const tir = aparece(t, T.tirones);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.calienta, T.huir], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#3A2A4A" />
        <g transform={`translate(540 1000) scale(4) translate(0 ${-tir * 6 * Math.abs(Math.sin(t * 9))})`}>
          <path d="M -60 30 Q -70 -40 0 -50 Q 70 -40 60 30 Q 0 55 -60 30 Z" fill={FRIJOL} stroke="#7A5A2A" strokeWidth={2} opacity={0.35} />
          <g opacity={aparece(t, T.inquilino)}>
            <path d={`M -30 0 q 15 ${-12 * Math.sin(t * 9) * tir} 30 0 q 15 ${12 * Math.sin(t * 9) * tir} 30 0`} stroke="#F0D8A0" strokeWidth={14} fill="none" strokeLinecap="round" />
            <circle cx={32} cy={0} r={6} fill="#8A5A2A" />
          </g>
          <g opacity={aparece(t, T.seda)}>
            {[-40, -10, 20, 45].map((x, i) => (
              <line key={i} x1={x} y1={i % 2 ? -35 : 32} x2={x * 0.6} y2={0} stroke={C.white} strokeWidth={1} />
            ))}
          </g>
        </g>
        <Texto x={540} y={650} size={42} color="#FF8A3D" op={aparece(t, T.calienta)}>
          la semilla se calienta
        </Texto>
        <Texto x={540} y={1400} size={40} color={C.white} op={tir}>
          ¡tirones con todo el cuerpo!
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.salta} x={540} y={1000} tam={90} color={C.yellow} />
    </>
  );
};

// E. Huye del calor (al sol se seca y muere); se mueven al azar pero acaban en la sombra
export const Sombra: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.azar, T.sombra + 0.5], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.huir, T.yq], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#F0D090" />
        <rect x={620} y={560} width={520} height={960} fill="#6A5A7A" opacity={0.6} />
        <Texto x={300} y={660} size={40} color="#C83A2A" op={aparece(t, T.seca)}>
          al sol: se seca
        </Texto>
        <Texto x={880} y={660} size={40} color={C.white} op={aparece(t, T.sombra)}>
          sombra
        </Texto>
        {[0, 1, 2, 3, 4].map((i) => {
          const x = 200 + i * 60 + k * (560 + 30 * Math.sin(i * 3)) + 30 * Math.sin(t * 3 + i * 2) * (1 - k);
          const y = 880 + i * 110 + 40 * Math.cos(t * 2.5 + i);
          return <Semilla key={i} x={x} y={y} t={t} salto={1 - k} i={i} s={0.8} />;
        })}
        <Tarjeta x={140} y={1380} w={500} h={100} op={aparece(t, T.azar)}>
          <Texto x={390} y={1446} size={40} color={C.yellow}>
            se mueven al azar
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.sombra} x={880} y={1050} r={260} color={C.white} />
    </>
  );
};

// F. ¿Y quién vive adentro? La oruga de una pequeña polilla, que meses después sale volando
export const Oruga: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const vuela = aparece(t, T.volando);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yq, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#3A2A4A" />
        <Semilla x={540} y={1100} t={t} s={3.2} abierta={aparece(t, T.oruga)} />
        <g opacity={aparece(t, T.polilla)} transform={`translate(${540 + vuela * 200} ${830 - vuela * 120 + 15 * Math.sin(t * 6)})`}>
          <path d={`M 0 0 L ${-70} ${-30 - 20 * Math.sin(t * 14)} L -60 30 Z M 0 0 L 70 ${-30 - 20 * Math.sin(t * 14)} L 60 30 Z`} fill="#A8987A" />
          <ellipse cx={0} cy={0} rx={10} ry={30} fill="#6A5A4A" />
        </g>
        <Texto x={540} y={650} size={44} color={C.yellow} op={aparece(t, T.yq)}>
          ¿quién vive adentro?
        </Texto>
        <Tarjeta x={190} y={1330} w={700} h={100} op={aparece(t, T.oruga)}>
          <Texto x={540} y={1396} size={40} color={C.white}>
            la oruga de una polilla
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Particulas t={t} d={T.volando} x={740} y={710} n={16} color="#E8D8B0" semilla="polilla" />
    </>
  );
};

// G. Cierre: por eso saltan estos frijoles (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
