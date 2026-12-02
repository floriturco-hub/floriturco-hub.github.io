import { interpolate, random } from "remotion";
import { Destello, Particulas, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra, Persona, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/inodoroaerosol/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11).
export const T = {
  tapa: 0.50, // tapa
  mucho: 1.50, // Mucho
  final: 3.26, // final
  laser: 4.80, // láser
  jalas: 6.68, // jalas
  abierta: 7.98, // abierta
  fuerza: 9.84, // fuerza
  lanza: 10.56, // lanza
  nube: 11.48, // nube
  universidad: 14.50, // Universidad
  iluminaron: 15.68, // iluminaron
  laseres: 16.28, // láseres
  inodoro: 17.34, // inodoro
  ver: 19.34, // ver
  nube2: 20.62, // nube
  disparada: 21.24, // disparada
  metros: 22.48, // metros
  ocho: 23.84, // ocho
  metro: 25.08, // metro
  cara: 27.66, // cara
  gotas: 28.38, // gotas
  flotar: 29.64, // flotar
  minutos: 30.28, // minutos
  bacterias: 31.20, // bacterias
  bajar: 33.88, // bajar
  importa: 34.62, // importa
  fin: 35.14, // FIN
};

const VERDE_LASER = "#3DFF7A";
const PLUMA = new Array(120).fill(0).map((_, i) => ({ a: random(`pa${i}`), r: random(`pr${i}`), v: 0.6 + random(`pv${i}`) * 0.6, s: 2 + random(`ps${i}`) * 4 }));

// Inodoro visto de lado con la tapa (abierta 0..1)
const Inodoro: React.FC<{ readonly x?: number; readonly y?: number; readonly abierta?: number; readonly s?: number }> = ({ x = 540, y = 1160, abierta = 1, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={60} y={-420} width={200} height={260} rx={24} fill="#E8E6F0" />
    <rect x={150} y={-440} width={60} height={22} rx={8} fill="#C8C4DA" />
    <path d="M -240 -120 L 220 -120 Q 230 -40 160 20 Q 100 70 40 80 L 40 260 L -110 260 L -110 80 Q -220 40 -240 -60 Z" fill="#F2F0F8" />
    <ellipse cx={-10} cy={-120} rx={240} ry={34} fill="#C8D8F0" />
    <ellipse cx={-10} cy={-122} rx={200} ry={24} fill="#5FA8E8" opacity={0.6} />
    <g transform={`rotate(${-95 * abierta} 210 -130)`}>
      <rect x={-240} y={-146} width={460} height={30} rx={14} fill="#FFFFFF" stroke="#C8C4DA" strokeWidth={3} />
    </g>
  </g>
);

// Nube de gotitas que sube (p: 0..1 desde el disparo)
const Nube: React.FC<{ readonly p: number; readonly color?: string; readonly x?: number; readonly y?: number; readonly alto?: number }> = ({
  p, color = "#BFE8FF", x = 530, y = 1020, alto = 650,
}) => (
  <g filter="url(#brillo)">
    {PLUMA.map((g, i) => {
      const q = Math.min(1, p * g.v);
      const ang = (g.a - 0.5) * 1.6 * (0.3 + q);
      return (
        <circle key={i} cx={x + Math.sin(ang) * alto * 0.55 * q * (0.4 + g.r)} cy={y - alto * q * (0.5 + 0.5 * g.r)} r={g.s} fill={color} opacity={0.75 * (1 - q * 0.4)} />
      );
    })}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <circle cx={540} cy={1000} r={420} fill="#5FA8E8" opacity={0.1} filter="url(#neblina)" />
    <Inodoro />
    <Nube p={0.25 + 0.05 * Math.sin(t * 3)} />
    <Texto x={860} y={640} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿bajar la tapa importa?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.mucho], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Mucho más de lo que crees + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mucho, T.jalas], [1, 1.06])}>
        <Inicio t={t} q={1 - aparece(t, T.mucho)} />
        <g opacity={aparece(t, T.laser)}>
          <line x1={-40} y1={760} x2={1120} y2={700} stroke={VERDE_LASER} strokeWidth={6} filter="url(#brillo-fuerte)" />
        </g>
        <BucleAbierto t={t} d={T.final} hasta={T.jalas} texto="el experimento con láser: al final" />
      </Lienzo>
    </>
  );
};

// C. Al jalar la cadena con la tapa abierta, el agua lanza una nube de gotitas
export const Jalar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = interpolate(t, [T.lanza - 0.2, T.universidad], [0, 1], clamp);
  const s = sacudida(t, T.fuerza, 10);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.jalas, T.universidad], [1, 1.08])} dx={s.dx} dy={s.dy}>
        <Inodoro />
        {/* remolino del agua */}
        <g opacity={aparece(t, T.fuerza)}>
          {[0, 1, 2].map((k) => (
            <ellipse key={k} cx={530} cy={1040} rx={160 - k * 45} ry={20 - k * 5} fill="none" stroke="#FFFFFF" strokeWidth={5}
              strokeDasharray="30 20" strokeDashoffset={-t * 300 * (k + 1)} opacity={0.7} />
          ))}
        </g>
        <Nube p={p} />
        <Particulas t={t} d={T.lanza} x={530} y={1030} n={60} semilla="jal" velocidad={700} gravedad={300} vida={1.2} duracion={0.6} angulo={-90} apertura={70} tam={4} colores={["#BFE8FF", "#FFFFFF"]} />
        <Texto x={540} y={500} size={40} color={C.cyan} op={aparece(t, T.nube)}>
          una nube de gotitas
        </Texto>
      </Lienzo>
      <Flash t={t} d={T.fuerza} color="#BFE8FF" />
    </>
  );
};

// D. En la Universidad de Colorado lo iluminaron con láseres verdes
export const Laser: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = interpolate(t, [T.ver - 0.5, T.disparada + 1.5], [0.1, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.universidad, T.disparada], [1, 1.06])}>
        <rect x={-100} y={300} width={1280} height={1400} fill="#020306" opacity={0.75 * aparece(t, T.iluminaron)} />
        <Inodoro abierta={1} />
        {/* láminas de láser */}
        <g opacity={aparece(t, T.laseres)}>
          {[0, 1, 2].map((k) => (
            <path key={k} d={`M ${-40} ${400 + k * 60} L 1120 ${560 + k * 30} L 1120 ${590 + k * 30} L -40 ${430 + k * 60} Z`} fill={VERDE_LASER} opacity={0.1} />
          ))}
          <line x1={1060} y1={420} x2={1060} y2={1060} stroke={VERDE_LASER} strokeWidth={4} opacity={0.4} />
        </g>
        <Nube p={p} color={VERDE_LASER} />
        <Texto x={540} y={500} size={36} color={VERDE_LASER} op={aparece(t, T.universidad)}>
          Universidad de Colorado, 2022
        </Texto>
      </Lienzo>
      <Flash t={t} d={T.laseres} color={VERDE_LASER} />
    </>
  );
};

// E. Sale disparada a casi 2 m/s y en 8 s llega a metro y medio: la altura de tu cara
export const Altura: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = interpolate(t, [T.disparada, T.metro + 0.4], [0.2, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.disparada, T.gotas], [1, 1.04])}>
        <rect x={-100} y={300} width={1280} height={1400} fill="#020306" opacity={0.6} />
        <Inodoro x={430} y={1300} s={0.7} />
        <Nube p={p} color={VERDE_LASER} x={420} y={1200} alto={640} />
        <Persona x={850} y={1380} s={1.7} />
        {/* regla de altura */}
        <g opacity={aparece(t, T.metro)}>
          <line x1={640} y1={1400} x2={640} y2={560} stroke={C.yellow} strokeWidth={5} strokeDasharray="14 12" />
          <line x1={600} y1={560} x2={1000} y2={560} stroke={C.yellow} strokeWidth={4} />
          <Texto x={740} y={540} size={34} color={C.yellow}>
            1,5 m
          </Texto>
        </g>
        <Cifra x={300} y={620} texto="2 m/s" op={aparece(t, T.metros)} w={360} color={VERDE_LASER} />
        <Cifra x={300} y={860} texto="8 s" op={aparece(t, T.ocho)} w={360} color={C.white} />
        <Destello t={t} d={T.cara} x={850} y={570} tam={110} color={VERDE_LASER} />
      </Lienzo>
    </>
  );
};

// F. Las gotas más pequeñas flotan minutos y llevan bacterias y virus
export const Flotan: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.gotas, T.bajar], [1, 1.06])}>
        <g filter="url(#brillo)">
          {new Array(60).fill(0).map((_, i) => (
            <circle key={i} cx={100 + random(`fx${i}`) * 880 + 30 * Math.sin(t * 0.8 + i)} cy={560 + random(`fy${i}`) * 800 + 20 * Math.cos(t * 0.6 + i)}
              r={3 + random(`fr${i}`) * 3} fill="#BFE8FF" opacity={0.7} />
          ))}
        </g>
        {/* bacterias y virus */}
        <g opacity={aparece(t, T.bacterias)}>
          {[[300, 820], [760, 980], [520, 1240]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x + 20 * Math.sin(t + i)} ${y}) rotate(${t * 20})`} filter="url(#brillo)">
              {i === 1 ? (
                <g>
                  <circle r={40} fill="#E8414F" opacity={0.85} />
                  {new Array(10).fill(0).map((_, k) => (
                    <line key={k} x1={Math.cos(k * 0.628) * 40} y1={Math.sin(k * 0.628) * 40} x2={Math.cos(k * 0.628) * 60} y2={Math.sin(k * 0.628) * 60} stroke="#E8414F" strokeWidth={6} />
                  ))}
                </g>
              ) : (
                <rect x={-60} y={-24} width={120} height={48} rx={24} fill="#9A7AE8" opacity={0.9} />
              )}
            </g>
          ))}
        </g>
        <Reloj x={540} y={1360} r={100} frac={interpolate(t, [T.flotar, T.bajar], [0, 0.9], clamp)} op={aparece(t, T.flotar)} color={C.cyan} />
        <Texto x={540} y={500} size={36} color={C.white} op={aparece(t, T.flotar)}>
          flotan varios minutos
        </Texto>
      </Lienzo>
    </>
  );
};

// G. Cierre: bajar la tapa importa (la tapa se cierra y vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cierra = interpolate(t, [T.bajar, T.bajar + 0.5], [1, 0], clamp);
  const abre = interpolate(t, [T.fin - 0.2, T.fin + 0.3], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.bajar, T.fin + 0.5], [1, 1.12])}>
        <circle cx={540} cy={1000} r={420} fill="#5FA8E8" opacity={0.1} filter="url(#neblina)" />
        <Inodoro abierta={Math.max(cierra, abre)} />
        <Nube p={0.25 * abre} />
        <Destello t={t} d={T.bajar + 0.5} x={540} y={1010} tam={130} />
      </Lienzo>
    </>
  );
};
