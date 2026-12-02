import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Burbuja, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/unasmuerto/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Mito: tras la muerte la piel se deshidrata y se retrae; uñas y pelo no crecen.
export const T = {
  unas: 0.26, // uñas
  dicen: 2.14, // Dicen
  pelo: 4.84, // pelo
  final: 7.02, // final
  barba: 8.94, // barba
  raiz: 12.04, // raíz
  dividirse: 12.86, // dividirse
  energia: 14.56, // energía
  sangre: 16.50, // sangre
  corazon: 17.60, // corazón
  acaba: 19.42, // acaba
  agua: 23.44, // agua
  seca: 24.72, // seca
  retrae: 25.32, // retrae
  encogerse: 26.32, // encogerse
  expuestas: 29.42, // expuestas
  largas: 30.88, // largas
  barba2: 32.00, // barba
  cara: 34.82, // cara
  pelo2: 36.52, // pelo
  unas2: 37.34, // uñas
  fin: 39.02, // FIN
};

const PIEL = "#E8B48E";
const UNA = "#F4D8D0";

// Dedo visto desde arriba; ret = cuánto se retrae la piel (0..1)
const Dedo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly ret?: number; readonly op?: number }> = ({ x, y, s = 1, ret = 0, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M -110 400 L -110 -120 Q -110 -260 0 -260 Q 110 -260 110 -120 L 110 400 Z" fill={PIEL} />
    <path d="M -80 -60 L -80 -170 Q -80 -235 0 -235 Q 80 -235 80 -170 L 80 -60 Z" fill={UNA} stroke="#D8B0A8" strokeWidth={4} />
    <path d={`M -82 ${-60 + 50 * ret} Q 0 ${-90 + 50 * ret} 82 ${-60 + 50 * ret} L 110 ${-40 + 50 * ret} L 110 400 L -110 400 L -110 ${-40 + 50 * ret} Z`} fill={PIEL} />
    <path d={`M -82 ${-60 + 50 * ret} Q 0 ${-90 + 50 * ret} 82 ${-60 + 50 * ret}`} stroke="#C8906A" strokeWidth={6} fill="none" />
  </g>
);

const Inicio: React.FC<{ readonly q: number }> = ({ q }) => (
  <>
    <Dedo x={540} y={1050} s={1.1} />
    <Texto x={840} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿las uñas crecen tras morir?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.dicen], [1.12, 1])}>
        <Inicio q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={UNA} />
    </>
  );
};

// B. Dicen que uñas y pelo siguen creciendo + bucle abierto (la barba)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.dicen, T.raiz], [1, 1.05])}>
      <Dedo x={330} y={1150} s={0.75} />
      <Burbuja x={700} y={820} r={190} op={aparece(t, T.dicen)}>
        <Texto x={700} y={800} size={32} color={C.white}>
          «uñas y pelo
        </Texto>
        <Texto x={700} y={850} size={32} color={C.white} op={aparece(t, T.pelo)}>
          siguen creciendo»
        </Texto>
      </Burbuja>
      <BucleAbierto t={t} d={T.final} hasta={T.raiz} texto="por qué parece que crece la barba: al final" />
    </Lienzo>
  );
};

// C. Para crecer, las células de la raíz se dividen: necesitan energía y oxígeno de la sangre
export const Raiz: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const div = interpolate(t, [T.dividirse, T.dividirse + 0.8], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.raiz, T.corazon], [1, 1.05])}>
        <rect x={140} y={760} width={800} height={500} rx={40} fill={PIEL} />
        <rect x={180} y={820} width={620} height={70} rx={20} fill={UNA} />
        <Texto x={490} y={730} size={34} color={C.white} op={aparece(t, T.raiz)}>
          raíz de la uña
        </Texto>
        {[0, 1, 2].map((i) => (
          <g key={i} opacity={aparece(t, T.raiz)}>
            <circle cx={820 - 40 * div} cy={860 + (i - 1) * 60 - 18 * div} r={24} fill="#F8E0D8" stroke="#C88A80" strokeWidth={4} />
            <circle cx={820 + 40 * div} cy={860 + (i - 1) * 60 + 18 * div} r={24} fill="#F8E0D8" stroke="#C88A80" strokeWidth={4} opacity={div} />
          </g>
        ))}
        <path d="M 160 1150 Q 500 1100 900 1160" stroke={C.red} strokeWidth={26} fill="none" opacity={aparece(t, T.sangre - 0.2)} />
        <Flecha x1={760} y1={1110} x2={820} y2={960} color={C.yellow} op={aparece(t, T.energia)} />
        <Texto x={540} y={1360} size={34} color={C.yellow} op={aparece(t, T.energia)}>
          energía + oxígeno
        </Texto>
        <Texto x={540} y={1420} size={32} color="#FF8A8A" op={aparece(t, T.sangre)}>
          llegan con la sangre
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.dividirse} x={820} y={860} tam={60} color={C.yellow} />
    </>
  );
};

// D. Cuando el corazón se detiene, todo eso se acaba en poco tiempo
export const Corazon: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const plano = interpolate(t, [T.corazon + 0.3, T.acaba], [0, 1], clamp);
  const pts = new Array(40).fill(0).map((_, i) => {
    const x = 160 + i * 20;
    const k = i % 10;
    const amp = (1 - plano) * (k === 4 ? -120 : k === 5 ? 90 : 0);
    return `${x},${1150 + amp}`;
  });
  return (
    <Lienzo zoom={interpolate(t, [T.corazon, T.agua], [1, 1.04])}>
      <path d="M 540 900 C 540 860 470 780 420 820 C 360 870 400 940 540 1010 C 680 940 720 870 660 820 C 610 780 540 860 540 900 Z" fill={C.red} opacity={0.4 + 0.6 * (1 - plano)} transform={`translate(0 -160)`} />
      <polyline points={pts.join(" ")} fill="none" stroke="#3DFFA6" strokeWidth={8} opacity={aparece(t, T.corazon)} />
      <Texto x={540} y={1380} size={40} color={C.white} op={aparece(t, T.acaba)}>
        sin sangre, no hay crecimiento
      </Texto>
    </Lienzo>
  );
};

// E. El cuerpo pierde agua: la piel se seca y se retrae; las uñas quedan expuestas y parecen más largas
export const Piel: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ret = interpolate(t, [T.retrae, T.expuestas], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.agua, T.barba2], [1, 1.05])}>
        <Dedo x={540} y={1080} s={1.05} ret={ret} />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M ${340 + i * 200} ${700 + ((t * 80 + i * 40) % 120)} q -14 24 0 34 q 14 -10 0 -34 z`} fill="#6AC8FF" opacity={aparece(t, T.agua) * (1 - aparece(t, T.retrae))} />
        ))}
        <Texto x={540} y={680} size={36} color={C.white} op={aparece(t, T.seca)}>
          la piel se seca y se retrae
        </Texto>
        <g opacity={aparece(t, T.largas)}>
          <line x1={760} y1={830} x2={760} y2={1050 + 52 * ret} stroke={C.yellow} strokeWidth={6} />
          <Texto x={860} y={960} size={32} color={C.yellow}>
            parece
          </Texto>
          <Texto x={860} y={1000} size={32} color={C.yellow}>
            más larga
          </Texto>
        </g>
      </Lienzo>
      <Onda t={t} d={T.expuestas} x={540} y={900} r={200} color={C.yellow} />
    </>
  );
};

// F. Con la barba pasa lo mismo: la piel de la cara se retrae y deja ver más pelo
export const Barba: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ret = interpolate(t, [T.cara, T.pelo2 + 0.4], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.barba2, T.unas2], [1, 1.05])}>
      <path d="M 260 700 Q 260 1250 540 1300 Q 820 1250 820 700 Z" fill={PIEL} />
      {new Array(40).fill(0).map((_, i) => {
        const x = 320 + (i % 10) * 50;
        const y = 1020 + Math.floor(i / 10) * 55;
        return <line key={i} x1={x} y1={y} x2={x + 4} y2={y - 12 - 16 * ret} stroke="#3A2A20" strokeWidth={6} strokeLinecap="round" />;
      })}
      <path d="M 430 960 Q 540 1000 650 960" stroke="#B05A4A" strokeWidth={14} fill="none" strokeLinecap="round" />
      <Texto x={540} y={1440} size={36} color={C.white} op={aparece(t, T.pelo2)}>
        se ve más pelo, no crece
      </Texto>
    </Lienzo>
  );
};

// G. Cierre: las uñas no crecen tras morir (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.unas2, T.fin + 0.5], [1, 1.12])}>
      <Inicio q={0} />
    </Lienzo>
  );
};
