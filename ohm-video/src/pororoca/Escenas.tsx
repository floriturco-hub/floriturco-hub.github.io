import { interpolate } from "remotion";
import { Destello, Onda, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pororoca/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Macareo del Amazonas; récord de Picuruta Salazar (2003): 12,5 km en 37 minutos.
export const T = {
  ola: 0.29, // ola
  amazonas: 2.18, // Amazonas
  pared: 4.29, // pared
  reves: 6.54, // revés
  final: 8.11, // final
  pororoca: 11.27, // pororoca
  tupi: 12.54, // tupí
  estruendo: 13.96, // estruendo
  desembocadura: 15.27, // desembocadura
  luna: 17.49, // luna
  nueva: 18.47, // nueva
  atlantico: 19.78, // Atlántico
  fuerza: 22.98, // fuerza
  empuja: 24.80, // empuja
  tres: 27.93, // tres
  adentro: 31.05, // adentro
  surfistas: 32.18, // surfistas
  y2003: 33.24, // 2003
  doce: 35.56, // doce
  minutos: 37.89, // minutos
  asi: 38.80, // Así
  fin: 40.66, // FIN
};

const RIO = "#8A6A3A";
const MAR = "#2A6AA8";

// Río de lado con la pared de agua en x
const RioOla: React.FC<{ readonly x: number; readonly alto?: number; readonly t: number; readonly surf?: number }> = ({ x, alto = 1, t, surf = 0 }) => (
  <g>
    <rect x={-60} y={1100} width={1200} height={420} fill={RIO} opacity={0.85} />
    <path d={`M ${x - 220} 1100 Q ${x - 60} 1100 ${x} ${1100 - 160 * alto} Q ${x + 40} ${1100 - 170 * alto} ${x + 60} ${1100 - 120 * alto} L ${x + 60} 1520 L ${x - 220} 1520 Z`} fill="#6A5A3A" />
    <path d={`M ${x - 10} ${1100 - 160 * alto} Q ${x + 30} ${1100 - 190 * alto} ${x + 70} ${1100 - 130 * alto}`} stroke="#FFFFFF" strokeWidth={14} fill="none" strokeLinecap="round" />
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={x + 20 + i * 20} cy={1100 - 150 * alto + 10 * Math.sin(t * 6 + i)} r={10} fill="#FFFFFF" opacity={0.7} />
    ))}
    <g opacity={surf} transform={`translate(${x - 40} ${1100 - 170 * alto})`}>
      <ellipse cx={0} cy={0} rx={60} ry={10} fill={C.yellow} />
      <circle cx={0} cy={-80} r={16} fill="#E8B48E" />
      <path d="M 0 -64 L 0 -20 M 0 -50 L -30 -30 M 0 -50 L 30 -60 M 0 -20 L -18 0 M 0 -20 L 18 0" stroke="#2A2448" strokeWidth={8} strokeLinecap="round" />
    </g>
    <path d="M -60 1100 L 1140 1100" stroke="#3A2A1A" strokeWidth={0} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <RioOla x={700 - ((t * 40) % 200)} t={t} />
    <Texto x={880} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿una ola que sube el río?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.amazonas], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#FFFFFF" />
    </>
  );
};

// B. En el Amazonas, una pared de agua avanza río arriba, al revés de la corriente + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const x = interpolate(t, [T.pared, T.pororoca], [900, 400], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.amazonas, T.pororoca], [1, 1.05])}>
      <RioOla x={x} t={t} />
      <Flecha x1={200} y1={1300} x2={420} y2={1300} color="#C8B898" op={aparece(t, T.amazonas)} />
      <Texto x={310} y={1380} size={28} color="#C8B898" op={aparece(t, T.amazonas)}>
        corriente del río
      </Texto>
      <Flecha x1={900} y1={860} x2={620} y2={860} color={C.yellow} op={aparece(t, T.reves)} />
      <Texto x={760} y={800} size={30} color={C.yellow} op={aparece(t, T.reves)}>
        ¡al revés!
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.pororoca} texto="cuántos kilómetros la han surfeado: al final" />
    </Lienzo>
  );
};

// C. Se llama pororoca: en tupí, gran estruendo
export const Nombre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pororoca, T.desembocadura], [1, 1.05])}>
        <Tarjeta x={240} y={640} w={600} h={120} op={aparece(t, T.pororoca - 0.1)}>
          <Texto x={540} y={720} size={56} color={C.yellow}>
            pororoca
          </Texto>
        </Tarjeta>
        <Texto x={540} y={880} size={34} color={C.white} op={aparece(t, T.tupi)}>
          en tupí:
        </Texto>
        <Texto x={540} y={1000} size={56} color={C.orange} op={aparece(t, T.estruendo)}>
          «gran estruendo»
        </Texto>
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={540} cy={1200} r={60 + i * 60 + ((t * 80) % 60)} fill="none" stroke={C.orange} strokeWidth={6} opacity={aparece(t, T.estruendo) * (0.8 - i * 0.25)} />
        ))}
      </Lienzo>
      <Destello t={t} d={T.estruendo} x={540} y={1000} tam={80} color={C.orange} />
    </>
  );
};

// D. En la desembocadura del Amazonas (Brasil), con luna llena o nueva, cuando las mareas del Atlántico son más fuertes
export const Luna: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.desembocadura, T.fuerza], [1, 1.05])}>
      <g opacity={aparece(t, T.desembocadura - 0.2)}>
        <rect x={-60} y={1000} width={1200} height={520} fill="#2A5A3A" />
        <path d="M 600 1520 L 640 1250 Q 700 1100 1140 1050 L 1140 1520 Z" fill={MAR} />
        <path d="M -60 1260 Q 300 1220 640 1250 L 620 1320 Q 300 1300 -60 1340 Z" fill={RIO} />
        <Texto x={900} y={1400} size={30} color="#BFE8FF">
          Atlántico
        </Texto>
        <Texto x={260} y={1220} size={30} color="#E8D8A8">
          Amazonas
        </Texto>
      </g>
      <g opacity={aparece(t, T.luna)}>
        <circle cx={330} cy={760} r={70} fill="#F4EBC8" />
        <Texto x={330} y={880} size={28} color={C.white}>
          llena
        </Texto>
      </g>
      <g opacity={aparece(t, T.nueva)}>
        <circle cx={750} cy={760} r={70} fill="#2A2440" stroke="#8C88A8" strokeWidth={4} />
        <Texto x={750} y={880} size={28} color={C.white}>
          nueva
        </Texto>
      </g>
      <Flecha x1={1060} y1={1150} x2={720} y2={1270} color={C.cyan} grosor={10} op={aparece(t, T.atlantico)} />
    </Lienzo>
  );
};

// E. La marea choca contra el río y lo empuja hacia atrás: una ola de más de 3 m que avanza decenas de km
export const Ola: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const s = sacudida(t, T.empuja, 14);
  const alto = interpolate(t, [T.empuja, T.tres + 0.3], [0.4, 1.4], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.fuerza, T.surfistas], [1, 1.05])} dx={s.dx} dy={s.dy}>
        <RioOla x={interpolate(t, [T.empuja, T.surfistas], [800, 380], clamp)} alto={alto} t={t} />
        <g opacity={aparece(t, T.tres)}>
          <line x1={960} y1={1100} x2={960} y2={1100 - 160 * 1.4} stroke={C.yellow} strokeWidth={6} />
          <Texto x={960} y={1100 - 160 * 1.4 - 30} size={40} color={C.yellow}>
            +3 m
          </Texto>
        </g>
        <Texto x={540} y={700} size={34} color={C.white} op={aparece(t, T.empuja)}>
          la marea empuja al río hacia atrás
        </Texto>
        <Texto x={540} y={1400} size={34} color={C.yellow} op={aparece(t, T.adentro)}>
          decenas de km tierra adentro
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.empuja} x={700} y={1000} r={240} color="#FFFFFF" />
    </>
  );
};

// F. En 2003, un brasileño la surfeó más de 12 km, durante 37 minutos
export const Surf: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.surfistas, T.asi], [1, 1.06])}>
        <RioOla x={600 - 30 * Math.sin(t)} alto={1.1} t={t} surf={aparece(t, T.surfistas)} />
        <Cifra x={300} y={720} texto="2003" op={aparece(t, T.y2003 - 0.2)} w={320} />
        <Cifra x={780} y={720} texto="12 km" sub="37 minutos" op={aparece(t, T.doce - 0.2)} w={380} />
      </Lienzo>
      <Destello t={t} d={T.doce} x={780} y={700} tam={80} color={C.yellow} />
    </>
  );
};

// G. Cierre: así es la ola que sube el río (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
