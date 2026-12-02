import { interpolate, random } from "remotion";
import { Destello, Onda, sacudida } from "../components/Efectos";
import { BucleAbierto, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/candadohueco/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Orificio de drenaje en candados de exterior: evacua agua, permite lubricar, evita congelación.
export const T = {
  agujerito: 0.84, // agujerito
  candados: 2.25, // candados
  cerradura: 4.44, // cerradura
  diminuto: 5.75, // diminuto
  final: 6.98, // final
  intemperie: 10.47, // intemperie
  rejas: 11.56, // rejas
  lluvia: 14.00, // lluvia
  entra: 15.27, // entra
  oxida: 18.80, // oxida
  resortes: 19.27, // resortes
  desague: 23.16, // desagüe
  escurra: 24.80, // escurra
  aceite: 27.53, // aceite
  invierno2: 30.47, // invierno
  congelarse: 33.02, // congelarse
  expandiria: 33.74, // expandiría
  romper: 35.64, // romper
  eso: 37.24, // eso
  fin: 38.76, // FIN
};

const ACERO = "#B8B8C8";
const LATON = "#D8A848";

// Candado; corte = muestra el interior (0..1); agua = nivel interior (0..1)
const Candado: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly brillo?: number; readonly corte?: number; readonly agua?: number; readonly oxido?: number; readonly hielo?: number; readonly op?: number }> = ({
  x, y, s = 1, brillo = 0, corte = 0, agua = 0, oxido = 0, hielo = 0, op = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M -110 -60 L -110 -170 Q -110 -280 0 -280 Q 110 -280 110 -170 L 110 -60" stroke={ACERO} strokeWidth={44} fill="none" />
    <rect x={-170} y={-80} width={340} height={300} rx={40} fill={LATON} />
    <g opacity={corte}>
      <rect x={-140} y={-50} width={280} height={240} rx={20} fill="#3A2A14" />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M ${-90 + i * 60} -30 l 0 20 l 16 10 l -32 10 l 32 10 l -16 10 l 0 20`} stroke={oxido > 0.5 && i % 2 === 0 ? "#A8501A" : ACERO} strokeWidth={8} fill="none" />
      ))}
      <rect x={-140} y={190 - 240 * agua} width={280} height={240 * agua} fill={hielo > 0.5 ? "#D8F0FF" : "#3A8AE8"} opacity={0.7} />
      {new Array(6).fill(0).map((_, i) => (
        <circle key={i} cx={-100 + random(`ox${i}`) * 200} cy={-20 + random(`oy${i}`) * 180} r={10} fill="#A8501A" opacity={oxido} />
      ))}
    </g>
    <ellipse cx={0} cy={240} rx={110} ry={26} fill="#B8883A" />
    <rect x={-14} y={225} width={28} height={30} rx={6} fill="#2A1A08" opacity={0.0} />
    <circle cx={-60} cy={240} r={10} fill="#1A1008" />
    <circle cx={-60} cy={240} r={22} fill={C.yellow} opacity={brillo * 0.6} filter="url(#brillo)" />
    <rect x={10} y={228} width={50} height={22} rx={10} fill="#1A1008" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Candado x={540} y={1000} s={1.3} brillo={0.6 + 0.4 * Math.sin(t * 4)} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿para qué es este agujerito?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.candados], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={LATON} />
    </>
  );
};

// B. Muchos candados tienen abajo, además de la cerradura, un agujero diminuto + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.candados, T.intemperie], [1, 1.05])}>
      <g opacity={aparece(t, T.candados)} transform="translate(540 1050)">
        <ellipse cx={0} cy={0} rx={320} ry={130} fill="#B8883A" />
        <rect x={20} y={-40} width={160} height={70} rx={30} fill="#1A1008" opacity={aparece(t, T.cerradura)} />
        <circle cx={-170} cy={0} r={26} fill="#1A1008" opacity={aparece(t, T.diminuto)} />
        <circle cx={-170} cy={0} r={50} fill="none" stroke={C.yellow} strokeWidth={6} opacity={aparece(t, T.diminuto)} />
      </g>
      <Texto x={640} y={880} size={30} color={C.white} op={aparece(t, T.cerradura)}>
        cerradura
      </Texto>
      <Texto x={370} y={1250} size={30} color={C.yellow} op={aparece(t, T.diminuto)}>
        agujero diminuto
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.intemperie} texto="qué pasa en invierno sin él: al final" />
    </Lienzo>
  );
};

// C. Viven a la intemperie: rejas, bicicletas, portones, bajo la lluvia
export const Lluvia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.intemperie, T.entra], [1, 1.05])}>
      <g opacity={aparece(t, T.rejas)}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={160 + i * 150} y={640} width={20} height={780} fill="#5A5A6C" />
        ))}
        <rect x={140} y={760} width={800} height={20} fill="#5A5A6C" />
      </g>
      <Candado x={540} y={1080} s={0.8} />
      {new Array(22).fill(0).map((_, i) => {
        const u = (t * 1.1 + random(`r${i}`)) % 1;
        return <line key={i} x1={140 + random(`rx${i}`) * 800} y1={600 + u * 860} x2={130 + random(`rx${i}`) * 800} y2={630 + u * 860} stroke="#6AC8FF" strokeWidth={5} opacity={aparece(t, T.lluvia)} />;
      })}
      <Texto x={540} y={1460} size={34} color={C.white} op={aparece(t, T.intemperie)}>
        a la intemperie
      </Texto>
    </Lienzo>
  );
};

// D. El agua entra y, si se queda, oxida resortes y piezas
export const Oxida: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.entra, T.desague], [1, 1.05])}>
      <Candado x={540} y={1000} s={1.2} corte={1} agua={interpolate(t, [T.entra, T.oxida], [0, 0.45], clamp)} oxido={aparece(t, T.oxida)} />
      <Texto x={540} y={1430} size={34} color="#C8783A" op={aparece(t, T.resortes)}>
        oxida resortes y piezas
      </Texto>
    </Lienzo>
  );
};

// E. Es un desagüe: el agua se escurre; además sirve para poner lubricante
export const Desague: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sale = interpolate(t, [T.escurra - 0.3, T.escurra + 1], [0.45, 0], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.desague, T.invierno2], [1, 1.05])}>
        <Candado x={540} y={940} s={1.1} corte={1} agua={sale} brillo={aparece(t, T.desague)} />
        {[0, 1, 2].map((i) => {
          const u = (t * 1.5 + i / 3) % 1;
          return <circle key={i} cx={474} cy={1230 + u * 200} r={12} fill="#3A8AE8" opacity={sale > 0.02 ? 1 - u : 0} />;
        })}
        <Texto x={540} y={1450} size={34} color="#6AC8FF" op={aparece(t, T.escurra)}>
          un desagüe
        </Texto>
        <g opacity={aparece(t, T.aceite)}>
          <path d="M 300 1350 Q 290 1390 300 1410 Q 310 1390 300 1350 Z" fill={C.yellow} />
          <Flecha x1={320} y1={1360} x2={450} y2={1240} color={C.yellow} grosor={6} />
          <Texto x={760} y={1380} size={30} color={C.yellow}>
            y para lubricar
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.desague} x={474} y={1204} tam={50} color={C.yellow} />
    </>
  );
};

// F. En invierno, el agua atrapada se congelaría, se expandiría y podría trabar o romper el mecanismo
export const Hielo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const s = sacudida(t, T.romper, 16);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.invierno2, T.eso], [1, 1.06])} dx={s.dx} dy={s.dy}>
        <Candado x={540} y={980} s={1.2} corte={1} agua={0.5} hielo={aparece(t, T.congelarse)} />
        {[0, 1, 2, 3].map((i) => {
          const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
          return <Flecha key={i} x1={540 + Math.cos(a) * 80} y1={1090 + Math.sin(a) * 60} x2={540 + Math.cos(a) * 200} y2={1090 + Math.sin(a) * 150} color="#D8F0FF" op={aparece(t, T.expandiria)} />;
        })}
        <path d="M 720 900 L 750 960 L 720 1010 L 760 1080" stroke="#1A1008" strokeWidth={10} fill="none" opacity={aparece(t, T.romper)} />
        <Texto x={540} y={1460} size={36} color={C.red} op={aparece(t, T.romper)}>
          puede trabarse o romperse
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.expandiria} x={540} y={1090} r={240} color="#D8F0FF" />
    </>
  );
};

// G. Cierre: para eso es este agujerito (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
