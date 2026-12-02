import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha, Medidor } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/colibri/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Vuelo estacionario con sustentación en ambos medios ciclos; torpor nocturno.
export const T = {
  atras: 0.84, // atrás
  colibri: 1.89, // colibrí
  quieto: 4.29, // quieto
  reversa: 5.75, // reversa
  final: 6.76, // final
  mayoria: 9.82, // mayoría
  bajar: 12.03, // bajar
  hombro: 15.13, // hombro
  ocho: 17.38, // ocho
  volver: 20.76, // volver
  cincuenta: 21.82, // cincuenta
  flor: 25.16, // flor
  inclinar: 25.78, // inclinar
  atras2: 27.42, // atrás
  energia: 29.93, // energía
  mil: 31.93, // mil
  parar: 33.89, // parar
  noche2: 34.84, // noche
  hambre: 36.29, // hambre
  temperatura: 37.82, // temperatura
  minimo: 39.67, // mínimo
  asi: 40.47, // Así
  fin: 41.89, // FIN
};

const VERDE = "#3ACA8A";

const Colibri: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly r?: number; readonly duerme?: number; readonly op?: number }> = ({ x, y, s = 1, t, r = 0, duerme = 0, op = 1 }) => {
  const a = Math.sin(t * 40) * (1 - duerme);
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={op}>
      <ellipse cx={-10} cy={-40} rx={22} ry={90} fill="#BFE8FF" opacity={0.6} transform={`rotate(${-60 + 60 * a} 0 0)`} />
      <ellipse cx={0} cy={0} rx={60} ry={30} fill={VERDE} />
      <path d="M 50 0 L 110 20 L 60 20 Z" fill={VERDE} />
      <circle cx={-50} cy={-14} r={26} fill={VERDE} />
      <path d="M -74 -14 L -170 -6" stroke="#2A2A2A" strokeWidth={5} />
      <circle cx={-58} cy={-20} r={5} fill="#1A1A1A" opacity={1 - duerme} />
      <path d="M -64 -20 q 6 4 12 0" stroke="#1A1A1A" strokeWidth={3} fill="none" opacity={duerme} />
      <ellipse cx={-30} cy={6} rx={18} ry={12} fill={C.red} />
    </g>
  );
};

const Flor: React.FC<{ readonly x: number; readonly y: number; readonly op?: number }> = ({ x, y, op = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={op}>
    <line x1={0} y1={0} x2={0} y2={300} stroke="#3A8A3A" strokeWidth={10} />
    <path d="M 0 0 L -40 -90 Q 0 -110 40 -90 Z" fill="#E8414F" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Flor x={300} y={1050} />
    <Colibri x={520 + 20 * Math.sin(t)} y={960} s={1.6} t={t} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo vuela hacia atrás?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.colibri], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={VERDE} />
    </>
  );
};

// B. El único pájaro que se queda quieto en el aire y vuela en reversa + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const rev = interpolate(t, [T.reversa - 0.2, T.reversa + 0.8], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.colibri, T.mayoria], [1, 1.05])}>
      <Flor x={300} y={1050} />
      <Colibri x={500 + 260 * rev} y={960} s={1.3} t={t} />
      <Flecha x1={620} y1={1180} x2={860} y2={1180} color={C.yellow} op={rev} />
      <Texto x={540} y={1300} size={34} color={C.white} op={aparece(t, T.quieto)}>
        quieto en el aire… y en reversa
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.mayoria} texto="por qué casi muere cada noche: al final" />
    </Lienzo>
  );
};

// C. La mayoría de las aves solo empujan el aire al bajar las alas
export const Normal: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const a = Math.sin(t * 6);
  return (
    <Lienzo zoom={interpolate(t, [T.mayoria, T.hombro], [1, 1.05])}>
      <g transform="translate(540 950)">
        <path d={`M 0 0 Q -120 ${-60 * a} -240 ${-80 * a}`} stroke="#C8C4D8" strokeWidth={24} fill="none" strokeLinecap="round" />
        <path d={`M 0 0 Q 120 ${-60 * a} 240 ${-80 * a}`} stroke="#C8C4D8" strokeWidth={24} fill="none" strokeLinecap="round" />
        <ellipse cx={0} cy={0} rx={40} ry={60} fill="#C8C4D8" />
      </g>
      <Flecha x1={540} y1={1060} x2={540} y2={1240} color={C.yellow} op={aparece(t, T.bajar) * (a < 0 ? 1 : 0.2)} />
      <Texto x={540} y={1340} size={34} color={C.white} op={aparece(t, T.bajar)}>
        empujan solo al bajar
      </Texto>
    </Lienzo>
  );
};

// D. El colibrí gira las alas desde el hombro y dibuja un ocho acostado: empuja al ir y al volver
export const Ocho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const u = t * 2;
  const px = 540 + 220 * Math.sin(u);
  const py = 1000 + 90 * Math.sin(2 * u);
  const pts = new Array(80).fill(0).map((_, i) => {
    const v = (i / 79) * Math.PI * 2;
    return `${540 + 220 * Math.sin(v)},${1000 + 90 * Math.sin(2 * v)}`;
  });
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.hombro, T.cincuenta], [1, 1.05])}>
        <polyline points={pts.join(" ")} fill="none" stroke={C.yellow} strokeWidth={6} strokeDasharray="14 10" opacity={aparece(t, T.ocho)} />
        <circle cx={px} cy={py} r={18} fill={C.yellow} opacity={aparece(t, T.ocho)} />
        <Colibri x={540} y={1000} s={0.9} t={t} op={aparece(t, T.hombro - 0.2)} />
        <Texto x={540} y={760} size={34} color={C.white} op={aparece(t, T.hombro)}>
          gira las alas desde el hombro
        </Texto>
        <Flecha x1={400} y1={1180} x2={400} y2={1300} color={C.cyan} op={aparece(t, T.volver)} />
        <Flecha x1={680} y1={1180} x2={680} y2={1300} color={C.cyan} op={aparece(t, T.volver)} />
        <Texto x={540} y={1400} size={32} color={C.cyan} op={aparece(t, T.volver)}>
          empuja al ir y al volver
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.ocho} x={540} y={1000} tam={70} color={C.yellow} />
    </>
  );
};

// E. Con unos 50 aleteos por segundo flota frente a una flor, o inclina el empuje y va hacia atrás
export const FlorAtras: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const inc = interpolate(t, [T.inclinar, T.atras2 + 0.4], [0, 1], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.cincuenta, T.energia], [1, 1.05])}>
      <Cifra x={540} y={720} texto="50" sub="aleteos por segundo" op={aparece(t, T.cincuenta - 0.2)} w={420} />
      <Flor x={320} y={1100} op={aparece(t, T.flor)} />
      <Colibri x={520 + 240 * inc} y={1000} s={1.1} r={-20 * inc} t={t} />
      <Flecha x1={600} y1={1250} x2={860} y2={1250} color={C.yellow} op={inc} />
    </Lienzo>
  );
};

// F. Gasta muchísima energía: corazón a más de 1.000 latidos por minuto y come sin parar
export const Energia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const late = Math.max(0, Math.sin(t * 20));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.energia, T.noche2], [1, 1.05])}>
        <Medidor x={230} y={760} w={620} valor={0.95 * aparece(t, T.energia)} color={C.orange} etiqueta="energía" />
        <g opacity={aparece(t, T.mil)} transform={`translate(540 1030) scale(${1 + 0.1 * late})`}>
          <path d="M 0 30 C 0 0 -55 -60 -95 -30 C -140 8 -110 60 0 115 C 110 60 140 8 95 -30 C 55 -60 0 0 0 30 Z" fill={C.red} />
        </g>
        <Texto x={540} y={1240} size={34} color={C.white} op={aparece(t, T.mil)}>
          +1.000 latidos por minuto
        </Texto>
        <Texto x={540} y={1340} size={32} color={C.yellow} op={aparece(t, T.parar)}>
          y come sin parar
        </Texto>
      </Lienzo>
    </>
  );
};

// G. De noche, para no morir de hambre, baja su temperatura y su latido casi al mínimo
export const Noche: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const baja = interpolate(t, [T.temperatura, T.minimo + 0.5], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.noche2, T.asi], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#0A0A24" />
        <path d="M 820 640 A 60 60 0 1 0 880 730 A 48 48 0 1 1 820 640 Z" fill={C.yellow} />
        <line x1={200} y1={1100} x2={700} y2={1100} stroke="#6A4A2A" strokeWidth={14} />
        <Colibri x={420} y={1050} s={1} t={t} r={10} duerme={1} />
        <Medidor x={230} y={1240} w={620} valor={0.8 - 0.6 * baja} color={C.orange} etiqueta="temperatura" op={aparece(t, T.temperatura - 0.2)} />
        <Medidor x={230} y={1370} w={620} valor={0.9 - 0.8 * baja} color={C.red} etiqueta="latido" op={aparece(t, T.minimo - 0.3)} />
        <Texto x={540} y={860} size={32} color={C.white} op={aparece(t, T.hambre)}>
          para no morir de hambre
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.minimo} x={420} y={1050} r={160} color={C.cyan} />
    </>
  );
};

// H. Cierre: así vuela hacia atrás (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
