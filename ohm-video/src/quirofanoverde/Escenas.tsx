import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/quirofanoverde/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Quirófanos verdes: tras mirar rojo, la posimagen es verde azulada; sobre verde/azul no se nota (desde ~1914).
export const T = {
  cirujanos: 2.04, // cirujanos
  azul: 3.56, // azul
  final: 4.66, // final
  siglo: 8.00, // siglo
  sangre: 10.62, // sangre
  celulas: 12.78, // células
  cansan: 14.73, // cansan
  blanco: 17.45, // blanco
  fantasma: 18.84, // fantasma
  opuestos: 22.84, // opuestos
  notan: 26.04, // notan
  yp: 26.66, // ¿Y
  punto: 29.05, // punto
  pared: 31.42, // pared
  fantasma2: 32.87, // fantasma
  eso: 34.26, // eso
  fin: 35.71, // FIN
};

const VERDE = "#3A9A7A";
const ROJO = "#C8262A";

const Cirujano: React.FC<{ readonly x: number; readonly y: number; readonly color: string; readonly s?: number }> = ({ x, y, color, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -130 260 Q -130 40 0 40 Q 130 40 130 260 Z" fill={color} />
    <circle cx={0} cy={-40} r={80} fill="#E8B898" />
    <path d="M -84 -60 Q 0 -150 84 -60 Z" fill={color} />
    <rect x={-60} y={-30} width={120} height={60} rx={20} fill="#E8F0F0" />
    <circle cx={-28} cy={-58} r={8} fill="#2A2A2A" />
    <circle cx={28} cy={-58} r={8} fill="#2A2A2A" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill="#5ABAA0" />
    <Cirujano x={540} y={1100 + 3 * Math.sin(t * 2)} color={VERDE} s={1.4} />
    <Texto x={860} y={820} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué el quirófano es verde?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.cirujanos], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={VERDE} />
    </>
  );
};

// B. Los cirujanos visten de verde o azul + bucle abierto (si miras rojo mucho tiempo)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.cirujanos, T.siglo], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#5ABAA0" />
      <Cirujano x={330} y={1100} color={VERDE} />
      <Cirujano x={750} y={1100} color="#3A7AC8" s={aparece(t, T.azul)} />
      <BucleAbierto t={t} d={T.final} hasta={T.siglo} texto="qué pasa si miras rojo mucho tiempo: al final" />
    </Lienzo>
  );
};

// C. Hace un siglo todo era blanco; el cirujano mira sangre roja durante horas; las células del rojo se cansan
export const Rojo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cans = interpolate(t, [T.cansan, T.cansan + 1.2], [1, 0.35], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.siglo, T.blanco], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#F0F0EC" />
      <g opacity={1 - aparece(t, T.sangre)}>
        <Cirujano x={540} y={1100} color="#F8F8F4" s={1.2} />
        <Texto x={540} y={680} size={44} color="#5A5A5A">
          hace un siglo: blanco
        </Texto>
      </g>
      <g opacity={aparece(t, T.sangre) * (1 - aparece(t, T.celulas))}>
        <ellipse cx={540} cy={1060} rx={300} ry={180} fill={ROJO} />
        <Texto x={540} y={1340} size={40} color="#5A5A5A">
          horas mirando rojo
        </Texto>
      </g>
      <g opacity={aparece(t, T.celulas)}>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${300 + i * 240} 1060)`}>
            <rect x={-40} y={-160} width={80} height={320} rx={40} fill={["#E04040", "#40B060", "#4060E0"][i]} opacity={i === 0 ? cans : 1} />
            <Texto x={0} y={230} size={32} color="#3A3A3A">
              {["rojo", "verde", "azul"][i]}
            </Texto>
          </g>
        ))}
        <Texto x={540} y={680} size={42} color="#3A3A3A">
          células del ojo
        </Texto>
      </g>
      <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.cansan)}>
        <Texto x={540} y={1446} size={42} color={C.yellow}>
          las del rojo se cansan
        </Texto>
      </Tarjeta>
    </Lienzo>
  );
};

// D. Al mirar algo blanco aparecen manchas fantasma verde azuladas; sobre verde/azul (opuestos al rojo) no se notan
export const Fantasma: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const verde = aparece(t, T.opuestos);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.blanco, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#F4F4F0" />
        <rect x={-60} y={560} width={1200} height={960} fill="#5ABAA0" opacity={verde} />
        <ellipse cx={540} cy={1060} rx={220} ry={140} fill="#5ACAC0" opacity={aparece(t, T.fantasma) * (0.7 - 0.6 * aparece(t, T.notan - 1))} />
        <Texto x={540} y={680} size={42} color="#3A3A3A" op={aparece(t, T.fantasma) * (1 - verde)}>
          manchas fantasma
        </Texto>
        <Tarjeta x={190} y={1360} w={700} h={100} op={aparece(t, T.notan)}>
          <Texto x={540} y={1426} size={42} color={C.white}>
            sobre verde, casi no se notan
          </Texto>
        </Tarjeta>
        <g opacity={verde}>
          <circle cx={360} cy={700} r={50} fill={ROJO} />
          <circle cx={720} cy={700} r={50} fill="#2AA87A" />
          <line x1={430} y1={700} x2={650} y2={700} stroke={C.white} strokeWidth={8} />
          <Texto x={540} y={800} size={34} color={C.white}>
            colores opuestos
          </Texto>
        </g>
      </Lienzo>
      <Onda t={t} d={T.fantasma} x={540} y={1060} r={240} color="#5ACAC0" />
    </>
  );
};

// E. ¿Y si miras rojo mucho tiempo? Punto rojo 30 s, luego pared blanca: un fantasma verde
export const Prueba: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const blanco = aparece(t, T.pared);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#F4F4F0" />
        <circle cx={540} cy={1050} r={130} fill={ROJO} opacity={aparece(t, T.punto) * (1 - blanco)} />
        <circle cx={540} cy={1050} r={130} fill="#6ACAC0" opacity={aparece(t, T.fantasma2) * 0.8} />
        <Texto x={540} y={660} size={44} color="#3A3A3A" op={aparece(t, T.yp)}>
          ¿y si miras rojo?
        </Texto>
        <Texto x={540} y={1300} size={40} color="#3A3A3A" op={aparece(t, T.punto) * (1 - blanco)}>
          30 segundos
        </Texto>
        <Texto x={540} y={1300} size={40} color="#2A8A7A" op={aparece(t, T.fantasma2)}>
          ¡un fantasma verde!
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.fantasma2} x={540} y={1050} tam={100} color="#6ACAC0" />
    </>
  );
};

// F. Cierre: por eso el quirófano es verde (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
