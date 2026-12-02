import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/olorlluvia/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Petricor: Bear y Thomas (Australia, 1964); aerosoles de gotas: MIT (2015).
export const T = {
  lluvia: 0.96, // lluvia
  llover: 2.28, // llover
  especial: 4.78, // especial
  final: 5.88, // final
  tiburon: 8.30, // tiburón
  petricor: 11.08, // petricor
  australia: 13.46, // Australia
  aceites: 17.04, // aceites
  plantas: 18.06, // plantas
  acumulan: 19.62, // acumulan
  geosmina: 21.78, // geosmina
  bacterias: 23.82, // bacterias
  gota: 25.58, // gota
  burbujitas: 27.56, // burbujitas
  revientan: 28.96, // revientan
  moleculas: 30.82, // moléculas
  nariz2: 32.00, // nariz
  detectas: 32.66, // Detectas
  minusculas: 34.48, // minúsculas
  tiburon2: 37.22, // tiburón
  eso: 38.10, // eso
  fin: 39.42, // FIN
};

const TIERRA = "#8A6A4A";
const AROMA = "#B8E89A";

const Nube: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={200} ry={80} fill="#8A90A4" />
    <circle cx={-90} cy={-40} r={80} fill="#9AA0B4" />
    <circle cx={60} cy={-60} r={100} fill="#9AA0B4" />
  </g>
);

const Lluvia: React.FC<{ readonly t: number; readonly op?: number }> = ({ t, op = 1 }) => (
  <g opacity={op}>
    {new Array(24).fill(0).map((_, i) => {
      const u = (t * 1.2 + random(`ll${i}`)) % 1;
      return <line key={i} x1={220 + random(`lx${i}`) * 640} y1={800 + u * 420} x2={210 + random(`lx${i}`) * 640} y2={840 + u * 420} stroke="#6AB8FF" strokeWidth={5} />;
    })}
  </g>
);

const Aroma: React.FC<{ readonly t: number; readonly op?: number; readonly x?: number }> = ({ t, op = 1, x = 540 }) => (
  <g opacity={op}>
    {[0, 1, 2].map((i) => {
      const u = (t * 0.5 + i / 3) % 1;
      return <path key={i} d={`M ${x - 120 + i * 120} ${1240 - u * 300} q 30 -30 0 -60 q -30 -30 0 -60`} stroke={AROMA} strokeWidth={8} fill="none" opacity={1 - u} />;
    })}
  </g>
);

const Suelo: React.FC = () => <rect x={-60} y={1240} width={1200} height={280} fill={TIERRA} />;

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Nube x={500} y={720} />
    <Lluvia t={t} />
    <Suelo />
    <Aroma t={t} />
    <Texto x={860} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué huele así la lluvia?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.llover], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={AROMA} />
    </>
  );
};

// B. Llueve sobre tierra seca y aparece ese olor + bucle abierto (nariz vs tiburón)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.llover, T.petricor], [1, 1.05])}>
        <Nube x={540} y={720} />
        <Lluvia t={t} op={aparece(t, T.llover)} />
        <Suelo />
        <Aroma t={t} op={aparece(t, T.especial - 0.3)} />
        <BucleAbierto t={t} d={T.final} hasta={T.petricor} texto="tu nariz contra un tiburón: al final" />
      </Lienzo>
    </>
  );
};

// C. El aroma se llama petricor: lo bautizaron dos científicos en Australia en 1964
export const Nombre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.petricor, T.aceites], [1, 1.05])}>
        <Suelo />
        <Aroma t={t} />
        <Tarjeta x={240} y={640} w={600} h={120} op={aparece(t, T.petricor - 0.2)}>
          <Texto x={540} y={718} size={56} color={AROMA}>
            petricor
          </Texto>
        </Tarjeta>
        <Cifra x={540} y={980} texto="1964" sub="Australia" op={aparece(t, T.australia - 0.2)} color={C.yellow} w={360} />
      </Lienzo>
      <Destello t={t} d={T.petricor} x={820} y={650} tam={80} color={AROMA} />
    </>
  );
};

// D. Una parte: aceites que sueltan las plantas en época seca y que se acumulan en la tierra
export const Aceites: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.aceites, T.geosmina], [1, 1.05])}>
        <Suelo />
        {[260, 540, 820].map((x, i) => (
          <g key={x} opacity={aparece(t, T.plantas - 0.2)}>
            <path d={`M ${x} 1240 L ${x} 1060`} stroke="#6A8A3A" strokeWidth={10} />
            <path d={`M ${x} 1100 Q ${x - 70} 1040 ${x - 90} 1080 Q ${x - 50} 1110 ${x} 1100 Z M ${x} 1080 Q ${x + 70} 1020 ${x + 90} 1060 Q ${x + 50} 1090 ${x} 1080 Z`} fill="#7A9A4A" />
            {[0, 1].map((k) => {
              const u = (t * 0.6 + k / 2 + i * 0.2) % 1;
              return <circle key={k} cx={x + (k ? 40 : -40)} cy={1090 + u * 180} r={10} fill={C.yellow} opacity={(1 - u) * aparece(t, T.aceites)} />;
            })}
          </g>
        ))}
        <rect x={-60} y={1240} width={1200} height={30} fill={C.yellow} opacity={0.4 * aparece(t, T.acumulan)} />
        <Texto x={540} y={700} size={40} color={C.yellow} op={aparece(t, T.aceites)}>
          aceites de las plantas
        </Texto>
        <Texto x={540} y={1420} size={36} color="#F8E8A0" op={aparece(t, T.acumulan)}>
          se acumulan en la tierra
        </Texto>
      </Lienzo>
    </>
  );
};

// E. La otra: la geosmina, que fabrican bacterias del suelo
export const Geosmina: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.geosmina, T.gota], [1, 1.05])}>
        <rect x={-60} y={860} width={1200} height={660} fill={TIERRA} />
        {new Array(10).fill(0).map((_, i) => {
          const x = 160 + (i % 5) * 190;
          const y = 1000 + Math.floor(i / 5) * 220;
          return (
            <g key={i} opacity={aparece(t, T.bacterias - 0.2)}>
              <path d={`M ${x - 40} ${y} q 20 -30 40 0 q 20 30 40 0`} stroke="#C8E8A0" strokeWidth={14} fill="none" strokeLinecap="round" />
              <circle cx={x + 50} cy={y - 50 - 20 * ((t + i * 0.3) % 1)} r={10} fill={AROMA} opacity={aparece(t, T.bacterias)} />
            </g>
          );
        })}
        <Tarjeta x={240} y={640} w={600} h={110} op={aparece(t, T.geosmina - 0.2)}>
          <Texto x={540} y={710} size={52} color={AROMA}>
            geosmina
          </Texto>
        </Tarjeta>
        <Texto x={540} y={1460} size={36} color={C.white} op={aparece(t, T.bacterias)}>
          la fabrican bacterias del suelo
        </Texto>
      </Lienzo>
    </>
  );
};

// F. La gota atrapa burbujitas que suben y revientan, lanzando las moléculas al aire
export const Gota: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cae = interpolate(t, [T.gota - 0.2, T.gota + 0.5], [0, 1], clamp);
  const sube = interpolate(t, [T.burbujitas, T.revientan], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.gota, T.nariz2], [1, 1.06])}>
        <rect x={-60} y={1180} width={1200} height={340} fill={TIERRA} />
        {cae < 1 ? (
          <path d={`M 540 ${700 + 400 * cae} q -60 90 0 130 q 60 -40 0 -130 z`} fill="#6AB8FF" />
        ) : (
          <ellipse cx={540} cy={1160} rx={180} ry={60} fill="#6AB8FF" opacity={0.85} />
        )}
        {cae >= 1
          ? new Array(6).fill(0).map((_, i) => (
              <circle key={i} cx={440 + i * 40} cy={1170 - 40 * sube} r={8 + 4 * sube} fill="none" stroke="#E9F4FF" strokeWidth={4} opacity={1 - aparece(t, T.revientan)} />
            ))
          : null}
        {t > T.revientan
          ? new Array(16).fill(0).map((_, i) => {
              const dt = t - T.revientan;
              return <circle key={i} cx={540 + (random(`ax${i}`) - 0.5) * 500 * Math.min(1, dt)} cy={1120 - 500 * Math.min(1, dt) * random(`ay${i}`)} r={8} fill={AROMA} opacity={Math.max(0, 1 - dt / 2)} />;
            })
          : null}
        <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.burbujitas)}>
          atrapa burbujitas que revientan
        </Texto>
        <Texto x={540} y={1440} size={36} color={AROMA} op={aparece(t, T.moleculas)}>
          y lanzan el aroma al aire
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.gota + 0.5} x={540} y={1160} r={240} color="#6AB8FF" />
    </>
  );
};

// G. Detectas la geosmina en cantidades minúsculas, mucho menores que la sangre que huele un tiburón
export const Nariz: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.nariz2, T.eso], [1, 1.06])}>
        <g opacity={aparece(t, T.detectas - 0.2)} transform="translate(300 1000)">
          <path d="M -140 -200 Q -40 -240 40 -180 L 50 -120 L 110 -40 L 50 -20 L 60 40 L 40 60 L 50 120 Q -60 200 -140 120 Z" fill="#E8B48E" />
          <path d="M -140 -200 Q -40 -250 50 -170 Q -40 -200 -140 -120 Z" fill="#3A2A20" />
          <circle cx={10} cy={-110} r={10} fill="#2A2020" />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${180 - i * 30} ${-60 + 10 * Math.sin(t * 3 + i)} q -20 -15 -40 0`} stroke={AROMA} strokeWidth={6} fill="none" opacity={0.7} />
          ))}
          <circle cx={10} cy={240} r={12} fill={AROMA} />
          <Texto x={0} y={330} size={32} color={AROMA}>
            tú: geosmina
          </Texto>
        </g>
        <g opacity={aparece(t, T.minusculas + 0.6)} transform="translate(780 1000)">
          <path d="M -160 0 Q -40 -80 120 -10 L 180 -50 L 170 20 L 120 10 Q -40 80 -160 0 Z" fill="#7A8AA8" />
          <path d="M -20 -50 L 10 -110 L 30 -44 Z" fill="#7A8AA8" />
          <circle cx={-110} cy={-6} r={8} fill="#1A1A1A" />
          <circle cx={10} cy={240} r={44} fill={C.red} opacity={0.8} />
          <Texto x={0} y={330} size={32} color="#F28A8A">
            tiburón: sangre
          </Texto>
        </g>
        <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.minusculas)}>
          cantidades minúsculas
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.minusculas} x={310} y={1240} tam={60} color={AROMA} />
      <Particulas t={t} d={T.tiburon2} x={300} y={1100} n={18} semilla="nz" velocidad={200} gravedad={0} vida={0.8} duracion={0.3} colores={[AROMA, "#FFFFFF"]} />
    </>
  );
};

// H. Cierre: por eso huele así la lluvia (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
