import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cruz, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/lana/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Afieltrado: efecto direccional de fricción por las escamas de la cutícula de la lana.
export const T = {
  sueter: 0.87, // suéter
  caliente: 2.25, // caliente
  muneca: 3.78, // muñeca
  final: 4.80, // final
  oveja: 7.86, // oveja
  escamas: 9.93, // escamas
  tejas: 11.56, // tejas
  lavadora: 14.54, // lavadora
  rozan: 17.45, // rozan
  enganchan: 18.91, // enganchan
  direccion: 21.24, // dirección
  trinquete: 22.11, // trinquete
  volver: 24.80, // volver
  apretando: 26.18, // apretando
  fieltro: 29.96, // fieltro
  recuperarlo2: 31.34, // recuperarlo
  tibia: 33.02, // tibia
  acondicionador: 33.45, // acondicionador
  suaviza: 35.05, // suaviza
  estirarlo: 36.51, // estirarlo
  eso: 38.26, // eso
  fin: 39.71, // FIN
};

const LANA = "#C8506A";

const Sueter: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M -120 -200 Q 0 -150 120 -200 L 260 -120 L 220 20 L 150 0 L 150 220 L -150 220 L -150 0 L -220 20 L -260 -120 Z" fill={LANA} />
    <path d="M -60 -190 Q 0 -140 60 -190" stroke="#A83A54" strokeWidth={14} fill="none" />
    {[0, 1, 2, 3].map((i) => (
      <line key={i} x1={-150} y1={-60 + i * 70} x2={150} y2={-60 + i * 70} stroke="#A83A54" strokeWidth={6} strokeDasharray="12 10" />
    ))}
  </g>
);

// Fibra con escamas; dx desplaza
const Fibra: React.FC<{ readonly x: number; readonly y: number; readonly w?: number; readonly dir?: 1 | -1; readonly suave?: number; readonly op?: number }> = ({ x, y, w = 700, dir = 1, suave = 0, op = 1 }) => (
  <g opacity={op}>
    <rect x={x} y={y - 40} width={w} height={80} rx={40} fill="#E8D8B8" />
    {new Array(Math.floor(w / 60)).fill(0).map((_, i) => {
      const sx = x + 20 + i * 60;
      return <path key={i} d={dir === 1 ? `M ${sx} ${y - 40} Q ${sx + 40 - 20 * suave} ${y} ${sx} ${y + 40}` : `M ${sx + 40} ${y - 40} Q ${sx + 20 * suave} ${y} ${sx + 40} ${y + 40}`} stroke="#B8A078" strokeWidth={6} fill="none" />;
    })}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Sueter x={540} y={1030} s={1.2 - 0.05 * Math.sin(t * 2)} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué se encoge el suéter?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.caliente], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={LANA} />
    </>
  );
};

// B. Lo lavas con agua caliente y sale tamaño muñeca + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const enc = interpolate(t, [T.muneca - 0.4, T.muneca + 0.3], [1, 0.4], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.caliente, T.oveja], [1, 1.05])}>
      <g opacity={aparece(t, T.caliente - 0.2)} transform="translate(300 1000)">
        <rect x={-170} y={-220} width={340} height={440} rx={30} fill="#D8D8E8" />
        <circle cx={0} cy={20} r={120} fill="#3A8AE8" stroke="#8C88A8" strokeWidth={14} />
        <path d={`M -60 ${20 + 30 * Math.sin(t * 8)} q 60 -40 120 0`} stroke="#FFFFFF" strokeWidth={8} fill="none" />
        <Texto x={0} y={-150} size={34} color={C.red}>
          60 °C
        </Texto>
      </g>
      <Sueter x={760} y={1020} s={0.7 * enc} />
      <Texto x={760} y={1300} size={34} color={C.white} op={aparece(t, T.muneca)}>
        ¡tamaño muñeca!
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.oveja} texto="cómo recuperarlo: al final" />
    </Lienzo>
  );
};

// C. La lana es pelo de oveja: cada fibra tiene escamas microscópicas, como tejas
export const Escamas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.oveja, T.lavadora], [1, 1.05])}>
        <g opacity={aparece(t, T.oveja)} transform="translate(540 800)">
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={-100 + i * 50} cy={(i % 2) * 20} r={60} fill="#F4F0E8" />
          ))}
          <ellipse cx={-170} cy={0} rx={40} ry={30} fill="#3A3A44" />
        </g>
        <Fibra x={190} y={1100} op={aparece(t, T.escamas)} />
        <Texto x={540} y={1240} size={34} color="#E8D8B8" op={aparece(t, T.escamas)}>
          escamas microscópicas
        </Texto>
        <Texto x={540} y={1320} size={32} color={C.grey} op={aparece(t, T.tejas)}>
          como tejas en un techo
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.escamas} x={540} y={1100} tam={70} color="#E8D8B8" />
    </>
  );
};

// D. Calor y lavadora: las fibras se ablandan, se rozan y las escamas se enganchan en una sola dirección
export const Roce: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const m = aparece(t, T.rozan) * 30 * Math.sin(t * 6);
  return (
    <Lienzo zoom={interpolate(t, [T.lavadora, T.trinquete], [1, 1.05])}>
      <Fibra x={190 + m} y={940} />
      <Fibra x={190 - m} y={1030} dir={-1} />
      <Texto x={540} y={720} size={34} color={C.white} op={aparece(t, T.lavadora)}>
        calor + movimiento: se rozan
      </Texto>
      <g opacity={aparece(t, T.enganchan)}>
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} cx={300 + i * 150} cy={985} r={16} fill={C.yellow} filter="url(#brillo)" />
        ))}
      </g>
      <Texto x={540} y={1220} size={34} color={C.yellow} op={aparece(t, T.enganchan)}>
        las escamas se enganchan
      </Texto>
      <Flecha x1={340} y1={1340} x2={740} y2={1340} color="#3DFFA6" op={aparece(t, T.direccion)} />
      <Texto x={540} y={1430} size={30} color="#3DFFA6" op={aparece(t, T.direccion)}>
        solo en una dirección
      </Texto>
    </Lienzo>
  );
};

// E. Como un trinquete: avanzan y no vuelven; se aprietan y la tela se vuelve fieltro
export const Trinquete: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const apri = interpolate(t, [T.apretando, T.fieltro + 0.5], [1, 0.55], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.trinquete, T.recuperarlo2], [1, 1.05])}>
        <g opacity={aparece(t, T.trinquete)} transform="translate(540 820)">
          <circle cx={0} cy={0} r={110} fill="none" stroke={C.grey} strokeWidth={10} />
          {new Array(12).fill(0).map((_, i) => (
            <path key={i} d="M 100 0 L 140 -20 L 110 30 Z" fill={C.grey} transform={`rotate(${i * 30 + t * 40})`} />
          ))}
          <Flecha x1={-60} y1={-150} x2={60} y2={-150} color="#3DFFA6" />
          <Cruz x={-160} y={0} s={30} op={aparece(t, T.volver)} />
        </g>
        <g transform={`translate(540 1180) scale(${apri} 1)`}>
          {new Array(10).fill(0).map((_, i) => (
            <line key={i} x1={-300 + i * 66} y1={-90} x2={-300 + i * 66 + 40 * Math.sin(i)} y2={90} stroke={LANA} strokeWidth={22} strokeLinecap="round" />
          ))}
        </g>
        <Texto x={540} y={1360} size={34} color={C.white} op={aparece(t, T.apretando)}>
          se aprietan cada vez más
        </Texto>
        <Texto x={540} y={1430} size={34} color={LANA} op={aparece(t, T.fieltro)}>
          gruesa como fieltro
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.fieltro} x={540} y={1180} r={220} color={LANA} />
    </>
  );
};

// F. Recupéralo: agua tibia con acondicionador suaviza las escamas; estíralo poco a poco
export const Recuperar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const est = interpolate(t, [T.estirarlo, T.estirarlo + 1.2], [0.6, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.recuperarlo2, T.eso], [1, 1.06])}>
        <g opacity={aparece(t, T.tibia)}>
          <path d="M 160 820 L 560 820 L 520 1000 L 200 1000 Z" fill="#6AC8FF" opacity={0.5} />
          <Texto x={360} y={790} size={30} color="#6AC8FF">
            agua tibia
          </Texto>
        </g>
        <g opacity={aparece(t, T.acondicionador)} transform="translate(780 900)">
          <rect x={-60} y={-110} width={120} height={220} rx={24} fill="#F8C8E8" />
          <rect x={-24} y={-150} width={48} height={44} rx={8} fill="#8A5CC8" />
          <Texto x={0} y={170} size={28} color="#F8C8E8">
            acondicionador
          </Texto>
        </g>
        <Fibra x={190} y={1150} suave={aparece(t, T.suaviza)} op={aparece(t, T.suaviza - 0.2) * (1 - aparece(t, T.estirarlo))} />
        <g transform={`translate(540 1180) scale(${est} 1)`} opacity={aparece(t, T.estirarlo)}>
          <Sueter x={0} y={0} s={0.6} />
        </g>
        <Texto x={540} y={1440} size={34} color={C.yellow} op={aparece(t, T.estirarlo)}>
          estíralo poco a poco
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.suaviza} x={540} y={1150} tam={70} color="#F8C8E8" />
    </>
  );
};

// G. Cierre: por eso se encoge el suéter (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
