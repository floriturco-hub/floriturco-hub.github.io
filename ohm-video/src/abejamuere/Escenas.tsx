import { interpolate, random } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/abejamuere/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Autotomía del aguijón de la obrera de Apis mellifera; feromona de alarma (acetato de isoamilo, olor a plátano).
export const T = {
  picarte: 0.80, // picarte
  aguijon: 3.09, // aguijón
  muere: 5.53, // muere
  final: 6.62, // final
  obrera: 10.40, // obrera
  puas: 11.13, // púas
  arpon: 12.11, // arpón
  elastica: 13.67, // elástica
  traban: 15.71, // traban
  irse: 17.02, // irse
  arranca: 19.05, // arranca
  veneno: 21.09, // veneno
  muere2: 23.64, // muere
  bombeando: 25.27, // bombeando
  alarma: 27.67, // alarma
  platano: 28.73, // plátano
  avispas: 31.20, // avispas
  liso: 32.47, // liso
  insectos: 37.02, // insectos
  caparazon: 37.96, // caparazón
  eso: 40.29, // eso
  fin: 41.82, // FIN
};

const AMAR = "#F0C030";
const PIEL = "#E8B48E";

const Abeja: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly r?: number; readonly t: number; readonly aguijon?: number; readonly roto?: number; readonly op?: number; readonly avispa?: boolean }> = ({ x, y, s = 1, r = 0, t, aguijon = 1, roto = 0, op = 1, avispa = false }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={op}>
    <ellipse cx={-20} cy={-70} rx={50} ry={22} fill="#BFE8FF" opacity={0.7} transform={`rotate(${-20 + 15 * Math.sin(t * 30)} -20 -50)`} />
    <ellipse cx={30} cy={-70} rx={50} ry={22} fill="#BFE8FF" opacity={0.7} transform={`rotate(${20 - 15 * Math.sin(t * 30)} 30 -50)`} />
    <ellipse cx={60} cy={0} rx={80 - 20 * roto} ry={50} fill={AMAR} />
    {[0, 1, 2].map((i) => (
      <rect key={i} x={20 + i * 34 - 20 * roto} y={-48} width={16} height={96} fill="#2A2A2A" />
    ))}
    <circle cx={-40} cy={0} r={34} fill={avispa ? AMAR : "#5A4A2A"} />
    <circle cx={-80} cy={-10} r={30} fill="#2A2A2A" />
    <path d={`M ${140 - 20 * roto} 0 L ${180 - 20 * roto} 0`} stroke="#2A2A2A" strokeWidth={8} opacity={aguijon} />
  </g>
);

// Aguijón ampliado con púas (liso = sin púas)
const Aguijon: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly liso?: boolean; readonly op?: number }> = ({ x, y, s = 1, liso = false, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M -300 -14 L 300 0 L -300 14 Z" fill="#3A3A3A" />
    {!liso
      ? new Array(8).fill(0).map((_, i) => <path key={i} d={`M ${-200 + i * 60} ${-12 + i * 1.4} l -30 -24 l 6 22 Z M ${-200 + i * 60} ${12 - i * 1.4} l -30 24 l 6 -22 Z`} fill="#3A3A3A" />)
      : null}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Abeja x={500} y={1000 + 20 * Math.sin(t * 2)} s={2} t={t} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué muere al picarte?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.aguijon], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={AMAR} />
    </>
  );
};

// B. Te pica, el aguijón se queda clavado y ella muere + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sale = interpolate(t, [T.aguijon + 0.4, T.muere], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.aguijon, T.obrera], [1, 1.05])}>
      <rect x={-60} y={1180} width={1200} height={340} fill={PIEL} />
      <path d="M 540 1180 L 580 1180" stroke="#2A2A2A" strokeWidth={8} opacity={aparece(t, T.aguijon + 0.3)} />
      <Abeja x={380 - 100 * sale} y={1180 - 80 + 300 * sale * sale} s={1.1} r={20 + 90 * sale} t={t} aguijon={1 - aparece(t, T.aguijon + 0.3)} op={1 - 0.5 * aparece(t, T.muere)} />
      <BucleAbierto t={t} d={T.final} hasta={T.obrera} texto="a quién pica sin morir: al final" />
    </Lienzo>
  );
};

// C. El aguijón de la obrera tiene púas como un arpón; en la piel elástica de un mamífero, se traban
export const Puas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.obrera, T.irse], [1, 1.05])}>
        <Aguijon x={540} y={900} s={1.4} op={aparece(t, T.puas - 0.2)} />
        <Texto x={540} y={760} size={36} color={C.white} op={aparece(t, T.puas)}>
          púas, como un arpón
        </Texto>
        <rect x={140} y={1120} width={800} height={300} fill={PIEL} opacity={aparece(t, T.elastica)} />
        <path d={`M 140 1120 Q 540 ${1120 + 40 * aparece(t, T.traban)} 940 1120`} stroke="#C8906A" strokeWidth={10} fill="none" opacity={aparece(t, T.elastica)} />
        <Aguijon x={540} y={1200} s={0.6} op={aparece(t, T.traban)} />
        <Texto x={540} y={1380} size={32} color="#5A3A20" op={aparece(t, T.traban)}>
          en la piel elástica, se traban
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.traban} x={540} y={1200} tam={60} color={C.yellow} />
    </>
  );
};

// D. Al irse, se arranca parte del abdomen: bolsa de veneno, músculos y nervios. Por eso muere
export const Arranca: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const tira = interpolate(t, [T.irse, T.arranca + 0.5], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.irse, T.bombeando], [1, 1.05])}>
        <rect x={-60} y={1180} width={1200} height={340} fill={PIEL} />
        <Abeja x={360 - 160 * tira} y={1080 - 80 * tira} s={1.2} t={t} aguijon={0} roto={tira} />
        <g opacity={aparece(t, T.arranca)}>
          <line x1={580} y1={1060} x2={600} y2={1200} stroke="#2A2A2A" strokeWidth={8} />
          <ellipse cx={580} cy={1050} rx={26} ry={20} fill="#C8E870" />
          <path d="M 560 1060 q -20 20 -10 40 M 600 1060 q 20 20 10 40" stroke="#E89AA0" strokeWidth={6} fill="none" />
        </g>
        <Texto x={540} y={700} size={32} color={C.white} op={aparece(t, T.veneno)}>
          bolsa de veneno, músculos y nervios
        </Texto>
        <Texto x={540} y={1440} size={38} color={C.red} op={aparece(t, T.muere2)}>
          por eso muere
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.arranca} x={580} y={1080} r={140} color={C.red} />
    </>
  );
};

// E. El aguijón sigue bombeando veneno y suelta un olor de alarma, como a plátano, que atrae a otras abejas
export const Alarma: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.bombeando, T.avispas], [1, 1.05])}>
      <rect x={-60} y={1180} width={1200} height={340} fill={PIEL} />
      <g transform="translate(540 1100)">
        <line x1={0} y1={0} x2={10} y2={100} stroke="#2A2A2A" strokeWidth={8} />
        <ellipse cx={0} cy={-10} rx={30 * (1 + 0.15 * Math.sin(t * 8))} ry={24} fill="#C8E870" />
      </g>
      {[0, 1, 2].map((i) => {
        const u = (t * 0.6 + i / 3) % 1;
        return <path key={i} d={`M ${480 + i * 60} ${1060 - u * 260} q 20 -20 0 -40 q -20 -20 0 -40`} stroke={AMAR} strokeWidth={6} fill="none" opacity={(1 - u) * aparece(t, T.alarma)} />;
      })}
      <g opacity={aparece(t, T.platano)} transform="translate(820 760) rotate(-20)">
        <path d="M -80 0 Q 0 60 80 0 Q 0 30 -80 0 Z" fill={AMAR} />
      </g>
      {[0, 1].map((i) => (
        <Abeja key={i} x={interpolate(t, [T.platano, T.avispas], [i ? 1100 : -100, i ? 760 : 300], clamp)} y={800 + i * 80} s={0.6} t={t} op={aparece(t, T.platano + 0.3)} />
      ))}
      <Texto x={540} y={680} size={32} color={C.white} op={aparece(t, T.alarma)}>
        olor de alarma
      </Texto>
    </Lienzo>
  );
};

// F. Las avispas tienen el aguijón liso y pueden picar varias veces
export const Avispa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.avispas, T.insectos], [1, 1.05])}>
      <Tarjeta x={340} y={600} w={400} h={100} op={aparece(t, T.avispas - 0.1)}>
        <Texto x={540} y={665} size={44} color={AMAR}>
          avispas
        </Texto>
      </Tarjeta>
      <Abeja x={460} y={900} s={1.3} t={t} avispa />
      <Aguijon x={540} y={1180} s={1} liso op={aparece(t, T.liso)} />
      <Texto x={540} y={1300} size={34} color={C.white} op={aparece(t, T.liso)}>
        aguijón liso: pica varias veces
      </Texto>
    </Lienzo>
  );
};

// G. A otros insectos los pica sin morir: su caparazón duro no atrapa las púas
export const Insectos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.insectos, T.eso], [1, 1.06])}>
        <g opacity={aparece(t, T.insectos)} transform="translate(560 1080)">
          <ellipse cx={0} cy={0} rx={220} ry={150} fill="#3A6A3A" />
          <line x1={0} y1={-150} x2={0} y2={150} stroke="#2A4A2A" strokeWidth={8} />
          <circle cx={-230} cy={0} r={60} fill="#2A4A2A" />
          {[-120, 0, 120].map((dx) => (
            <path key={dx} d={`M ${dx} 140 l -30 70 M ${dx} -140 l -30 -70`} stroke="#2A4A2A" strokeWidth={10} />
          ))}
        </g>
        <Abeja x={340} y={800} s={0.8} t={t} r={30} />
        <Visto x={840} y={820} s={46} op={aparece(t, T.caparazon)} />
        <Texto x={540} y={1360} size={32} color={C.white} op={aparece(t, T.caparazon)}>
          caparazón duro: las púas no se traban
        </Texto>
        <Texto x={540} y={680} size={34} color="#3DFFA6" op={aparece(t, T.insectos)}>
          a otros insectos, sin morir
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.caparazon} x={840} y={820} tam={60} color="#3DFFA6" />
    </>
  );
};

// H. Cierre: por eso muere al picarte (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
      <g opacity={0}>
        <circle cx={random("z") * 0} cy={0} r={1} />
      </g>
    </Lienzo>
  );
};
