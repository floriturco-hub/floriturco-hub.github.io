import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/dejavu/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Hipótesis de familiaridad por semejanza de configuración (Cleary et al., escenas virtuales).
export const T = {
  momento: 0.98, // momento
  lugar: 2.15, // lugar
  estuviste: 3.85, // estuviste
  paso: 5.89, // pasó
  final: 6.76, // final
  deja: 9.74, // déjà
  frances: 10.69, // francés
  dos: 12.95, // dos
  ideas: 15.64, // ideas
  parece: 18.33, // parece
  olvidaste: 19.93, // olvidaste
  memoria: 20.87, // memoria
  encontrar: 23.13, // encontrar
  familiaridad: 25.82, // familiaridad
  jovenes: 27.42, // jóvenes
  cansado: 28.51, // cansado
  laboratorio2: 29.60, // laboratorio
  virtual: 31.56, // virtual
  distribucion: 32.44, // distribución
  objetos: 35.02, // objetos
  asi: 35.67, // Así
  fin: 38.11, // FIN
};

const MORADO = "#8A5CC8";

// Escena: misma distribución (alto a la izquierda, ventana al centro, bajo a la derecha); v cambia los objetos
const Cuarto: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly v?: 0 | 1; readonly op?: number; readonly tono?: string }> = ({ x, y, s = 1, v = 0, op = 1, tono = "#2A2448" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <rect x={-300} y={-240} width={600} height={480} rx={20} fill={tono} stroke="#5A5288" strokeWidth={6} />
    <rect x={-300} y={150} width={600} height={90} fill="#3A3060" />
    {v === 0 ? (
      <>
        <rect x={-250} y={-170} width={110} height={320} rx={10} fill="#8A6A4A" />
        <rect x={-70} y={-170} width={140} height={120} rx={8} fill="#6AC8FF" opacity={0.7} />
        <path d="M 170 150 L 160 60 L 240 60 L 230 150 Z" fill="#C88A5A" />
        <circle cx={200} cy={30} r={50} fill="#3DD68C" />
      </>
    ) : (
      <>
        <rect x={-250} y={-170} width={110} height={320} rx={50} fill="#C8A040" />
        <circle cx={0} cy={-110} r={70} fill={C.yellow} opacity={0.8} />
        <rect x={150} y={50} width={100} height={100} rx={10} fill="#E8414F" />
      </>
    )}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Cuarto x={540 + 16 * Math.sin(t * 2)} y={1000} op={0.35} tono="#3A2A5A" />
    <Cuarto x={540} y={1000} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿ya viviste este momento?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.lugar], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={MORADO} />
    </>
  );
};

// B. Entras a un lugar nuevo y sientes que ya estuviste ahí + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.lugar, T.deja], [1, 1.05])}>
        <Cuarto x={540} y={1000} />
        <Persona x={540} y={1230} s={0.9} op={aparece(t, T.lugar)} />
        <Cuarto x={540 + 20 * Math.sin(t * 3)} y={1000 - 10} op={0.4 * aparece(t, T.estuviste)} tono="#5A3A8A" />
        <Texto x={540} y={1360} size={40} color="#C8A8FF" op={aparece(t, T.paso)}>
          «esto ya pasó…»
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.deja} texto="cómo lo provocan en un laboratorio: al final" />
      </Lienzo>
      <Onda t={t} d={T.estuviste} x={540} y={1000} r={320} color={MORADO} />
    </>
  );
};

// C. Déjà vu: en francés, ya visto; le ha pasado a 2 de cada 3 personas
export const Nombre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.deja, T.ideas], [1, 1.05])}>
      <Tarjeta x={240} y={620} w={600} h={120} op={aparece(t, T.deja - 0.1)}>
        <Texto x={540} y={700} size={60} color="#C8A8FF">
          déjà vu
        </Texto>
      </Tarjeta>
      <Texto x={540} y={820} size={40} color={C.white} op={aparece(t, T.frances)}>
        = «ya visto»
      </Texto>
      {[0, 1, 2].map((i) => (
        <Persona key={i} x={300 + i * 240} y={1220} s={1} color={i < 2 ? "#8A5CC8" : "#3B3466"} op={aparece(t, T.dos + i * 0.1)} />
      ))}
      <Texto x={540} y={1400} size={44} color={C.yellow} op={aparece(t, T.dos + 0.3)}>
        2 de cada 3 personas
      </Texto>
    </Lienzo>
  );
};

// D. La escena se parece a algo que viviste y olvidaste: la memoria reconoce el parecido, sin el recuerdo
export const Parecido: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ideas, T.jovenes], [1, 1.05])}>
        <Cuarto x={300} y={820} s={0.6} v={0} />
        <Texto x={300} y={1010} size={30} color={C.white}>
          ahora
        </Texto>
        <Cuarto x={780} y={820} s={0.6} v={1} op={aparece(t, T.parece) * (1 - 0.7 * aparece(t, T.olvidaste))} tono="#3A2A5A" />
        <Texto x={780} y={1010} size={30} color={C.grey} op={aparece(t, T.parece)}>
          algo que olvidaste
        </Texto>
        <g opacity={aparece(t, T.memoria)}>
          <rect x={200} y={1090} width={680} height={120} rx={26} fill={C.card} stroke="#C8A8FF" strokeWidth={4} />
          <Texto x={540} y={1165} size={36} color="#C8A8FF">
            memoria: «me suena…»
          </Texto>
        </g>
        <Texto x={540} y={1290} size={34} color={C.grey} op={aparece(t, T.encontrar)}>
          pero no encuentra el recuerdo
        </Texto>
        <Texto x={540} y={1380} size={40} color={C.yellow} op={aparece(t, T.familiaridad)}>
          solo queda la familiaridad
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.familiaridad} x={540} y={1150} tam={70} color="#C8A8FF" />
    </>
  );
};

// E. Más común en jóvenes y cuando estás cansado
export const Jovenes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.jovenes, T.laboratorio2], [1, 1.05])}>
      <Persona x={330} y={1150} s={1.1} color="#5A8AC8" op={aparece(t, T.jovenes - 0.1)} />
      <Texto x={330} y={1330} size={34} color={C.cyan} op={aparece(t, T.jovenes)}>
        jóvenes
      </Texto>
      <g opacity={aparece(t, T.cansado)} transform="translate(760 1000)">
        <rect x={-110} y={-60} width={220} height={120} rx={16} fill="none" stroke={C.white} strokeWidth={8} />
        <rect x={110} y={-25} width={20} height={50} rx={4} fill={C.white} />
        <rect x={-96} y={-46} width={50} height={92} rx={8} fill={C.red} opacity={0.5 + 0.5 * Math.sin(t * 6)} />
        <Texto x={0} y={140} size={34} color={C.red}>
          cansancio
        </Texto>
      </g>
    </Lienzo>
  );
};

// F. En el laboratorio: una escena virtual con la misma distribución que otra, pero con otros objetos
export const Lab: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.laboratorio2, T.asi], [1, 1.05])}>
        <Texto x={540} y={650} size={38} color={C.white} op={aparece(t, T.virtual)}>
          escenas virtuales
        </Texto>
        <Cuarto x={540} y={870} s={0.6} v={1} op={aparece(t, T.virtual)} />
        <Cuarto x={540} y={1240} s={0.6} v={0} op={aparece(t, T.objetos - 0.3)} />
        <g opacity={aparece(t, T.distribucion)}>
          {[-150, 0, 150].map((dx, i) => (
            <line key={i} x1={540 + dx} y1={960} x2={540 + dx} y2={1150} stroke={C.yellow} strokeWidth={4} strokeDasharray="10 10" />
          ))}
        </g>
        <Texto x={540} y={1440} size={34} color={C.yellow} op={aparece(t, T.objetos)}>
          misma distribución, otros objetos
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.objetos} x={540} y={1240} tam={70} color={C.yellow} />
    </>
  );
};

// G. Cierre: así se siente que ya viviste este momento (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
