import { interpolate } from "remotion";
import { Destello, Onda, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha, Medidor, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/hambre/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Swami et al., PLOS ONE 2022: 64 adultos de Europa central, 21 días de registros.
export const T = {
  hambre: 0.51, // hambre
  horas: 2.04, // horas
  molesta: 3.93, // molesta
  hangry: 6.40, // hangry
  final: 8.87, // final
  azucar: 11.56, // azúcar
  hormonas: 13.38, // hormonas
  adrenalina: 14.76, // adrenalina
  cortisol: 15.56, // cortisol
  reservas: 17.38, // reservas
  alerta: 19.96, // alerta
  humor: 20.80, // humor
  cerebro: 22.04, // cerebro
  impulsos: 25.89, // impulsos
  pequenas: 28.58, // pequeñas
  estudio2: 29.67, // estudio
  sesenta: 31.49, // sesenta
  anotaron: 33.24, // anotaron
  semanas: 35.49, // semanas
  irritables: 37.85, // irritables
  eso: 39.05, // eso
  fin: 40.44, // FIN
};

// Cara: enojo 0..1
const Cara: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly enojo?: number; readonly op?: number }> = ({ x, y, s = 1, enojo = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <circle cx={0} cy={0} r={150} fill={enojo > 0.5 ? "#E88A6A" : "#E8B48E"} />
    <path d={`M -90 ${-60 + 20 * enojo} L -30 -40 M 90 ${-60 + 20 * enojo} L 30 -40`} stroke="#2A1A10" strokeWidth={12} strokeLinecap="round" />
    <circle cx={-55} cy={-10} r={14} fill="#2A1A10" />
    <circle cx={55} cy={-10} r={14} fill="#2A1A10" />
    <path d={`M -60 ${80} Q 0 ${80 - 50 * (1 - 2 * enojo)} 60 80`} stroke="#5A1A20" strokeWidth={12} fill="none" strokeLinecap="round" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Cara x={540} y={980} s={1.4} />
    <Texto x={540} y={1330} size={44} color={C.orange} op={0.5 + 0.5 * Math.sin(t * 5)}>
      grrr…
    </Texto>
    <Texto x={880} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué el hambre te enoja?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.horas], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.orange} />
    </>
  );
};

// B. Horas sin comer, todo molesta; en inglés: hangry + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.horas, T.azucar], [1, 1.05])}>
      <Reloj x={300} y={850} r={120} frac={interpolate(t, [T.horas, T.hangry], [0, 0.9], clamp)} op={aparece(t, T.horas)} />
      <Cara x={760} y={860} s={0.8} enojo={aparece(t, T.molesta)} />
      <Tarjeta x={190} y={1080} w={700} h={230} op={aparece(t, T.hangry - 0.1)}>
        <Texto x={540} y={1170} size={64} color={C.orange}>
          hangry
        </Texto>
        <Texto x={540} y={1250} size={32} color={C.white}>
          hambriento + enojado
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.azucar} texto="el estudio que lo midió: al final" />
    </Lienzo>
  );
};

// C. Baja el azúcar: el cuerpo libera adrenalina y cortisol para sacar energía de las reservas
export const Azucar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.azucar, T.alerta], [1, 1.05])}>
        <Medidor x={230} y={700} w={620} valor={interpolate(t, [T.azucar, T.azucar + 1.2], [0.8, 0.2], clamp)} color={C.cyan} etiqueta="azúcar en la sangre" op={aparece(t, T.azucar - 0.1)} />
        <Texto x={540} y={880} size={36} color={C.white} op={aparece(t, T.hormonas)}>
          hormonas del estrés
        </Texto>
        {[
          ["adrenalina", T.adrenalina, 330],
          ["cortisol", T.cortisol, 750],
        ].map(([txt, d, x]) => (
          <g key={txt as string} opacity={aparece(t, d as number)}>
            <circle cx={x as number} cy={1040} r={90} fill={C.card} stroke={C.orange} strokeWidth={6} />
            <Texto x={x as number} y={1052} size={30} color={C.orange}>
              {txt as string}
            </Texto>
          </g>
        ))}
        <g opacity={aparece(t, T.reservas)}>
          <Flecha x1={540} y1={1150} x2={540} y2={1260} color={C.yellow} />
          <Texto x={540} y={1330} size={34} color={C.yellow}>
            sacan energía de tus reservas
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// D. Esas hormonas te ponen en alerta y de mal humor
export const Humor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const s = sacudida(t, T.humor, 14);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.alerta, T.cerebro], [1, 1.05])} dx={s.dx} dy={s.dy}>
        <Cara x={540} y={1000} s={1.2} enojo={interpolate(t, [T.alerta, T.humor + 0.4], [0.3, 1], clamp)} />
        <Texto x={540} y={720} size={40} color={C.orange} op={aparece(t, T.alerta)}>
          alerta…
        </Texto>
        <Texto x={540} y={1300} size={44} color={C.red} op={aparece(t, T.humor)}>
          …y de mal humor
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.humor} x={540} y={1000} r={260} color={C.red} />
    </>
  );
};

// E. El cerebro gasta mucha energía; sin ella le cuesta controlar los impulsos
export const Cerebro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const bat = interpolate(t, [T.cerebro, T.impulsos], [0.8, 0.15], clamp);
  return (
    <Lienzo zoom={interpolate(t, [T.cerebro, T.estudio2], [1, 1.05])}>
      <g transform="translate(540 820)" opacity={aparece(t, T.cerebro - 0.1)}>
        <path d="M -200 10 Q -210 -110 -110 -140 Q -30 -180 50 -150 Q 160 -160 200 -70 Q 230 30 170 90 Q 90 150 0 140 Q -120 150 -180 90 Z" fill="#E8A0B8" />
      </g>
      <g transform="translate(540 1110)" opacity={aparece(t, T.cerebro)}>
        <rect x={-160} y={-60} width={320} height={120} rx={18} fill="none" stroke={C.white} strokeWidth={8} />
        <rect x={160} y={-25} width={22} height={50} rx={5} fill={C.white} />
        <rect x={-146} y={-46} width={292 * bat} height={92} rx={10} fill={bat < 0.3 ? C.red : "#3DFFA6"} />
      </g>
      <Texto x={540} y={1280} size={36} color={C.white} op={aparece(t, T.impulsos)}>
        cuesta controlar los impulsos
      </Texto>
      <Texto x={540} y={1360} size={34} color={C.orange} op={aparece(t, T.pequenas)}>
        reaccionas peor ante lo pequeño
      </Texto>
    </Lienzo>
  );
};

// F. 2022: 64 adultos en Europa anotaron hambre y humor tres semanas: con hambre, más irritables
export const Estudio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.irritables - 0.6, T.irritables + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.estudio2, T.eso], [1, 1.06])}>
        <Cifra x={540} y={720} texto="2022" sub="64 adultos, Europa" op={aparece(t, T.sesenta - 0.3)} w={520} />
        <g opacity={aparece(t, T.anotaron)}>
          <rect x={160} y={900} width={300} height={380} rx={14} fill="#F0ECE0" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <line key={i} x1={190} y1={960 + i * 50} x2={430} y2={960 + i * 50} stroke="#8C88A8" strokeWidth={5} />
          ))}
          <Texto x={310} y={1340} size={30} color={C.white} op={aparece(t, T.semanas)}>
            3 semanas
          </Texto>
        </g>
        <g opacity={aparece(t, T.irritables - 0.6)}>
          <line x1={540} y1={1260} x2={920} y2={1260} stroke={C.grey} strokeWidth={4} />
          <line x1={540} y1={1260} x2={540} y2={900} stroke={C.grey} strokeWidth={4} />
          <line x1={560} y1={1220} x2={560 + 340 * k} y2={1220 - 280 * k} stroke={C.red} strokeWidth={10} strokeLinecap="round" />
          <Texto x={730} y={1310} size={26} color={C.grey}>
            más hambre →
          </Texto>
          <Texto x={730} y={880} size={30} color={C.red}>
            más irritables
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.irritables} x={900} y={940} tam={70} color={C.red} />
    </>
  );
};

// G. Cierre: por eso el hambre te enoja (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
