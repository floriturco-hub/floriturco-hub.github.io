import { interpolate } from "remotion";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/papel42/narracion.wav (voz x1,12 y pausas recortadas), sacados con Whisper.
// La franja y 230-330 queda libre para los subtítulos.
export const T = {
  pudieras: 2.30, // pudieras
  grosor: 5.58, // grosor
  luna: 7.08, // luna
  final: 7.66, // final
  record: 8.48, // record
  hoja: 9.36, // hoja
  milimetro: 10.88, // milimetro
  doblez: 11.58, // doblez
  capas: 13.46, // capas
  dobleces: 15.70, // dobleces
  centimetros: 17.36, // centimetros
  supera: 18.28, // supera
  espacio: 22.66, // espacio
  distancia: 27.02, // distancia
  gasta: 29.02, // gasta
  estudiante: 31.54, // estudiante
  tira: 34.72, // tira
  kilometro: 36.04, // kilometro
  porEso: 36.64, // por
  fin: 39.12, // FIN
};

const PAPEL = "#F4F0E6";
const LUNA = "#D8D4CC";

const Torre: React.FC<{ readonly t: number; readonly alto: number }> = ({ t, alto }) => (
  <g>
    <path d="M -100 1600 Q 540 1340 1180 1600 Z" fill="#2A6AC8" />
    <circle cx={780} cy={700} r={110} fill={LUNA} />
    {[[-30, -20, 18], [30, 30, 12], [-10, 50, 9]].map(([dx, dy, r], k) => (
      <circle key={k} cx={780 + dx} cy={700 + dy} r={r} fill="#B8B4AC" />
    ))}
    <rect x={500} y={1420 - 720 * alto} width={40} height={720 * alto} fill={PAPEL} />
    {new Array(Math.floor(30 * alto)).fill(0).map((_, k) => (
      <line key={k} x1={500} y1={1420 - k * 24} x2={540} y2={1420 - k * 24} stroke="#C8C0B0" strokeWidth={2} />
    ))}
    {[0, 1, 2].map((k) => (
      <circle key={k} cx={(k * 311 + 90) % 1080} cy={640 + k * 90} r={3} fill="#FFFFFF" opacity={0.5 + 0.5 * Math.sin(t * 2 + k)} />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Torre t={t} alto={1} />
    <Texto x={300} y={620} size={130} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿doblar un papel 42 veces?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.pudieras], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. 42 dobleces: su grosor llegaría más allá de la Luna + bucle
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const alto = interpolate(t, [T.grosor, T.luna + 0.4], [0.05, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.pudieras, T.hoja], [1, 1.04])}>
      <Torre t={t} alto={alto} />
      <Texto x={300} y={1000} size={40} color={C.yellow} op={aparece(t, T.luna)}>
        ¡hasta la Luna!
      </Texto>
      <g opacity={aparece(t, T.final)}>
        <Texto x={540} y={470} color={C.white} size={34}>
          el récord real: al final
        </Texto>
        <rect x={290} y={495} width={500} height={16} rx={8} fill="#2A2440" />
        <rect x={290} y={495} width={500 * interpolate(t, [T.final, T.hoja], [0, 1], clamp)} height={16} rx={8} fill={C.yellow} />
      </g>
    </Lienzo>
  );
};

// C. Una hoja mide 0,1 mm; cada doblez duplica el grosor: 2, 4, 8 capas
export const Duplica: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const n = t < T.doblez ? 0 : Math.min(3, Math.floor((t - T.doblez) / 0.7) + 1);
  const capas = Math.pow(2, n);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.hoja, T.dobleces], [1, 1.04])}>
        <g transform="translate(540 1100)">
          {new Array(capas).fill(0).map((_, k) => (
            <rect key={k} x={-300 / Math.sqrt(capas)} y={-k * 34} width={600 / Math.sqrt(capas)} height={28} rx={4} fill={PAPEL} stroke="#C8C0B0" strokeWidth={2} />
          ))}
        </g>
        <Texto x={540} y={640} size={42} color={C.white} op={aparece(t, T.hoja)}>
          una hoja: 0,1 mm
        </Texto>
        <Texto x={540} y={1300} size={64} color={C.yellow} op={aparece(t, T.doblez)}>
          {`${capas} capas`}
        </Texto>
        <Texto x={540} y={1400} size={34} color={C.white} op={aparece(t, T.doblez)}>
          cada doblez duplica el grosor
        </Texto>
      </Lienzo>
      <Flash t={t} d={T.doblez} color={C.yellow} />
    </>
  );
};

// D. 10 dobleces: 10 cm; 20: 100 m; 30: 100 km (el espacio); 42: más de 400.000 km, más que la distancia a la Luna
export const Crece: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const pasos = [
    { k: T.dobleces, n: "10", v: "10 cm", d: "como un celular" },
    { k: T.supera, n: "20", v: "100 m", d: "un edificio de 30 pisos" },
    { k: T.espacio, n: "30", v: "100 km", d: "¡el espacio!" },
    { k: T.distancia, n: "42", v: "440.000 km", d: "más lejos que la Luna" },
  ];
  const i = pasos.filter((p) => t >= p.k).length - 1;
  const p = pasos[Math.max(0, i)];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.dobleces, T.gasta], [1, 1.04])}>
        <rect x={180} y={700} width={40} height={760} rx={20} fill="#2A2440" />
        <rect x={180} y={1460 - 190 * (i + 1)} width={40} height={190 * (i + 1)} rx={20} fill={C.yellow} />
        {pasos.map((q, k) => (
          <g key={k} opacity={t >= q.k ? 1 : 0.25}>
            <circle cx={200} cy={1460 - 190 * (k + 1)} r={18} fill={t >= q.k ? C.yellow : "#5A6070"} />
            <Texto x={290} y={1472 - 190 * (k + 1)} size={34} color={C.white}>
              {q.n}
            </Texto>
          </g>
        ))}
        <Texto x={650} y={960} size={86} color={C.yellow}>
          {p.v}
        </Texto>
        <Texto x={650} y={1060} size={38} color={C.white}>
          {p.d}
        </Texto>
        <Texto x={650} y={1160} size={30} color={C.grey}>
          {`${p.n} dobleces`}
        </Texto>
      </Lienzo>
      <Flash t={t} d={T.espacio} color={C.cyan} />
    </>
  );
};

// E. Cada doblez gasta el doble de papel. 2002: Britney Gallivan lo dobló 12 veces con una tira de más de 1 km
export const Record: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const est = aparece(t, T.estudiante);
  const mitades = Math.min(5, Math.floor(Math.max(0, t - T.gasta) / 0.35));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.gasta, T.porEso], [1, 1.04])}>
        <g opacity={1 - est}>
          {new Array(mitades + 1).fill(0).map((_, k) => {
            const w = 640 / Math.pow(2, k / 2);
            return <rect key={k} x={540 - w / 2} y={860 + k * 90} width={w} height={60} rx={6} fill={PAPEL} opacity={1 - k * 0.12} />;
          })}
          <Texto x={540} y={720} size={40} color={C.orange}>
            cada doblez gasta el doble de papel
          </Texto>
        </g>
        <g opacity={est}>
          <Texto x={540} y={640} size={40} color={C.white}>
            2002 · Britney Gallivan
          </Texto>
          <path d={`M 80 1150 Q 300 ${1050 + 40 * Math.sin(t * 2)} 540 1150 T 1000 1150`} stroke={PAPEL} strokeWidth={30} fill="none" opacity={aparece(t, T.tira)} />
          <Texto x={540} y={1260} size={34} color={C.white} op={aparece(t, T.kilometro)}>
            una tira de más de 1 km
          </Texto>
          <Texto x={540} y={960} size={110} color={C.yellow}>
            12
          </Texto>
          <Texto x={540} y={1020} size={34} color={C.yellow}>
            dobleces: el récord
          </Texto>
        </g>
      </Lienzo>
      <Flash t={t} d={T.estudiante} color={C.yellow} />
    </>
  );
};

// F. Cierre: vuelve a la imagen del inicio (bucle)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [T.fin, T.fin + 0.4], [1, 0], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.porEso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={q} />
    </Lienzo>
  );
};
