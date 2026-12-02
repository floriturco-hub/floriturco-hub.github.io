import { interpolate, random } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cruz, Persona, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/ventilador/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Convección forzada y evaporación del sudor; mito coreano de la «muerte por ventilador».
export const T = {
  ventilador: 0.62, // ventilador
  corea: 2.69, // Corea
  miedo: 4.51, // miedo
  final: 6.25, // final
  enfria: 8.98, // enfría
  motor: 10.84, // motor
  moverlo: 13.38, // moverlo
  piel: 15.09, // piel
  caliente: 16.95, // caliente
  arrastra: 19.13, // arrastra
  sudor: 21.82, // sudor
  refresca: 23.49, // refresca
  peligro: 26.40, // peligro
  resecarte: 27.96, // resecarte
  polvo: 30.91, // polvo
  corea2: 32.29, // Corea
  cerrado: 35.93, // cerrado
  matarte: 36.98, // matarte
  pruebas: 38.18, // pruebas
  dormir2: 38.91, // Dormir
  fin: 41.16, // FIN
};

const Ventilador: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly op?: number }> = ({ x, y, s = 1, t, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <rect x={-14} y={100} width={28} height={200} fill="#8C88A8" />
    <ellipse cx={0} cy={300} rx={100} ry={24} fill="#8C88A8" />
    <circle cx={0} cy={0} r={130} fill="none" stroke="#C8C4D8" strokeWidth={8} />
    <g transform={`rotate(${t * 900})`}>
      {[0, 1, 2].map((i) => (
        <ellipse key={i} cx={0} cy={-62} rx={34} ry={62} fill="#6AC8FF" opacity={0.8} transform={`rotate(${i * 120})`} />
      ))}
    </g>
    <circle cx={0} cy={0} r={22} fill="#5A5A6C" />
  </g>
);

const Viento: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly op?: number; readonly dir?: number }> = ({ x, y, t, op = 1, dir = 1 }) => (
  <g opacity={op}>
    {[0, 1, 2].map((i) => {
      const u = (t * 1.2 + i / 3) % 1;
      return <path key={i} d={`M ${x + dir * u * 300} ${y - 60 + i * 60} q ${dir * 40} -20 ${dir * 80} 0 q ${dir * 40} 20 ${dir * 80} 0`} stroke="#BFE8FF" strokeWidth={6} fill="none" opacity={1 - u} />;
    })}
  </g>
);

const Cama: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-200} y={0} width={400} height={80} rx={14} fill="#8A6A4A" />
    <rect x={-190} y={-40} width={110} height={50} rx={20} fill="#F0ECE0" />
    <rect x={-90} y={-30} width={280} height={40} rx={14} fill="#5A7AC8" />
    <circle cx={-130} cy={-60} r={36} fill="#E8B48E" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Ventilador x={260} y={950} s={0.9} t={t} />
    <Viento x={400} y={1000} t={t} />
    <Cama x={720} y={1150} />
    <Texto x={880} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿dormir con ventilador es peligroso?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.corea], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#6AC8FF" />
    </>
  );
};

// B. En Corea del Sur muchos crecieron con un miedo particular + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.corea, T.enfria], [1, 1.05])}>
      <Tarjeta x={240} y={640} w={600} h={110} op={aparece(t, T.corea - 0.1)}>
        <Texto x={540} y={710} size={46} color={C.white}>
          Corea del Sur
        </Texto>
      </Tarjeta>
      <Ventilador x={540} y={1050} s={1} t={t} />
      <Texto x={540} y={880} size={80} color={C.red} op={aparece(t, T.miedo) * (0.6 + 0.4 * Math.sin(t * 6))}>
        !
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.enfria} texto="cuál era ese miedo: al final" />
    </Lienzo>
  );
};

// C. No enfría el aire (su motor lo calienta un poco): lo mueve
export const Aire: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.enfria, T.piel], [1, 1.05])}>
      <Ventilador x={300} y={950} s={0.9} t={t} />
      <g opacity={aparece(t, T.enfria)} transform="translate(780 960)">
        <rect x={-30} y={-200} width={60} height={320} rx={30} fill="#2A2448" stroke={C.white} strokeWidth={5} />
        <circle cx={0} cy={150} r={50} fill={C.red} />
        <rect x={-14} y={-60 - 20 * aparece(t, T.motor)} width={28} height={200 + 20 * aparece(t, T.motor)} fill={C.red} />
        <Texto x={0} y={260} size={30} color={C.white}>
          no lo enfría
        </Texto>
      </g>
      <Texto x={300} y={1340} size={30} color={C.orange} op={aparece(t, T.motor)}>
        el motor calienta un poquito
      </Texto>
      <Viento x={420} y={950} t={t} op={aparece(t, T.moverlo)} />
      <Texto x={540} y={700} size={40} color="#BFE8FF" op={aparece(t, T.moverlo)}>
        solo lo mueve
      </Texto>
    </Lienzo>
  );
};

// D. Sobre la piel hay una capa de aire caliente y húmedo: el ventilador la arrastra y el sudor se evapora
export const Capa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const arrastra = aparece(t, T.arrastra);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.piel, T.peligro], [1, 1.05])}>
        <rect x={140} y={1080} width={800} height={260} fill="#E8B48E" />
        <rect x={140} y={1020 + 30 * arrastra} width={800} height={60 - 30 * arrastra} fill={C.orange} opacity={0.5 * aparece(t, T.caliente) * (1 - 0.7 * arrastra)} />
        <Texto x={540} y={980} size={30} color={C.orange} op={aparece(t, T.caliente) * (1 - arrastra)}>
          capa de aire caliente y húmedo
        </Texto>
        <Viento x={140} y={900} t={t} op={arrastra} />
        {new Array(6).fill(0).map((_, i) => {
          const u = (t * 0.8 + random(`s${i}`)) % 1;
          return <circle key={i} cx={220 + i * 130} cy={1070 - u * 160 * aparece(t, T.sudor)} r={12 * (1 - u * aparece(t, T.sudor))} fill="#6AC8FF" opacity={aparece(t, T.sudor - 0.4)} />;
        })}
        <Texto x={540} y={720} size={36} color="#BFE8FF" op={arrastra}>
          la arrastra: aire nuevo
        </Texto>
        <Texto x={540} y={1430} size={36} color={C.cyan} op={aparece(t, T.refresca)}>
          el sudor se evapora y te refresca
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.refresca} x={540} y={1060} tam={70} color={C.cyan} />
    </>
  );
};

// E. No tiene peligro; a lo mucho reseca ojos, nariz o garganta y mueve el polvo
export const Molestias: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.peligro, T.corea2], [1, 1.05])}>
      <Visto x={540} y={720} s={56} op={aparece(t, T.peligro)} />
      <Texto x={540} y={860} size={40} color="#3DFFA6" op={aparece(t, T.peligro)}>
        sin peligro
      </Texto>
      {["ojos", "nariz", "garganta"].map((txt, i) => (
        <g key={txt} opacity={aparece(t, T.resecarte + i * 0.2)}>
          <rect x={150 + i * 270} y={980} width={240} height={90} rx={22} fill={C.card} stroke={C.yellow} strokeWidth={4} />
          <Texto x={270 + i * 270} y={1038} size={32} color={C.yellow}>
            {txt}
          </Texto>
        </g>
      ))}
      <Texto x={540} y={1160} size={30} color={C.grey} op={aparece(t, T.resecarte)}>
        a lo mucho, se resecan
      </Texto>
      <g opacity={aparece(t, T.polvo)}>
        {new Array(16).fill(0).map((_, i) => (
          <circle key={i} cx={200 + random(`p${i}`) * 680 + 30 * Math.sin(t * 2 + i)} cy={1260 + random(`py${i}`) * 140} r={6} fill="#C8B898" />
        ))}
        <Texto x={540} y={1450} size={30} color="#C8B898">
          y mueve el polvo
        </Texto>
      </g>
    </Lienzo>
  );
};

// F. El miedo coreano: con el ventilador en un cuarto cerrado podías morir. No hay pruebas
export const Mito: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.corea2, T.dormir2], [1, 1.06])}>
        <rect x={140} y={640} width={800} height={700} rx={20} fill="#1A1630" stroke="#5A5288" strokeWidth={8} opacity={aparece(t, T.cerrado - 0.2)} />
        <rect x={180} y={700} width={140} height={280} rx={8} fill="#3A3460" opacity={aparece(t, T.cerrado - 0.2)} />
        <Ventilador x={340} y={1050} s={0.6} t={t} />
        <Persona x={720} y={1240} s={0.9} />
        <Texto x={540} y={600} size={36} color={C.red} op={aparece(t, T.matarte)}>
          «en un cuarto cerrado, te mata»
        </Texto>
        <Cruz x={540} y={990} s={130} op={aparece(t, T.pruebas)} />
        <Texto x={540} y={1430} size={40} color={C.yellow} op={aparece(t, T.pruebas)}>
          no hay pruebas
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.pruebas} x={540} y={990} r={260} color={C.yellow} />
    </>
  );
};

// G. Cierre: dormir con ventilador no es peligroso (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.dormir2, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
