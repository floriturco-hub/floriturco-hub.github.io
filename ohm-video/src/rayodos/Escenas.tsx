import { interpolate } from "remotion";
import { Destello, Onda, Rayo, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/rayodos/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Edificio genérico (sin dibujar el Empire State).
export const T = {
  veces: 1.34, // veces
  dichos: 2.68, // dichos
  final: 4.28, // final
  siete: 6.00, // siete
  falso: 7.04, // falso
  altos: 8.98, // altos
  conductores: 9.50, // conductores
  lugar: 10.74, // lugar
  empire: 12.62, // Empire
  ano: 15.62, // año
  tormenta: 17.46, // tormenta
  eso: 18.48, // eso
  pararrayos: 19.62, // pararrayos
  barra: 20.74, // barra
  tierra: 22.94, // tierra
  descarga: 23.86, // descarga
  hombre2: 26.10, // hombre
  roy: 26.70, // Roy
  guardabosques: 27.76, // guardabosques
  sobrevivio: 29.30, // sobrevivió
  siete2: 30.00, // siete
  un2: 34.42, // Un
  fin: 36.08, // FIN
};

const Nubes: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    {[0, 1, 2, 3, 4].map((i) => (
      <ellipse key={i} cx={100 + i * 240 + 20 * Math.sin(t * 0.5 + i)} cy={560 + (i % 2) * 30} rx={200} ry={70} fill="#2A2440" />
    ))}
  </g>
);

const Torre: React.FC<{ readonly x: number; readonly base: number; readonly alto: number; readonly ancho?: number }> = ({ x, base, alto, ancho = 120 }) => (
  <g>
    <rect x={x - ancho / 2} y={base - alto} width={ancho} height={alto} fill="#3A3458" />
    <rect x={x - ancho * 0.3} y={base - alto - 80} width={ancho * 0.6} height={80} fill="#3A3458" />
    <rect x={x - 6} y={base - alto - 200} width={12} height={120} fill="#8A90A4" />
    {new Array(Math.floor(alto / 60)).fill(0).map((_, i) => (
      <rect key={i} x={x - ancho / 2 + 14} y={base - alto + 20 + i * 60} width={ancho - 28} height={20} fill="#F8C848" opacity={0.35} />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Nubes t={t} />
    <rect x={-60} y={1400} width={1200} height={120} fill="#1E1A2A" />
    <Torre x={540} base={1400} alto={480} />
    <Rayo t={t % 1.6} d={0.1} x1={500} y1={600} x2={540} y2={720} semilla="i1" />
    <Rayo t={t % 1.6} d={0.7} x1={600} y1={600} x2={540} y2={720} semilla="i2" />
    <Texto x={850} y={900} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿un rayo nunca cae dos veces?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.dichos], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#9FE3FF" />
    </>
  );
};

// B. Uno de los dichos más famosos + bucle abierto (el hombre al que le cayeron siete)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.dichos, T.falso], [1, 1.05])}>
        <Nubes t={t} />
        <Persona x={540} y={1300} s={1.3} color="#5A5478" />
        {new Array(7).fill(0).map((_, i) => (
          <path key={i} d={`M ${300 + i * 80} 820 l -16 40 l 14 0 l -12 40 l 34 -52 l -16 0 l 14 -28 Z`} fill={C.yellow} opacity={aparece(t, T.siete - 0.3 + i * 0.08)} filter="url(#brillo)" />
        ))}
        <BucleAbierto t={t} d={T.final} hasta={T.falso} texto="el hombre al que le cayeron siete: al final" />
      </Lienzo>
    </>
  );
};

// C. Es falso: los rayos buscan puntos altos y conductores; un lugar puede recibir muchos
export const Falso: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.falso, T.empire], [1, 1.05])}>
        <Nubes t={t} />
        <rect x={-60} y={1400} width={1200} height={120} fill="#1E1A2A" />
        <g transform="translate(240 1400)">
          <rect x={-14} y={-160} width={28} height={160} fill="#6A4A2A" />
          <circle cx={0} cy={-210} r={80} fill="#2E6A3A" />
        </g>
        <Torre x={760} base={1400} alto={520} ancho={100} />
        {[0, 1, 2].map((k) => (
          <Rayo key={k} t={t} d={T.altos + k * 0.9} x1={700 + k * 30} y1={600} x2={760} y2={680} semilla={`f${k}`} />
        ))}
        <Texto x={540} y={1480} size={40} color={C.cyan} op={aparece(t, T.altos)}>
          buscan lo alto y conductor
        </Texto>
        <Cruz x={540} y={800} s={80} op={aparece(t, T.falso) * (1 - aparece(t, T.altos))} />
        <Texto x={540} y={940} size={64} color={C.red} op={aparece(t, T.falso) * (1 - aparece(t, T.altos))}>
          FALSO
        </Texto>
      </Lienzo>
    </>
  );
};

// D. El Empire State recibe unos 20 rayos al año, a veces varios en una tormenta
export const Rascacielos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const n = Math.round(interpolate(t, [T.empire, T.ano + 0.6], [0, 20], clamp));
  const ult = Math.floor(t * 1.3);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.empire, T.eso], [1, 1.05])}>
        <Nubes t={t} />
        <rect x={-60} y={1420} width={1200} height={100} fill="#1E1A2A" />
        {[160, 300, 820, 940].map((x, i) => (
          <rect key={x} x={x - 60} y={1420 - 260 - (i % 2) * 80} width={120} height={260 + (i % 2) * 80} fill="#2A2440" />
        ))}
        <Torre x={560} base={1420} alto={620} ancho={170} />
        <Rayo t={t - ult / 1.3} d={0.05} x1={520 + (ult % 3) * 30} y1={600} x2={560} y2={600} semilla={`e${ult % 4}`} />
        <Cifra x={540} y={760} texto={`${n} / año`} op={aparece(t, T.empire)} color={C.yellow} w={420} />
        <Texto x={540} y={1490} size={36} color={C.white} op={aparece(t, T.tormenta)}>
          a veces varios en la misma tormenta
        </Texto>
      </Lienzo>
    </>
  );
};

// E. Pararrayos: barra de metal arriba, conectada a tierra, que guía la descarga
export const Pararrayos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const flujo = interpolate(t, [T.descarga - 0.2, T.descarga + 1], [0, 1], clamp);
  const s = sacudida(t, T.descarga, 8, 0.3);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.eso, T.hombre2], [1, 1.05])} dx={s.dx} dy={s.dy}>
        <Nubes t={t} />
        <rect x={-60} y={1420} width={1200} height={100} fill="#3A2A1A" />
        <rect x={380} y={900} width={320} height={520} fill="#3A3458" />
        <g opacity={aparece(t, T.barra - 0.2)}>
          <rect x={534} y={720} width={12} height={180} fill="#C8CED8" />
          <circle cx={540} cy={716} r={12} fill="#E9EEF5" />
          <path d="M 546 900 L 720 900 L 720 1480" stroke="#C8A060" strokeWidth={8} fill="none" />
          <rect x={690} y={1470} width={60} height={30} fill="#8A7A6A" />
        </g>
        <path d="M 546 900 L 720 900 L 720 1480" stroke="#9FE3FF" strokeWidth={14} fill="none" pathLength={1} strokeDasharray={`${flujo} 1`} filter="url(#brillo)" opacity={flujo > 0 && flujo < 1 ? 1 : 0.4 * (flujo === 1 ? 1 : 0)} />
        <Rayo t={t} d={T.descarga - 0.2} x1={500} y1={600} x2={540} y2={710} semilla="pr" grosor={8} />
        <Texto x={540} y={640} size={44} color={C.white} op={aparece(t, T.pararrayos) * (1 - aparece(t, T.descarga - 0.4))}>
          pararrayos
        </Texto>
        <Texto x={900} y={1380} size={34} color="#C8A060" op={aparece(t, T.tierra)}>
          a tierra
        </Texto>
      </Lienzo>
      <Flash t={t} d={T.descarga - 0.2} color="#9FE3FF" />
    </>
  );
};

// F. Roy Sullivan, guardabosques, sobrevivió a siete rayos entre 1942 y 1977
export const Sullivan: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const n = Math.min(7, Math.floor(interpolate(t, [T.sobrevivio - 0.2, T.siete2 + 0.4], [0, 7.99], clamp)));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.hombre2, T.un2], [1, 1.05])}>
        <Persona x={300} y={1300} s={1.3} color="#5A7A4A" op={aparece(t, T.roy)} />
        <path d="M 200 1070 L 400 1070 L 360 1030 L 240 1030 Z" fill="#7A5A3A" opacity={aparece(t, T.guardabosques)} />
        <Texto x={540} y={640} size={48} color={C.yellow} op={aparece(t, T.roy)}>
          Roy Sullivan
        </Texto>
        <Texto x={540} y={710} size={34} color={C.white} op={aparece(t, T.guardabosques)}>
          guardabosques, Estados Unidos
        </Texto>
        {new Array(n).fill(0).map((_, i) => (
          <path key={i} d={`M ${620 + (i % 4) * 90} ${900 + Math.floor(i / 4) * 140} l -20 50 l 18 0 l -15 50 l 42 -64 l -20 0 l 18 -36 Z`} fill={C.yellow} filter="url(#brillo)" />
        ))}
        <Texto x={760} y={1260} size={60} color={C.yellow} op={aparece(t, T.siete2)}>
          ×7
        </Texto>
        <Texto x={540} y={1440} size={36} color={C.grey} op={aparece(t, T.siete2)}>
          de 1942 a 1977
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.siete2} x={860} y={900} tam={100} color={C.yellow} />
      <Onda t={t} d={T.siete2} x={760} y={1060} r={260} color={C.yellow} />
    </>
  );
};

// G. Cierre: un rayo sí cae dos veces (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.un2, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
