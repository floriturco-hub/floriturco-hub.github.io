import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/desiertoflorido/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Desierto florido de Atacama (Chile): semillas y bulbos latentes; cada ~5-7 años con lluvias de El Niño.
export const T = {
  atacama: 2.47, // Atacama
  llueve: 5.46, // llueve
  final: 6.40, // final
  arena: 9.02, // arena
  semillas: 10.40, // semillas
  bulbos: 10.98, // bulbos
  esperar: 12.44, // esperar
  cubierta: 14.40, // cubierta
  lluvia: 18.04, // lluvia
  ablanda: 19.42, // ablanda
  momento: 22.00, // momento
  doscientas: 24.00, // doscientas
  brotan: 25.24, // brotan
  morado: 27.20, // morado
  rosa: 28.66, // rosa
  secan: 29.96, // secan
  esperar2: 32.29, // esperar
  cada2: 33.09, // ¿Cada
  cinco: 34.98, // cinco
  nino: 37.53, // Niño
  eso: 39.13, // eso
  fin: 41.60, // FIN
};

const ARENA = "#D8B47A";
const ARENA_OSC = "#B8905A";
const COLORES = ["#B04AD8", "#F0C040", "#FF6A9A", "#FFFFFF"];

// Desierto con flores (`k` 0-1 = proporción florecida)
const Desierto: React.FC<{ readonly t: number; readonly k: number; readonly secas?: number }> = ({ t, k, secas = 0 }) => (
  <g>
    <path d="M -60 980 Q 200 900 420 960 T 900 940 T 1140 960 L 1140 1520 L -60 1520 Z" fill={ARENA} />
    <path d="M -60 1100 Q 300 1050 600 1100 T 1140 1090 L 1140 1520 L -60 1520 Z" fill={ARENA_OSC} opacity={0.6} />
    {Array.from({ length: 60 }, (_, i) => {
      const x = (i * 137) % 1100;
      const y = 1000 + ((i * 89) % 480);
      const vis = i / 60 < k ? 1 : 0;
      const col = secas > 0.5 ? "#8A7A5A" : COLORES[i % 4];
      const s = (0.6 + ((i * 7) % 5) / 8) * vis;
      return (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <line x1={0} y1={0} x2={0} y2={30} stroke="#4A8A3A" strokeWidth={5} />
          {[0, 1, 2, 3, 4].map((p) => (
            <circle key={p} cx={14 * Math.cos(p * 1.256 + t * 0.3)} cy={14 * Math.sin(p * 1.256 + t * 0.3)} r={11} fill={col} />
          ))}
          <circle cx={0} cy={0} r={7} fill="#F0A020" />
        </g>
      );
    })}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Desierto t={t} k={1} />
    <circle cx={850} cy={700} r={80} fill="#FFC83D" filter="url(#brillo)" />
    <Texto x={300} y={820} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿flores en el desierto más seco?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.atacama], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#FF6A9A" />
    </>
  );
};

// B. En Atacama, Chile, casi nunca llueve + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.atacama, T.arena], [1, 1.05])}>
      <Desierto t={t} k={0} />
      <circle cx={850} cy={700} r={80} fill="#FFC83D" filter="url(#brillo)" />
      <Tarjeta x={240} y={760} w={600} h={110} op={aparece(t, T.atacama)}>
        <Texto x={540} y={832} size={44} color={C.yellow}>
          Atacama, Chile
        </Texto>
      </Tarjeta>
      <Texto x={540} y={1300} size={38} color="#5A3A1A" op={aparece(t, T.llueve)}>
        casi nunca llueve
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.arena} texto="cada cuántos años pasa: al final" />
    </Lienzo>
  );
};

// Semilla con cubierta dura (`abre` 0-1)
const Semilla: React.FC<{ readonly x: number; readonly y: number; readonly abre: number; readonly bulbo?: boolean }> = ({ x, y, abre, bulbo }) => (
  <g transform={`translate(${x} ${y})`}>
    {bulbo ? <path d="M 0 -50 C 50 -30 50 40 0 50 C -50 40 -50 -30 0 -50 Z" fill="#C8A0D8" /> : <ellipse cx={0} cy={0} rx={44} ry={30} fill="#6A4A2A" stroke="#3A2A1A" strokeWidth={8 * (1 - abre)} />}
    <path d={`M 0 -20 q 10 ${-60 * abre} ${30 * abre} ${-90 * abre}`} stroke="#4AC04A" strokeWidth={8} fill="none" opacity={abre} />
  </g>
);

// C. Bajo la arena, millones de semillas y bulbos dormidos esperan años con una cubierta dura
export const Semillas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const abre = interpolate(t, [T.ablanda, T.momento + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.arena, T.doscientas], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={200} fill="#4A6AA8" opacity={aparece(t, T.lluvia)} />
        {aparece(t, T.lluvia) > 0
          ? Array.from({ length: 14 }, (_, i) => <line key={i} x1={60 + i * 75} y1={600 + ((t * 600 + i * 40) % 160)} x2={50 + i * 75} y2={630 + ((t * 600 + i * 40) % 160)} stroke="#9AD0F0" strokeWidth={5} />)
          : null}
        <rect x={-60} y={760} width={1200} height={760} fill={ARENA_OSC} />
        <Texto x={540} y={840} size={38} color="#3A2A1A" op={aparece(t, T.arena)}>
          bajo la arena…
        </Texto>
        {Array.from({ length: 8 }, (_, i) => (
          <g key={i} opacity={aparece(t, i % 2 ? T.bulbos : T.semillas)}>
            <Semilla x={160 + (i % 4) * 250} y={1000 + Math.floor(i / 4) * 220} abre={abre} bulbo={i % 2 === 1} />
          </g>
        ))}
        <Reloj x={900} y={1400} r={60} frac={(t * 0.3) % 1} op={aparece(t, T.esperar) * (1 - aparece(t, T.lluvia))} />
        <Texto x={420} y={1420} size={34} color="#3A2A1A" op={aparece(t, T.cubierta) * (1 - aparece(t, T.lluvia))}>
          esperan años con una cubierta dura
        </Texto>
        <Texto x={540} y={1440} size={38} color="#1A4A1A" op={aparece(t, T.momento)}>
          ¡es el momento!
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.momento} x={540} y={1000} tam={80} color="#4AC04A" />
    </>
  );
};

// D. En pocas semanas, más de 200 especies brotan y pintan el desierto; luego se secan y vuelven a esperar
export const Florece: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.brotan, T.rosa + 0.5], [0.05, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.doscientas, T.cada2], [1, 1.06])}>
        <Desierto t={t} k={k} secas={aparece(t, T.secan)} />
        <Cifra x={540} y={760} texto="+200" sub="especies" op={aparece(t, T.doscientas)} w={420} />
        <Texto x={540} y={1460} size={34} color={C.white} op={aparece(t, T.esperar2)}>
          sueltan semillas y vuelven a esperar
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.morado} x={540} y={1100} n={30} colores={COLORES} semilla="flores" />
    </>
  );
};

// E. ¿Cada cuánto? Cada cinco a siete años, cuando El Niño trae lluvias
export const Cada: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cada2, T.eso], [1, 1.05])}>
        <Desierto t={t} k={0.6} />
        <Cifra x={540} y={760} texto="5-7" sub="años" op={aparece(t, T.cinco)} w={400} />
        <Tarjeta x={240} y={1240} w={600} h={110} op={aparece(t, T.nino)}>
          <Texto x={540} y={1312} size={42} color={C.cyan}>
            lluvias de El Niño
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.cinco} x={540} y={760} r={260} color={C.yellow} />
    </>
  );
};

// F. Cierre: por eso hay flores en el desierto más seco (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
