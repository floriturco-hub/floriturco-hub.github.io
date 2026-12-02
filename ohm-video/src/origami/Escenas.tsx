import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/origami/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Pliegue Miura (Koryo Miura); probado en el Space Flyer Unit (1995).
export const T = {
  cohete: 0.87, // cohete
  satelite: 1.93, // satélite
  cancha: 4.80, // cancha
  viajar: 6.11, // viajar
  final: 8.00, // final
  origami: 12.44, // origami
  papel: 14.33, // papel
  paneles: 15.20, // paneles
  telescopios: 17.27, // telescopios
  espacio: 20.22, // espacio
  miura: 22.40, // Miura
  astrofisico: 23.86, // astrofísico
  paralelogramos: 26.62, // paralelogramos
  paquete: 29.89, // paquete
  arrugarla: 31.05, // arrugarla
  doblez2: 32.15, // doblez
  jalas: 33.20, // jalas
  esquinas: 33.74, // esquinas
  tiron2: 36.15, // tirón
  asi: 36.91, // Así
  fin: 38.33, // FIN
};

const PANEL = "#2A5AC8";

const Cohete: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M 0 -320 Q 70 -220 70 -100 L 70 240 L -70 240 L -70 -100 Q -70 -220 0 -320 Z" fill="#E8E8F0" />
    <path d="M -70 140 L -130 260 L -70 240 Z M 70 140 L 130 260 L 70 240 Z" fill={C.red} />
    <circle cx={0} cy={-120} r={26} fill="#6AC8FF" />
  </g>
);

// Lámina Miura: k = 1 abierta, 0.15 plegada
const Miura: React.FC<{ readonly x: number; readonly y: number; readonly k: number; readonly op?: number; readonly w?: number; readonly h?: number }> = ({ x, y, k, op = 1, w = 640, h = 480 }) => {
  const filas = 6;
  const cols = 8;
  const ww = w * k;
  const hh = h * (0.3 + 0.7 * k);
  const dx = ww / cols;
  const dy = hh / filas;
  return (
    <g opacity={op} transform={`translate(${x - ww / 2} ${y - hh / 2})`}>
      {new Array(filas).fill(0).map((_, f) =>
        new Array(cols).fill(0).map((__, c) => {
          const off = f % 2 === 0 ? dx * 0.25 : 0;
          const off2 = f % 2 === 0 ? 0 : dx * 0.25;
          return (
            <polygon
              key={`${f}-${c}`}
              points={`${c * dx + off},${f * dy} ${(c + 1) * dx + off},${f * dy} ${(c + 1) * dx + off2},${(f + 1) * dy} ${c * dx + off2},${(f + 1) * dy}`}
              fill={(f + c) % 2 === 0 ? PANEL : "#3A6AE0"}
              stroke="#BFD8FF"
              strokeWidth={2}
            />
          );
        }),
      )}
    </g>
  );
};

const Satelite: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly abre?: number; readonly op?: number }> = ({ x, y, s = 1, abre = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <rect x={-30 - 330 * abre} y={-60} width={330 * abre} height={120} fill={PANEL} stroke="#BFD8FF" strokeWidth={3} />
    <rect x={30} y={-60} width={330 * abre} height={120} fill={PANEL} stroke="#BFD8FF" strokeWidth={3} />
    <rect x={-50} y={-70} width={100} height={140} rx={10} fill={C.yellow} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Cohete x={300} y={1080} s={0.9} />
    <Miura x={720} y={1000} k={0.55 + 0.45 * Math.abs(Math.sin(t * 0.8))} w={420} h={380} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo cabe en un cohete?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.satelite], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={PANEL} />
    </>
  );
};

// B. Paneles más grandes que una cancha, pero viajan dentro de un cohete + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.satelite, T.origami], [1, 1.05])}>
      <Satelite x={540} y={820} s={1.3} op={aparece(t, T.satelite)} />
      <g opacity={aparece(t, T.cancha)}>
        <rect x={140} y={960} width={800} height={200} fill="#2A7A3A" stroke="#FFFFFF" strokeWidth={4} />
        <line x1={540} y1={960} x2={540} y2={1160} stroke="#FFFFFF" strokeWidth={4} />
        <Texto x={540} y={1210} size={28} color={C.white}>
          una cancha
        </Texto>
      </g>
      <Cohete x={540} y={1340} s={0.45} op={aparece(t, T.viajar)} />
      <BucleAbierto t={t} d={T.final} hasta={T.origami} texto="el doblez que se abre de un tirón: al final" />
    </Lienzo>
  );
};

// C. Del origami: paneles, antenas y telescopios viajan plegados y se abren en el espacio
export const Origami: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const abre = interpolate(t, [T.espacio - 0.2, T.espacio + 0.8], [0.05, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.origami, T.miura], [1, 1.05])}>
        <g opacity={aparece(t, T.origami)} transform="translate(540 820)">
          <polygon points="-160,40 0,-60 160,40 0,0" fill="#F4F0E8" />
          <polygon points="0,0 0,-60 -60,-140" fill="#E8E0D0" />
          <polygon points="0,0 160,40 220,-40" fill="#D8D0C0" />
        </g>
        <Texto x={540} y={990} size={36} color={C.white} op={aparece(t, T.papel)}>
          origami: el arte de doblar papel
        </Texto>
        <Satelite x={540} y={1240} s={1.1} abre={abre} op={aparece(t, T.paneles)} />
        <Texto x={540} y={1420} size={32} color={C.cyan} op={aparece(t, T.espacio)}>
          viajan plegados y se abren arriba
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.espacio + 0.8} x={540} y={1240} r={260} color={C.cyan} />
    </>
  );
};

// D. El pliegue Miura, del astrofísico Koryo Miura: paralelogramos en zigzag que la reducen a un paquete
export const PliegueMiura: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.paquete - 0.4, T.paquete + 0.6], [1, 0.18], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.miura, T.doblez2], [1, 1.05])}>
        <Tarjeta x={240} y={600} w={600} h={110} op={aparece(t, T.miura - 0.1)}>
          <Texto x={540} y={670} size={46} color={C.yellow}>
            pliegue Miura
          </Texto>
        </Tarjeta>
        <Texto x={540} y={780} size={30} color={C.white} op={aparece(t, T.astrofisico)}>
          Koryo Miura, astrofísico japonés
        </Texto>
        <Miura x={540} y={1100} k={k} op={aparece(t, T.paralelogramos - 0.2)} />
        <Texto x={540} y={1420} size={32} color={C.cyan} op={aparece(t, T.arrugarla)}>
          un paquete pequeño, sin arrugas
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.paquete + 0.6} x={540} y={1100} tam={70} color={C.yellow} />
    </>
  );
};

// E. Si jalas de dos esquinas opuestas, toda la lámina se abre de un tirón
export const Tiron: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.tiron2 - 0.4, T.tiron2 + 0.6], [0.18, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.doblez2, T.asi], [1, 1.06])}>
        <Miura x={540} y={1050} k={k} />
        <Flecha x1={540 - 320 * k + 40} y1={1050 - 200} x2={540 - 320 * k - 80} y2={1050 - 280} color={C.yellow} op={aparece(t, T.esquinas)} />
        <Flecha x1={540 + 320 * k - 40} y1={1050 + 200} x2={540 + 320 * k + 80} y2={1050 + 280} color={C.yellow} op={aparece(t, T.esquinas)} />
        <Texto x={540} y={700} size={34} color={C.white} op={aparece(t, T.jalas)}>
          jala de dos esquinas opuestas
        </Texto>
        <Texto x={540} y={1420} size={40} color={C.yellow} op={aparece(t, T.tiron2)}>
          ¡se abre de un tirón!
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.tiron2 + 0.6} x={540} y={1050} r={360} color={C.yellow} />
    </>
  );
};

// F. Cierre: así cabe en un cohete (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
