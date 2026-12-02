import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/escarabajo/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Escarabajo bombardero: hidroquinona + H2O2 con catalasas/peroxidasas; ~500 pulsos/s (Arndt et al., 2015).
export const T = {
  hirviendo: 1.02, // hirviendo
  escarabajo: 2.18, // escarabajo
  chorro: 4.58, // chorro
  cien: 5.05, // cien
  ataca: 6.25, // ataca
  final: 7.34, // final
  bombardero: 10.84, // bombardero
  abdomen: 12.14, // abdomen
  sustancias: 13.20, // sustancias
  deposito: 14.84, // depósito
  atacan: 16.04, // atacan
  camara: 17.45, // cámara
  enzimas: 18.84, // enzimas
  mezclarse: 19.86, // mezclarse
  hierve: 22.76, // hierve
  estallido: 26.11, // estallido
  cocina2: 27.78, // cocina
  paredes: 29.31, // paredes
  pulsos: 33.89, // pulsos
  enfriar: 35.42, // enfriar
  asi: 37.56, // Así
  fin: 39.27, // FIN
};

const ESC = "#2A3A5A";
const NAR = "#E8803A";

const Escarabajo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly chorro?: number; readonly t: number; readonly op?: number }> = ({ x, y, s = 1, chorro = 0, t, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    {[-50, 0, 50].map((lx) => (
      <path key={lx} d={`M ${lx} 20 l -20 50 M ${lx} -20 l -20 -50`} stroke="#1A1A2A" strokeWidth={8} />
    ))}
    <ellipse cx={20} cy={0} rx={110} ry={60} fill={ESC} />
    <line x1={-80} y1={0} x2={130} y2={0} stroke="#1A2440" strokeWidth={4} />
    <ellipse cx={-110} cy={0} rx={44} ry={36} fill={NAR} />
    <circle cx={-140} cy={-10} r={6} fill="#1A1A1A" />
    <g opacity={chorro}>
      {new Array(10).fill(0).map((_, i) => {
        const u = (t * 3 + i / 10) % 1;
        return <circle key={i} cx={140 + u * 300} cy={-u * 60 + 10 * Math.sin(i)} r={14 + 10 * u} fill="#FFFFFF" opacity={0.8 * (1 - u)} />;
      })}
    </g>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Escarabajo x={380} y={1050} s={1.6} chorro={(t * 1.5) % 1 < 0.5 ? 1 : 0} t={t} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo dispara agua hirviendo?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.escarabajo], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={NAR} />
    </>
  );
};

// B. Un escarabajo diminuto lanza un chorro a 100 °C contra quien lo ataca + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.escarabajo, T.bombardero], [1, 1.05])}>
      <Escarabajo x={300} y={1050} s={1.1} chorro={aparece(t, T.chorro)} t={t} />
      <g opacity={aparece(t, T.ataca - 0.3)} transform={`translate(${820 + 40 * aparece(t, T.ataca)} 1000)`}>
        <ellipse cx={0} cy={0} rx={50} ry={30} fill="#5A2A1A" />
        <circle cx={-50} cy={-6} r={24} fill="#5A2A1A" />
        <circle cx={50} cy={6} r={34} fill="#5A2A1A" />
      </g>
      <Cifra x={540} y={760} texto="100 °C" op={aparece(t, T.cien - 0.2)} color={C.red} w={340} />
      <BucleAbierto t={t} d={T.final} hasta={T.bombardero} texto="por qué no se cocina a sí mismo: al final" />
    </Lienzo>
  );
};

// Abdomen en corte: depósito con dos sustancias, válvula y cámara de reacción
const Corte: React.FC<{ readonly t: number; readonly mezcla?: number; readonly hierve?: number; readonly paredes?: number }> = ({ t, mezcla = 0, hierve = 0, paredes = 0 }) => (
  <g>
    <ellipse cx={540} cy={1020} rx={420} ry={260} fill={ESC} opacity={0.35} />
    <ellipse cx={360} cy={1020} rx={150} ry={130} fill="#3A4A6A" stroke="#8C88A8" strokeWidth={6} />
    <circle cx={320} cy={980} r={50} fill="#F0D060" />
    <circle cx={400} cy={1060} r={50} fill="#6AC8FF" />
    <rect x={500} y={1000} width={60} height={40} fill="#8C88A8" />
    <ellipse cx={680} cy={1020} rx={120} ry={100} fill={hierve > 0.5 ? "#F0A060" : "#2A2A3A"} stroke={paredes > 0.5 ? C.yellow : "#5A5A6A"} strokeWidth={10 + 10 * paredes} />
    {new Array(8).fill(0).map((_, i) => (
      <circle key={i} cx={620 + random(`m${i}`) * 120} cy={980 + random(`my${i}`) * 80 - hierve * ((t * 200 + i * 30) % 60)} r={10} fill="#FFFFFF" opacity={mezcla * 0.8} />
    ))}
    <path d="M 800 1020 L 900 1000 L 900 1040 Z" fill="#5A5A6A" />
  </g>
);

// C. El bombardero guarda dos sustancias por separado en un depósito del abdomen
export const Deposito: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.bombardero, T.atacan], [1, 1.05])}>
        <Tarjeta x={190} y={600} w={700} h={110} op={aparece(t, T.bombardero - 0.1)}>
          <Texto x={540} y={670} size={44} color={NAR}>
            escarabajo bombardero
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.abdomen)}>
          <Corte t={t} />
        </g>
        <Texto x={360} y={1340} size={30} color={C.white} op={aparece(t, T.sustancias)}>
          dos sustancias separadas
        </Texto>
        <Texto x={360} y={1400} size={28} color={C.grey} op={aparece(t, T.deposito)}>
          en un depósito
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.sustancias} x={360} y={1020} tam={60} color="#F0D060" />
    </>
  );
};

// D. Al atacarlo, las pasa a una cámara con enzimas: la reacción hierve el líquido y sale con un estallido
export const Reaccion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const s = sacudida(t, T.estallido, 18);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.atacan, T.cocina2], [1, 1.05])} dx={s.dx} dy={s.dy}>
        <Corte t={t} mezcla={aparece(t, T.mezclarse)} hierve={aparece(t, T.hierve)} />
        <Texto x={680} y={880} size={28} color="#3DFFA6" op={aparece(t, T.enzimas)}>
          cámara con enzimas
        </Texto>
        <Texto x={540} y={1340} size={34} color={C.orange} op={aparece(t, T.hierve)}>
          ¡hierve al instante!
        </Texto>
        <Texto x={960} y={960} size={44} color={C.yellow} op={aparece(t, T.estallido)}>
          ¡pop!
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.estallido} x={900} y={1020} n={24} semilla="eb" velocidad={380} gravedad={100} vida={0.8} duracion={0.3} colores={["#FFFFFF", C.orange]} angulo={0} apertura={0.6} />
    </>
  );
};

// E. Paredes duras y resistentes; dispara cientos de pulsos por segundo que dejan enfriar la cámara
export const Pulsos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const pts = new Array(60).fill(0).map((_, i) => `${180 + i * 12},${1320 - (i % 5 === 0 ? 120 : 0) * aparece(t, T.pulsos)}`);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cocina2, T.asi], [1, 1.06])}>
        <Corte t={t} paredes={aparece(t, T.paredes)} hierve={0.6} />
        <Texto x={680} y={880} size={28} color={C.yellow} op={aparece(t, T.paredes)}>
          paredes duras
        </Texto>
        <line x1={180} y1={1320} x2={900} y2={1320} stroke={C.grey} strokeWidth={4} opacity={aparece(t, T.pulsos)} />
        <polyline points={pts.join(" ")} fill="none" stroke={C.orange} strokeWidth={6} opacity={aparece(t, T.pulsos)} />
        <Texto x={540} y={1420} size={32} color={C.white} op={aparece(t, T.enfriar)}>
          cientos de pulsos: se enfría entre uno y otro
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.pulsos} x={680} y={1020} r={200} color={C.orange} />
    </>
  );
};

// F. Cierre: así dispara agua hirviendo (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
