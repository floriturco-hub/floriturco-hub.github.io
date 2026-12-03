import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/veneciapilotes/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Pilotes de Venecia: madera bajo barro anóxico (sin hongos ni insectos) que se mineraliza; Salute, >1 millón de pilotes.
export const T = {
  troncos: 4.14, // troncos
  laguna: 6.40, // laguna
  final: 7.34, // final
  piedra: 10.98, // piedra
  palacios: 13.02, // palacios
  pudre: 16.12, // pudre
  oxigeno: 19.34, // oxígeno
  barro: 22.04, // barro
  comerselos: 25.75, // comérselos
  minerales: 28.29, // minerales
  yp: 31.34, // ¿Y
  mil: 33.82, // mil
  salute: 36.66, // Salute
  millon: 38.47, // millón
  eso: 40.07, // eso
  fin: 41.74, // FIN
};

const AGUA = "#2A7A8A";
const BARRO = "#4A3A2A";
const MADERA = "#A0743A";

// Corte: agua arriba, barro abajo, troncos clavados y edificio encima
const Corte: React.FC<{ readonly t: number; readonly n?: number; readonly edificio?: number; readonly duro?: number }> = ({ t, n = 9, edificio = 1, duro = 0 }) => (
  <g>
    <rect x={-60} y={560} width={1200} height={440} fill="#8AC0E8" />
    <rect x={-60} y={1000} width={1200} height={120} fill={AGUA} />
    <path d={`M -60 ${1000 + 6 * Math.sin(t * 2)} q 150 -10 300 0 t 300 0 t 300 0 t 300 0`} fill="none" stroke="#5AB0C0" strokeWidth={6} />
    <rect x={-60} y={1120} width={1200} height={400} fill={BARRO} />
    {Array.from({ length: n }, (_, i) => (
      <rect key={i} x={240 + i * (600 / n)} y={1060} width={600 / n - 14} height={420} fill={MADERA} stroke={duro > 0 ? "#C8C8D0" : "#7A5428"} strokeWidth={3 + 5 * duro} />
    ))}
    <g opacity={edificio}>
      <rect x={220} y={1010} width={640} height={50} fill="#C8B8A0" />
      <rect x={260} y={760} width={560} height={250} fill="#E8C8A0" />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M ${300 + i * 105} 980 v -120 a 30 30 0 0 1 60 0 v 120 Z`} fill="#7A4A3A" />
      ))}
    </g>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Corte t={t} />
    <Texto x={540} y={680} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué Venecia no se pudre?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.troncos], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={MADERA} />
    </>
  );
};

// B. La ciudad se apoya sobre millones de troncos clavados en el fondo de una laguna + bucle abierto (cuánto tiempo)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.troncos, T.piedra], [1, 1.05])}>
      <Corte t={t} n={Math.round(interpolate(t, [T.troncos, T.laguna], [1, 12], clamp))} edificio={0} />
      <Texto x={540} y={700} size={40} color={C.white} op={aparece(t, T.troncos)}>
        millones de troncos
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.piedra} texto="cuánto tiempo llevan ahí: al final" />
    </Lienzo>
  );
};

// C. Encima, piedra y ladrillo, y palacios e iglesias
export const Encima: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.piedra, T.pudre], [1, 1.05])}>
      <Corte t={t} n={12} edificio={aparece(t, T.palacios)} />
      <Texto x={540} y={660} size={40} color={C.white} op={aparece(t, T.piedra) * (1 - aparece(t, T.palacios))}>
        piedra y ladrillo
      </Texto>
    </Lienzo>
  );
};

// D. Al aire libre la madera se pudre: hongos e insectos necesitan oxígeno
export const Pudre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pudre, T.barro], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#8AC0E8" />
        <rect x={-60} y={1300} width={1200} height={220} fill="#6A8A4A" />
        <rect x={400} y={900} width={280} height={400} fill="#6A4A2A" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i} opacity={aparece(t, T.pudre + 0.3 * i)}>
            <path d={`M ${420 + i * 70} ${960 + i * 80} q 20 -30 40 0 Z`} fill="#D8C8A0" />
            <rect x={436 + i * 70} y={960 + i * 80} width={8} height={18} fill="#D8C8A0" />
          </g>
        ))}
        <g opacity={aparece(t, T.oxigeno)}>
          <Cifra x={540} y={700} texto="O₂" sub="hongos e insectos lo necesitan" color={C.cyan} />
        </g>
      </Lienzo>
      <Particulas t={t} d={T.pudre} x={540} y={1100} n={14} color="#D8C8A0" semilla="hongos" />
    </>
  );
};

// E. Pero estos troncos quedaron en barro y agua casi sin oxígeno: nada puede comérselos; los minerales los endurecen
export const SinOxigeno: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.barro, T.yp], [1, 1.05])}>
        <Corte t={t} n={12} edificio={0.3} duro={aparece(t, T.minerales)} />
        <g opacity={aparece(t, T.barro)}>
          <Texto x={540} y={660} size={44} color={C.white}>
            sin oxígeno
          </Texto>
          <Cruz x={860} y={650} s={50} op={aparece(t, T.comerselos)} />
        </g>
        <Tarjeta x={190} y={1300} w={700} h={100} op={aparece(t, T.minerales)}>
          <Texto x={540} y={1366} size={40} color={C.white}>
            los minerales la endurecen
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.minerales} x={540} y={1250} tam={80} color="#C8C8D0" />
    </>
  );
};

// F. ¿Y cuánto tiempo? Más de mil años; la Salute descansa sobre más de un millón de troncos
export const Tiempo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#8AC0E8" />
        <rect x={-60} y={1260} width={1200} height={260} fill={AGUA} />
        <Texto x={540} y={650} size={44} color={C.yellow} op={aparece(t, T.yp)}>
          ¿y cuánto tiempo?
        </Texto>
        <g opacity={aparece(t, T.mil) * (1 - aparece(t, T.salute))}>
          <Cifra x={540} y={900} texto="+1.000 años" color={C.yellow} />
        </g>
        <g opacity={aparece(t, T.salute)}>
          <rect x={360} y={1000} width={360} height={260} fill="#F0E8D8" />
          <ellipse cx={540} cy={1000} rx={150} ry={120} fill="#E8E0D0" />
          <circle cx={540} cy={870} r={22} fill="#D8D0C0" />
          <Texto x={540} y={790} size={36} color={C.white}>
            Santa María de la Salute
          </Texto>
        </g>
        <Tarjeta x={190} y={1300} w={700} h={110} op={aparece(t, T.millon)}>
          <Texto x={540} y={1370} size={42} color={C.yellow}>
            +1 millón de troncos
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.millon} x={540} y={1100} r={260} color={C.yellow} />
    </>
  );
};

// G. Cierre: por eso Venecia no se pudre (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
