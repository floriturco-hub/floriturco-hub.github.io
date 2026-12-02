import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/estacioncae/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Estación Espacial Internacional: ~420 t, ~400 km, ~28.000 km/h.
export const T = {
  espacial: 1.06, // Espacial
  pesa: 2.02, // Pesa
  toneladas: 3.06, // toneladas
  kilometros: 5.68, // kilómetros
  final: 7.38, // final
  gravedad: 10.06, // gravedad
  fuerte: 11.00, // fuerte
  cayendo: 15.88, // cayendo
  truco: 17.80, // truco
  lado: 18.86, // lado
  curva: 21.84, // curva
  nunca: 23.26, // nunca
  astronautas: 25.12, // astronautas
  flotan: 25.62, // flotan
  aire: 28.96, // aire
  motores: 31.26, // motores
  velocidad2: 32.96, // velocidad
  hora: 35.68, // hora
  eso: 36.30, // eso
  fin: 37.94, // FIN
};

const Estacion: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-30} y={-30} width={60} height={60} fill="#E9EEF5" />
    <rect x={-220} y={-20} width={170} height={40} fill="#3A6AA8" />
    <rect x={50} y={-20} width={170} height={40} fill="#3A6AA8" />
    <rect x={-8} y={-90} width={16} height={180} fill="#C8CED8" />
    {[-180, -120, 90, 150].map((dx) => (
      <line key={dx} x1={dx} y1={-20} x2={dx} y2={20} stroke="#1A3A6A" strokeWidth={3} />
    ))}
  </g>
);

const Tierra: React.FC<{ readonly cx?: number; readonly cy?: number; readonly r?: number }> = ({ cx = 540, cy = 1900, r = 900 }) => (
  <g>
    <circle cx={cx} cy={cy} r={r + 30} fill="#6AB8FF" opacity={0.25} />
    <circle cx={cx} cy={cy} r={r} fill="#2F7FE0" />
    <ellipse cx={cx - r * 0.3} cy={cy - r * 0.8} rx={r * 0.3} ry={r * 0.08} fill="#3DBE6A" />
    <ellipse cx={cx + r * 0.35} cy={cy - r * 0.85} rx={r * 0.2} ry={r * 0.06} fill="#3DBE6A" />
  </g>
);

const Estrellas: React.FC = () => (
  <g>
    {new Array(30).fill(0).map((_, i) => (
      <circle key={i} cx={random(`es${i}`) * 1080} cy={580 + random(`et${i}`) * 500} r={2 + random(`eu${i}`) * 2} fill="#FFFFFF" opacity={0.6} />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Estrellas />
    <Tierra />
    <Estacion x={540 + 120 * Math.sin(t * 0.5)} y={800} s={1} r={4 * Math.sin(t)} />
    <Texto x={860} y={700} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué no cae la Estación Espacial?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.pesa], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#6AB8FF" />
    </>
  );
};

// B. Pesa más de 400 toneladas y está a unos 400 km + bucle abierto (a qué velocidad cae)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pesa, T.gravedad], [1, 1.05])}>
        <Estrellas />
        <Tierra />
        <Estacion x={540} y={860} s={0.9} />
        <Cifra x={300} y={700} texto="+400 t" sub="de masa" op={aparece(t, T.toneladas - 0.3)} color={C.yellow} w={320} />
        <g opacity={aparece(t, T.kilometros)}>
          <line x1={800} y1={900} x2={800} y2={1000} stroke={C.cyan} strokeWidth={4} strokeDasharray="10 8" />
          <Texto x={820} y={960} size={40} color={C.cyan} anchor="start">
            400 km
          </Texto>
        </g>
        <BucleAbierto t={t} d={T.final} hasta={T.gravedad} texto="a qué velocidad cae: al final" />
      </Lienzo>
    </>
  );
};

// C. Allí arriba la gravedad es casi el 90 % de la del suelo: la estación sí está cayendo
export const Gravedad: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.fuerte - 0.3, T.fuerte + 0.6], [0, 0.9], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.gravedad, T.cayendo], [1, 1.05])}>
        <Estrellas />
        <Tierra />
        <Estacion x={540} y={860} s={0.9} />
        <rect x={240} y={660} width={600} height={40} rx={20} fill="#2A2640" />
        <rect x={240} y={660} width={600 * k} height={40} rx={20} fill={C.yellow} />
        <Texto x={540} y={640} size={36} color={C.yellow} op={aparece(t, T.gravedad)}>
          {`gravedad: ${Math.round(k * 100)} %`}
        </Texto>
        <Flecha x1={540} y1={940} x2={540} y2={1060} color={C.red} op={aparece(t, T.cayendo - 0.3)} />
      </Lienzo>
    </>
  );
};

// D. Avanza de lado tan rápido que, mientras cae, la Tierra se curva debajo: nunca llega al suelo
export const Curva: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const a = interpolate(t, [T.lado, T.astronautas], [-1.2, 0.6], clamp);
  const R = 560;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cayendo, T.astronautas], [1, 1.05])}>
        <Estrellas />
        <Tierra cx={540} cy={1180} r={340} />
        <circle cx={540} cy={1180} r={R} fill="none" stroke={C.cyan} strokeWidth={4} strokeDasharray="14 12" opacity={aparece(t, T.curva)} />
        <Estacion x={540 + R * Math.sin(a)} y={1180 - R * Math.cos(a)} s={0.4} r={(a * 180) / Math.PI} />
        <Flecha x1={540 + R * Math.sin(a)} y1={1180 - R * Math.cos(a)} x2={540 + R * Math.sin(a) + 140 * Math.cos(a)} y2={1180 - R * Math.cos(a) + 140 * Math.sin(a)} color={C.yellow} op={aparece(t, T.lado)} />
        <Texto x={540} y={1480} size={34} color={C.cyan} op={aparece(t, T.nunca)}>
          cae... pero nunca llega al suelo
        </Texto>
      </Lienzo>
    </>
  );
};

// E. Los astronautas flotan porque caen junto con la estación
export const Flotan: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.astronautas, T.aire], [1, 1.05])}>
        <rect x={140} y={800} width={800} height={480} rx={60} fill="#C8CED8" />
        <rect x={180} y={840} width={720} height={400} rx={40} fill="#3A4050" />
        <g transform={`translate(540 ${1040 + 20 * Math.sin(t * 1.5)}) rotate(${20 * Math.sin(t)})`}>
          <Persona x={0} y={60} s={0.9} color="#E9EEF5" />
        </g>
        <Texto x={540} y={680} size={44} color={C.white} op={aparece(t, T.flotan)}>
          flotan: caen con ella
        </Texto>
      </Lienzo>
    </>
  );
};

// F. Restos de aire la frenan; de vez en cuando encienden motores para subirla
export const Motores: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sube = aparece(t, T.motores);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.aire, T.velocidad2], [1, 1.05])}>
        <Estrellas />
        <Tierra />
        <Estacion x={540} y={900 - 80 * sube} s={0.9} />
        {new Array(10).fill(0).map((_, i) => {
          const u = (t * 0.8 + i / 10) % 1;
          return <circle key={i} cx={900 - u * 300} cy={860 + (i % 3) * 30} r={5} fill="#BFE8FF" opacity={(1 - u) * aparece(t, T.aire)} />;
        })}
        <g opacity={sube}>
          <path d={`M 300 ${900 - 80 * sube} L 220 ${880 - 80 * sube} L 220 ${920 - 80 * sube} Z`} fill={C.orange} filter="url(#brillo)" />
        </g>
        <Texto x={540} y={680} size={38} color={C.white} op={aparece(t, T.aire)}>
          el aire que queda la frena
        </Texto>
        <Texto x={540} y={1160} size={36} color={C.orange} op={aparece(t, T.motores)}>
          motores para subirla
        </Texto>
      </Lienzo>
    </>
  );
};

// G. ¿Su velocidad? Unos 28.000 km/h
export const Velocidad: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.velocidad2, T.eso], [1, 1.06])}>
        <Estrellas />
        <Tierra />
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1={200 - i * 40} y1={860 + (i - 1.5) * 30} x2={420 - i * 40} y2={860 + (i - 1.5) * 30} stroke="#FFFFFF" strokeWidth={6} opacity={0.5 * aparece(t, T.hora - 0.3)} />
        ))}
        <Estacion x={600} y={860} s={0.9} />
        <Cifra x={540} y={720} texto="28.000 km/h" sub="cayendo de lado" op={aparece(t, T.hora - 0.4)} color={C.yellow} w={600} />
      </Lienzo>
      <Destello t={t} d={T.hora} x={820} y={660} tam={90} color={C.yellow} />
      <Particulas t={t} d={T.hora} x={600} y={860} n={24} semilla="ev" velocidad={300} gravedad={0} vida={0.8} duracion={0.3} colores={[C.yellow, "#FFFFFF"]} />
      <Onda t={t} d={T.hora} x={600} y={860} r={260} color={C.yellow} />
    </>
  );
};

// H. Cierre: por eso no cae la Estación Espacial (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
