import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha, Medidor } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/venusdia/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Venus: rotación sidérea 243 días (retrógrada), órbita 225 días.
export const T = {
  anos: 1.16, // años
  venus: 2.25, // Venus
  imposible: 3.75, // imposible
  final: 5.05, // final
  dia: 7.34, // día
  girar: 9.24, // girar
  ano: 10.91, // año
  venus2: 13.49, // Venus
  veinticinco: 14.91, // veinticinco
  despacio: 19.56, // despacio
  cuarenta: 21.38, // cuarenta
  decir: 22.76, // decir
  reves: 26.69, // revés
  choque: 31.05, // choque
  atmosfera: 33.89, // atmósfera
  sol3: 36.58, // sol
  oeste: 39.96, // oeste
  este: 41.31, // este
  asi: 42.07, // Así
  fin: 44.36, // FIN
};

const VENUS = "#E8C87A";

const Venus: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly giro?: number; readonly op?: number }> = ({ x, y, r, giro = 0, op = 1 }) => (
  <g opacity={op}>
    <circle cx={x} cy={y} r={r} fill={VENUS} />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M ${x - r * 0.9} ${y - r * 0.4 + i * r * 0.4} Q ${x} ${y - r * 0.5 + i * r * 0.4 + 10 * Math.sin(giro + i)} ${x + r * 0.9} ${y - r * 0.4 + i * r * 0.4}`} stroke="#C8A85A" strokeWidth={r * 0.08} fill="none" />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill="#05050F" />
    <circle cx={160} cy={760} r={90} fill={C.yellow} opacity={0.9} />
    <Venus x={600} y={1050} r={260} giro={t} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿días más largos que años?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.venus], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={VENUS} />
    </>
  );
};

// B. En Venus pasa algo que parece imposible + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.venus, T.dia], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#05050F" />
      <Venus x={540} y={1030} r={260} giro={t} />
      <Texto x={540} y={1400} size={38} color={VENUS} op={aparece(t, T.imposible)}>
        algo que parece imposible
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.dia} texto="por dónde sale el sol allá: al final" />
    </Lienzo>
  );
};

// C. Día: girar sobre sí mismo. Año: dar la vuelta al Sol
export const Definicion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const orb = t * 0.8;
  return (
    <Lienzo zoom={interpolate(t, [T.dia, T.venus2], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#05050F" />
      <circle cx={540} cy={1080} r={80} fill={C.yellow} />
      <ellipse cx={540} cy={1080} rx={360} ry={200} fill="none" stroke={C.grey} strokeWidth={3} strokeDasharray="10 10" opacity={aparece(t, T.ano)} />
      <Venus x={540 + 360 * Math.cos(orb)} y={1080 + 200 * Math.sin(orb)} r={50} giro={t * 3} />
      <g opacity={aparece(t, T.girar)}>
        <Texto x={300} y={720} size={34} color={VENUS}>
          día: girar sobre sí mismo
        </Texto>
      </g>
      <Texto x={780} y={800} size={34} color={C.white} op={aparece(t, T.ano)}>
        año: una vuelta al Sol
      </Texto>
    </Lienzo>
  );
};

// D. Venus tarda 225 días en dar la vuelta al Sol, pero 243 en girar: su día dura más que su año
export const Numeros: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.venus2, T.reves], [1, 1.05])}>
        <Medidor x={200} y={860} w={680} valor={(225 / 260) * aparece(t, T.veinticinco)} color={C.cyan} etiqueta="año: 225 días" op={aparece(t, T.venus2)} />
        <Medidor x={200} y={1020} w={680} valor={(243 / 260) * aparece(t, T.cuarenta)} color={VENUS} etiqueta="día: 243 días" op={aparece(t, T.despacio)} />
        <Texto x={540} y={720} size={34} color={C.white} op={aparece(t, T.despacio)}>
          gira despacísimo
        </Texto>
        <Cifra x={540} y={1300} texto="día > año" op={aparece(t, T.decir)} w={460} />
      </Lienzo>
      <Destello t={t} d={T.decir} x={540} y={1280} tam={80} color={VENUS} />
    </>
  );
};

// E. Gira al revés que casi todos los planetas: quizá por un choque gigante o por su atmósfera espesísima
export const Reves: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.reves, T.sol3], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#05050F" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <circle cx={240 + i * 300} cy={820} r={70} fill={["#6AA8E8", VENUS, "#E8704A"][i]} />
          <path d={`M ${190 + i * 300} 720 A 80 30 0 0 ${i === 1 ? 0 : 1} ${290 + i * 300} 720`} stroke={i === 1 ? C.red : C.white} strokeWidth={6} fill="none" opacity={aparece(t, T.reves)} />
          <path d={i === 1 ? `M ${190 + i * 300} 720 l 16 -12 m -16 12 l 18 8` : `M ${290 + i * 300} 720 l -16 -12 m 16 12 l -18 8`} stroke={i === 1 ? C.red : C.white} strokeWidth={6} opacity={aparece(t, T.reves)} />
        </g>
      ))}
      <Texto x={540} y={960} size={34} color={C.red} op={aparece(t, T.reves)}>
        Venus gira al revés
      </Texto>
      <g opacity={aparece(t, T.choque)} transform="translate(300 1220)">
        <circle cx={0} cy={0} r={70} fill={VENUS} />
        <circle cx={-110} cy={-90} r={30} fill="#8C88A8" />
        <Flecha x1={-90} y1={-70} x2={-50} y2={-40} color={C.orange} grosor={6} />
        <Texto x={0} y={140} size={28} color={C.white}>
          ¿un choque?
        </Texto>
      </g>
      <g opacity={aparece(t, T.atmosfera)} transform="translate(780 1220)">
        <circle cx={0} cy={0} r={110} fill="#F8E0A0" opacity={0.4} />
        <circle cx={0} cy={0} r={70} fill={VENUS} />
        <Texto x={0} y={140} size={28} color={C.white}>
          ¿su atmósfera?
        </Texto>
      </g>
    </Lienzo>
  );
};

// F. Como gira al revés, en Venus el sol sale por el oeste y se pone por el este
export const Oeste: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sube = interpolate(t, [T.oeste - 0.3, T.este + 0.5], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.sol3, T.asi], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={760} fill="#C8803A" opacity={0.6} />
        <rect x={-60} y={1240} width={1200} height={280} fill="#8A5A2A" />
        <circle cx={160 + 760 * sube} cy={1240 - 480 * Math.sin(sube * Math.PI)} r={70} fill={C.yellow} />
        <Texto x={120} y={1320} size={40} color={C.white} op={aparece(t, T.oeste)}>
          O
        </Texto>
        <Texto x={960} y={1320} size={40} color={C.white} op={aparece(t, T.este)}>
          E
        </Texto>
        <Texto x={540} y={1440} size={34} color={C.yellow} op={aparece(t, T.oeste)}>
          sale por el oeste
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.oeste} x={160} y={1240} r={140} color={C.yellow} />
    </>
  );
};

// G. Cierre: así son los días más largos que años (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
