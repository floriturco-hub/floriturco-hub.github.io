import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/ronroneo/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Herbst et al., Current Biology 2023 (Universidad de Viena): ronroneo autosostenido por almohadillas en los pliegues vocales.
export const T = {
  gato: 0.98, // gato
  motorcito: 2.11, // motorcito
  acaricias: 3.49, // acaricias
  grave: 4.66, // grave
  pequeno: 7.05, // pequeño
  final: 8.00, // final
  viena: 9.71, // Viena
  anos: 10.84, // años
  musculos: 12.87, // músculos
  tambor: 15.49, // tambor
  problema: 17.09, // problema
  veinte: 20.07, // veinte
  segundo: 21.60, // segundo
  diminuta: 23.64, // diminuta
  viena2: 24.73, // Viena
  y2023: 25.67, // 2023
  aire: 28.07, // aire
  solas: 30.51, // solas
  almohadillas: 32.76, // almohadillas
  pesadas: 34.04, // pesadas
  lento: 35.05, // lento
  asi: 35.89, // Así
  fin: 37.31, // FIN
};

const GATO = "#E8A060";

const Gato: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly vib?: number; readonly op?: number }> = ({ x, y, s = 1, t, vib = 1, op = 1 }) => (
  <g transform={`translate(${x + vib * 2 * Math.sin(t * 50)} ${y}) scale(${s})`} opacity={op}>
    <path d="M 160 40 Q 260 20 240 -60" stroke={GATO} strokeWidth={30} fill="none" strokeLinecap="round" />
    <ellipse cx={0} cy={0} rx={190} ry={100} fill={GATO} />
    {[-80, 0, 80].map((dx) => (
      <path key={dx} d={`M ${dx - 20} -90 q 20 30 40 0`} stroke="#C8783A" strokeWidth={10} fill="none" />
    ))}
    <circle cx={-170} cy={-30} r={80} fill={GATO} />
    <path d="M -230 -90 L -220 -150 L -180 -105 Z M -150 -105 L -110 -150 L -110 -90 Z" fill={GATO} />
    <path d="M -210 -40 q 14 8 28 0 M -160 -40 q 14 8 28 0" stroke="#3A2A1A" strokeWidth={6} fill="none" />
    <path d="M -180 -10 L -170 0 L -160 -10" stroke="#C85A5A" strokeWidth={5} fill="none" />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M ${-30 + i * 10} -130 q ${30 + i * 20} -20 ${60 + i * 40} 0`} stroke={C.yellow} strokeWidth={5} fill="none" opacity={vib * (0.5 + 0.5 * Math.sin(t * 8 - i))} transform={`translate(0 ${-i * 30})`} />
    ))}
  </g>
);

const OndaGrave: React.FC<{ readonly y: number; readonly t: number; readonly f?: number; readonly op?: number; readonly color?: string }> = ({ y, t, f = 0.35, op = 1, color = C.yellow }) => {
  const pts = new Array(70).fill(0).map((_, i) => `${180 + i * 10},${y + 50 * Math.sin(i * f - t * 6)}`);
  return <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth={8} opacity={op} />;
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Gato x={560} y={1100} s={1.4} t={t} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo ronronea un gato?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.motorcito], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={GATO} />
    </>
  );
};

// B. Ese motorcito al acariciarlo es tan grave que parece imposible para un animal tan pequeño + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.motorcito, T.viena], [1, 1.05])}>
      <Gato x={560} y={1130} s={1.2} t={t} vib={aparece(t, T.acaricias)} />
      <g opacity={aparece(t, T.acaricias)} transform={`translate(${520 + 80 * Math.sin(t * 2)} 970)`}>
        <rect x={-70} y={-40} width={140} height={80} rx={30} fill="#E8C4A0" />
      </g>
      <OndaGrave y={780} t={t} op={aparece(t, T.grave)} />
      <Texto x={540} y={1370} size={34} color={C.white} op={aparece(t, T.pequeno)}>
        tan grave… y tan pequeño
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.viena} texto="lo que descubrieron en Viena: al final" />
    </Lienzo>
  );
};

// C. Se creía que contraía los músculos de la garganta a cada instante, como un tambor
export const Teoria: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const golpe = Math.abs(Math.sin(t * 10));
  return (
    <Lienzo zoom={interpolate(t, [T.viena, T.problema], [1, 1.05])}>
      <Texto x={540} y={680} size={34} color={C.grey} op={aparece(t, T.anos)}>
        durante años se creyó…
      </Texto>
      <g opacity={aparece(t, T.musculos)} transform="translate(540 980)">
        <path d={`M -160 -120 Q ${-120 + 20 * golpe} 0 -160 120 M 160 -120 Q ${120 - 20 * golpe} 0 160 120`} stroke={C.red} strokeWidth={30} fill="none" strokeLinecap="round" />
        <Texto x={0} y={190} size={30} color={C.red}>
          músculos de la garganta
        </Texto>
      </g>
      <g opacity={aparece(t, T.tambor)} transform="translate(540 1330)">
        <ellipse cx={0} cy={-40} rx={120} ry={30} fill="#E8D8B8" />
        <rect x={-120} y={-40} width={240} height={90} fill="#A84A3A" />
        <line x1={-80} y1={-140 + 20 * golpe} x2={-30} y2={-60} stroke="#8A6A4A" strokeWidth={10} />
      </g>
    </Lienzo>
  );
};

// D. El problema: un sonido muy grave (20-30 vibraciones por segundo) en una garganta diminuta
export const Problema: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.problema, T.viena2], [1, 1.05])}>
        <Texto x={540} y={680} size={36} color={C.orange} op={aparece(t, T.problema)}>
          un problema…
        </Texto>
        <OndaGrave y={880} t={t} op={aparece(t, T.veinte)} />
        <Cifra x={540} y={1080} texto="20-30" sub="vibraciones por segundo" op={aparece(t, T.veinte - 0.2)} w={520} />
        <g opacity={aparece(t, T.diminuta)}>
          <circle cx={540} cy={1340} r={40} fill="none" stroke={GATO} strokeWidth={10} />
          <Texto x={760} y={1350} size={30} color={GATO}>
            garganta diminuta
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.diminuta} x={540} y={1340} tam={60} color={GATO} />
    </>
  );
};

// E. 2023, Viena: pasaron aire por laringes de gato y ronronearon solas
export const Viena: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.viena2, T.almohadillas], [1, 1.05])}>
        <Cifra x={540} y={720} texto="2023" sub="Viena" op={aparece(t, T.y2023 - 0.2)} w={340} />
        <g opacity={aparece(t, T.aire - 0.2)} transform="translate(540 1040)">
          <rect x={-60} y={-120} width={120} height={240} rx={40} fill="#E8B0B0" />
          <ellipse cx={0} cy={0} rx={40} ry={14} fill="#7A2A3A" />
        </g>
        {[0, 1, 2].map((i) => (
          <Flecha key={i} x1={540 - 40 + i * 40} y1={1300} x2={540 - 40 + i * 40} y2={1180} color="#BFE8FF" grosor={6} op={aparece(t, T.aire)} />
        ))}
        <OndaGrave y={1380} t={t} op={aparece(t, T.solas)} />
        <Texto x={540} y={880} size={34} color={C.yellow} op={aparece(t, T.solas)}>
          ¡ronronearon solas!
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.solas} x={540} y={1040} r={200} color={C.yellow} />
    </>
  );
};

// F. Sus cuerdas vocales tienen almohadillas que las hacen pesadas y vibrar lento
export const Almohadillas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const vib = Math.sin(t * 8) * aparece(t, T.lento);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.almohadillas, T.asi], [1, 1.06])}>
        <Tarjeta x={240} y={600} w={600} h={110} op={aparece(t, T.almohadillas - 0.1)}>
          <Texto x={540} y={670} size={46} color={C.yellow}>
            almohadillas
          </Texto>
        </Tarjeta>
        <ellipse cx={540} cy={1020} rx={240} ry={200} fill="#7A2A3A" />
        <path d={`M 440 860 Q ${500 - 40 * vib} 1020 440 1180 L 360 1180 L 360 860 Z`} fill="#F0B8C0" />
        <path d={`M 640 860 Q ${580 + 40 * vib} 1020 640 1180 L 720 1180 L 720 860 Z`} fill="#F0B8C0" />
        <ellipse cx={470 - 20 * vib} cy={1020} rx={34} ry={60} fill={C.yellow} opacity={aparece(t, T.almohadillas)} />
        <ellipse cx={610 + 20 * vib} cy={1020} rx={34} ry={60} fill={C.yellow} opacity={aparece(t, T.almohadillas)} />
        <Texto x={540} y={1300} size={34} color={C.white} op={aparece(t, T.pesadas)}>
          más pesadas…
        </Texto>
        <Texto x={540} y={1370} size={36} color={C.yellow} op={aparece(t, T.lento)}>
          …vibran lento: ¡grave!
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.almohadillas} x={540} y={1020} tam={80} color={C.yellow} />
    </>
  );
};

// G. Cierre: así ronronea un gato (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
