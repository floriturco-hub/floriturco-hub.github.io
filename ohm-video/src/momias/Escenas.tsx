import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/momias/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Momificación egipcia: evisceración + natrón (~40 días) deshidratan el cuerpo; sin agua no hay bacterias;
// momias chinchorro (Chile y Perú), ~2.000 años más antiguas.
export const T = {
  egipcios: 2.84, // egipcios
  piel: 5.31, // piel
  final: 6.25, // final
  bacterias: 11.31, // bacterias
  agua: 13.89, // agua
  organos: 15.93, // órganos
  natron: 19.27, // natrón
  chupa: 21.31, // chupa
  cuarenta: 23.05, // cuarenta
  nada: 28.00, // nada
  yp: 28.99, // ¿Y
  chinchorro: 31.09, // chinchorro
  dos: 33.82, // dos
  eso: 36.51, // eso
  fin: 38.40, // FIN
};

const ARENA = "#D8B070";
const VENDA = "#E8DCC0";
const TUMBA = "#3A2A1A";

// Momia acostada (vista de frente, vertical); `color` de las vendas
const Momia: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly color?: string; readonly sal?: number }> = ({ x, y, s = 1, color = VENDA, sal = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-250} rx={70} ry={80} fill={color} />
    <path d="M -100 -170 Q -120 100 -60 250 L 60 250 Q 120 100 100 -170 Z" fill={color} />
    {Array.from({ length: 10 }, (_, i) => (
      <path key={i} d={`M -105 ${-150 + i * 40} Q 0 ${-130 + i * 40} 105 ${-160 + i * 40}`} fill="none" stroke="#B8A880" strokeWidth={4} />
    ))}
    <rect x={-40} y={-270} width={80} height={14} fill="#2A2A2A" opacity={0.5} />
    {Array.from({ length: 30 }, (_, i) => (
      <circle key={i} cx={-90 + ((i * 47) % 180)} cy={-300 + ((i * 89) % 540)} r={6} fill="#F8F8F8" opacity={sal} />
    ))}
  </g>
);

// Bacterias (bastoncitos verdes)
const Bacterias: React.FC<{ readonly t: number; readonly n: number; readonly op?: number }> = ({ t, n, op = 1 }) => (
  <g opacity={op}>
    {Array.from({ length: n }, (_, i) => (
      <rect key={i} x={260 + ((i * 97) % 560) + 10 * Math.sin(t * 3 + i)} y={800 + ((i * 61) % 560)} width={40} height={16} rx={8} fill="#5ACA5A" transform={`rotate(${i * 37} ${280 + ((i * 97) % 560)} ${808 + ((i * 61) % 560)})`} />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={TUMBA} />
    <rect x={300} y={680} width={480} height={800} rx={60} fill="#C8963A" opacity={0.25} />
    <Momia x={540} y={1060 + 3 * Math.sin(t * 2)} s={1.1} />
    <Texto x={860} y={820} size={110} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué las momias no se pudrieron?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.egipcios], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={VENDA} />
    </>
  );
};

// B. Cuerpos egipcios de miles de años que conservan la piel + bucle abierto (momias aún más antiguas)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.egipcios, T.bacterias], [1, 1.05])}>
      <Inicio t={t} q={0} />
      <Texto x={540} y={1480} size={38} color={C.white} op={aparece(t, T.piel)}>
        miles de años, y aún con piel
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.bacterias} texto="momias más antiguas que las de Egipto: al final" />
    </Lienzo>
  );
};

// C. Un cuerpo se pudre porque se lo comen bacterias, y las bacterias necesitan agua
export const Bacteria: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.bacterias, T.organos], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#14201A" />
        <Bacterias t={t} n={Math.round(interpolate(t, [T.bacterias, T.agua], [4, 24], clamp))} />
        <Texto x={540} y={660} size={42} color="#5ACA5A" op={aparece(t, T.bacterias)}>
          bacterias
        </Texto>
        <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.agua)}>
          <Texto x={540} y={1446} size={42} color="#7AC0FF">
            necesitan agua
          </Texto>
        </Tarjeta>
      </Lienzo>
    </>
  );
};

// D. Sacaban los órganos y cubrían el cuerpo con natrón, una sal que chupa el agua, unos 40 días
export const Natron: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.organos, T.nada], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={TUMBA} />
        <Momia x={420} y={1080} color="#B88A6A" sal={aparece(t, T.natron)} />
        <g opacity={aparece(t, T.organos) * (1 - aparece(t, T.natron))} transform="translate(820 1000)">
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(0 ${i * 110 - 160})`}>
              <rect x={-40} y={-40} width={80} height={90} rx={14} fill="#C8963A" />
              <circle cx={0} cy={-52} r={24} fill="#C8963A" />
            </g>
          ))}
        </g>
        <g opacity={aparece(t, T.chupa)}>
          {Array.from({ length: 8 }, (_, i) => (
            <circle key={i} cx={360 + (i % 4) * 40} cy={900 + Math.floor(i / 4) * 200 - 80 * ((t + i * 0.2) % 1)} r={10} fill="#7AC0FF" />
          ))}
        </g>
        <Texto x={540} y={660} size={42} color={C.white} op={aparece(t, T.natron)}>
          natrón: sal que chupa el agua
        </Texto>
        <g opacity={aparece(t, T.cuarenta)}>
          <Cifra x={800} y={1000} texto="40 días" color={C.yellow} />
        </g>
      </Lienzo>
      <Particulas t={t} d={T.natron} x={420} y={900} n={20} color="#F8F8F8" semilla="natron" />
    </>
  );
};

// E. Sin agua, las bacterias no podían hacer nada
export const SinAgua: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.nada, T.yp], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#14201A" />
      <Bacterias t={t * 0.2} n={10} op={0.5} />
      <Cruz x={540} y={1060} s={160} op={aparece(t, T.nada)} />
      <Texto x={540} y={680} size={42} color={C.white} op={aparece(t, T.nada)}>
        sin agua, no pueden
      </Texto>
    </Lienzo>
  );
};

// F. ¿Y las más antiguas? Las chinchorro (Chile y Perú), ~2.000 años más antiguas que las egipcias
export const Chinchorro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={ARENA} />
        <rect x={-60} y={560} width={1200} height={260} fill="#5A9AD8" opacity={0.6} />
        <Texto x={540} y={650} size={44} color="#5A2A0A" op={aparece(t, T.yp)}>
          ¿y las más antiguas?
        </Texto>
        <g opacity={aparece(t, T.chinchorro)}>
          <Momia x={320} y={1120} s={0.8} color="#3A2A2A" />
          <Texto x={320} y={1420} size={34} color="#3A1A0A">
            chinchorro
          </Texto>
        </g>
        <g opacity={aparece(t, T.chinchorro)}>
          <Momia x={760} y={1150} s={0.65} />
          <Texto x={760} y={1420} size={34} color="#3A1A0A">
            Egipto
          </Texto>
        </g>
        <Tarjeta x={190} y={860} w={700} h={100} op={aparece(t, T.dos)}>
          <Texto x={540} y={926} size={42} color={C.yellow}>
            +2.000 años más antiguas
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.dos} x={320} y={1000} tam={90} color={C.yellow} />
      <Onda t={t} d={T.chinchorro} x={320} y={1120} r={220} color="#3A2A2A" />
    </>
  );
};

// G. Cierre: por eso las momias no se pudrieron (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
