import { interpolate } from "remotion";
import { Destello, Onda, Particulas, sacudida } from "../components/Efectos";
import { BucleAbierto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/metanohielo/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Lago Abraham (Alberta, Canadá): metano de la descomposición atrapado en capas de hielo.
export const T = {
  canada: 2.91, // Canadá
  burbujas2: 4.69, // burbujas
  apiladas: 5.60, // apiladas
  final: 6.62, // final
  abraham: 9.89, // Abraham
  fondo: 11.67, // fondo
  pudren: 12.19, // pudren
  bacterias: 14.62, // bacterias
  metano: 16.33, // metano
  estufa: 17.75, // estufa
  suben: 19.16, // suben
  invierno: 19.93, // invierno
  atrapadas: 22.25, // atrapadas
  capa: 25.75, // capa
  torres: 29.60, // torres
  yf: 30.76, // ¿Y
  perfora: 32.22, // perfora
  llama: 33.56, // llama
  enciende: 35.49, // enciende
  eso: 36.44, // eso
  fin: 38.76, // FIN
};

const HIELO = "#1E4A6A";
const BURBUJA = "#E8F4FF";

// Hielo visto desde arriba con torres de burbujas (`filas` 0-1)
const Hielo: React.FC<{ readonly t: number; readonly filas?: number }> = ({ t, filas = 1 }) => (
  <g>
    <rect x={-60} y={560} width={1200} height={960} fill={HIELO} />
    {Array.from({ length: 6 }, (_, i) => (
      <line key={i} x1={-60 + i * 230} y1={560} x2={60 + i * 180} y2={1520} stroke="#4A7A9A" strokeWidth={3} opacity={0.5} />
    ))}
    {Array.from({ length: 7 }, (_, c) =>
      Array.from({ length: 5 }, (_, f) => {
        const vis = f / 5 < filas ? 1 : 0;
        const x = 150 + c * 130 + ((c * 37) % 40);
        const y = 700 + ((c * 113) % 500) + f * 26;
        return <ellipse key={`${c}-${f}`} cx={x} cy={y} rx={44 - f * 5} ry={18 - f * 2} fill={BURBUJA} opacity={vis * (0.9 - f * 0.12) * (0.85 + 0.15 * Math.sin(t + c))} />;
      }),
    )}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Hielo t={t} />
    <Texto x={540} y={1100} size={160} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿burbujas congeladas que arden?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.canada], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#FF8A3D" />
    </>
  );
};

// B. En un lago de Canadá, el hielo está lleno de burbujas blancas apiladas + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.canada, T.abraham], [1, 1.05])}>
      <Hielo t={t} filas={interpolate(t, [T.burbujas2, T.apiladas + 0.5], [0.2, 1], clamp)} />
      <Tarjeta x={290} y={600} w={500} h={110} op={aparece(t, T.canada)}>
        <Texto x={540} y={672} size={44} color={C.yellow}>
          Canadá
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.abraham} texto="qué pasa con fuego: al final" />
    </Lienzo>
  );
};

// Corte lateral del lago: agua, fondo con hojas, capa de hielo arriba (`hielo` 0-1)
const Corte: React.FC<{ readonly t: number; readonly hielo: number; readonly gas: number; readonly capas?: number }> = ({ t, hielo, gas, capas = 0 }) => (
  <g>
    <rect x={-60} y={700} width={1200} height={820} fill="#2A6A9A" />
    <rect x={-60} y={700} width={1200} height={60 + 260 * capas} fill="#BFE0F4" opacity={hielo * 0.85} />
    <path d="M -60 1400 Q 300 1360 600 1410 T 1140 1390 L 1140 1520 L -60 1520 Z" fill="#4A3A2A" />
    {Array.from({ length: 10 }, (_, i) => (
      <path key={i} d="M 0 0 q 18 -18 36 0 q -18 18 -36 0 Z" fill={i % 2 ? "#8A6A2A" : "#5A7A2A"} transform={`translate(${60 + i * 105} ${1395 + (i % 3) * 12})`} />
    ))}
    {Array.from({ length: 9 }, (_, i) => {
      const techo = 760 + 260 * capas;
      const sube = ((t * 160 + i * 90) % 640) * gas;
      const y = Math.max(techo, 1380 - sube);
      return <circle key={i} cx={120 + i * 110} cy={y} r={16} fill={BURBUJA} opacity={gas} />;
    })}
  </g>
);

// C. Lago Abraham, Alberta: en el fondo se pudren plantas y las bacterias sueltan metano, el gas de la estufa
export const Fondo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.abraham, T.suben], [1, 1.05])}>
        <Corte t={t} hielo={0} gas={aparece(t, T.metano)} />
        <Tarjeta x={190} y={590} w={700} h={100} op={aparece(t, T.abraham)}>
          <Texto x={540} y={656} size={40} color={C.yellow}>
            lago Abraham, Alberta
          </Texto>
        </Tarjeta>
        <Texto x={540} y={1320} size={32} color={C.white} op={aparece(t, T.pudren)}>
          hojas y plantas que se pudren
        </Texto>
        <g opacity={aparece(t, T.bacterias)}>
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={300 + i * 140} y={1250 + 8 * Math.sin(t * 4 + i)} width={50} height={20} rx={10} fill="#3DFFA6" />
          ))}
        </g>
        <Tarjeta x={290} y={860} w={500} h={110} op={aparece(t, T.metano)}>
          <Texto x={540} y={932} size={46} color="#FF8A3D">
            metano
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.estufa)} transform="translate(540 1060)">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path key={i} d={`M ${-60 + i * 24} 0 q 8 -30 0 ${-50 - 10 * Math.sin(t * 8 + i)}`} stroke="#4A8AF0" strokeWidth={10} fill="none" strokeLinecap="round" />
          ))}
        </g>
      </Lienzo>
      <Destello t={t} d={T.metano} x={540} y={915} tam={70} color="#FF8A3D" />
    </>
  );
};

// D. Las burbujas suben, pero en invierno quedan atrapadas; cada capa nueva atrapa otra fila: torres blancas
export const Capas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const capas = interpolate(t, [T.capa, T.torres + 0.5], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.suben, T.yf], [1, 1.05])}>
        <Corte t={t} hielo={aparece(t, T.invierno)} gas={1} capas={capas} />
        {Array.from({ length: 4 }, (_, f) =>
          Array.from({ length: 6 }, (_, c) => (
            <ellipse key={`${f}-${c}`} cx={160 + c * 150} cy={740 + f * 65} rx={40} ry={14} fill={BURBUJA} opacity={(capas > f / 4 ? 1 : 0) * aparece(t, T.atrapadas)} />
          )),
        )}
        <Texto x={540} y={640} size={38} color={C.white} op={aparece(t, T.invierno)}>
          invierno: la superficie se congela
        </Texto>
        <Texto x={540} y={1300} size={36} color={BURBUJA} op={aparece(t, T.torres)}>
          ¡torres de burbujas!
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.atrapadas} x={540} y={760} r={300} color={BURBUJA} />
    </>
  );
};

// E. ¿Y el fuego? Si alguien perfora el hielo y acerca una llama, el metano se escapa y se enciende
export const Fuego: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ard = aparece(t, T.enciende);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yf, T.eso], [1, 1.06])}>
        <g transform={`translate(${sacudida(t, T.enciende).dx} 0)`}>
          <rect x={-60} y={1100} width={1200} height={420} fill={HIELO} />
          {[0, 1, 2].map((f) => (
            <ellipse key={f} cx={540} cy={1180 + f * 40} rx={90 - f * 10} ry={26} fill={BURBUJA} opacity={0.9 - f * 0.2} />
          ))}
          <g opacity={aparece(t, T.perfora)}>
            <ellipse cx={540} cy={1140} rx={60} ry={20} fill="#0A1A2A" />
          </g>
          <g opacity={aparece(t, T.llama) * (1 - ard)} transform="translate(700 1000)">
            <rect x={-12} y={0} width={24} height={110} rx={8} fill="#8A8A9A" />
            <path d="M 0 0 C 20 -30 10 -60 0 -80 C -10 -60 -20 -30 0 0 Z" fill="#FFB020" />
          </g>
          <g opacity={ard} transform={`translate(540 1120) scale(${1 + 0.08 * Math.sin(t * 20)})`}>
            <path d="M 0 0 C 160 -100 90 -320 0 -480 C -90 -320 -160 -100 0 0 Z" fill="#FF6A2A" filter="url(#brillo)" />
            <path d="M 0 0 C 90 -70 50 -200 0 -300 C -50 -200 -90 -70 0 0 Z" fill="#FFD040" />
          </g>
        </g>
        <Texto x={540} y={680} size={44} color="#FF8A3D" op={ard}>
          ¡se enciende!
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.enciende} x={540} y={900} n={30} colores={["#FF6A2A", "#FFD040"]} semilla="metano" />
    </>
  );
};

// F. Cierre: por eso estas burbujas congeladas arden (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
