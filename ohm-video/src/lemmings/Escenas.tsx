import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cruz } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/lemmings/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Ciclos poblacionales de 3-4 años en lemmings; las migraciones causan ahogamientos accidentales.
// El mito del suicidio lo popularizó «White Wilderness» (Disney, 1958), rodado en Alberta empujando a los animales.
export const T = {
  acantilados: 4.07, // acantilados
  final: 5.82, // final
  roedores: 9.24, // roedores
  poblacion: 12.58, // población
  comida: 14.26, // comida
  territorios: 17.82, // territorios
  rios: 19.86, // ríos
  ahogan: 22.18, // ahogan
  accidente: 24.66, // accidente
  yp: 28.73, // ¿Y
  disney: 32.73, // Disney
  cineastas: 35.27, // cineastas
  proposito: 37.82, // propósito
  eso: 38.91, // eso
  fin: 40.58, // FIN
};

const CIELO = "#8AB8D8";
const PELO = "#B8803A";

const Lemming: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
    <ellipse cx={0} cy={0} rx={40} ry={28} fill={PELO} />
    <ellipse cx={0} cy={-6} rx={30} ry={14} fill="#3A2A1A" />
    <circle cx={-34} cy={-4} r={20} fill={PELO} />
    <circle cx={-42} cy={-10} r={4} fill="#1A1A1A" />
  </g>
);

const Acantilado: React.FC = () => (
  <>
    <path d="M -60 900 L 520 900 L 560 1520 L -60 1520 Z" fill="#6A5A4A" />
    <rect x={-60} y={880} width={580} height={30} fill="#7AA84A" />
    <rect x={520} y={1300} width={620} height={220} fill="#2A5A8A" />
  </>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
    <Acantilado />
    {Array.from({ length: 5 }, (_, i) => (
      <Lemming key={i} x={100 + i * 90 + 10 * Math.sin(t * 4 + i)} y={860} s={0.9} />
    ))}
    <Texto x={800} y={760} size={120} color={C.red} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿se lanzan al mar por gusto?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.acantilados], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Dicen que saltan juntos por los acantilados para morir + bucle abierto (quién los empujó de verdad)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.acantilados, T.roedores], [1, 1.05])}>
      <Inicio t={t} q={0} />
      <Tarjeta x={560} y={980} w={480} h={100} op={aparece(t, T.acantilados)}>
        <Texto x={800} y={1046} size={40} color={C.red}>
          ¿suicidio en masa?
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.roedores} texto="quién los empujó: al final" />
    </Lienzo>
  );
};

// C. Roedores del Ártico: cada 3-4 años la población se dispara y la comida no alcanza; salen a buscar territorios
export const Poblacion: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const n = Math.round(interpolate(t, [T.poblacion, T.comida], [3, 30], clamp));
  const marcha = t > T.territorios ? (t - T.territorios) * 120 : 0;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.roedores, T.rios], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#E8F0F4" />
        <rect x={-60} y={1200} width={1200} height={320} fill="#B8C8A8" />
        {Array.from({ length: n }, (_, i) => (
          <Lemming key={i} x={((i * 137) % 1000) + 40 - marcha} y={1180 + ((i * 53) % 260)} s={0.7} />
        ))}
        {[200, 600, 900].map((x, i) => (
          <circle key={i} cx={x} cy={1260} r={20} fill="#3A8A3A" opacity={1 - aparece(t, T.comida + i * 0.3)} />
        ))}
        <Texto x={540} y={650} size={44} color="#1A2A3A" op={aparece(t, T.roedores)}>
          {t < T.poblacion ? "roedores del Ártico" : t < T.comida ? "su población se dispara" : t < T.territorios ? "la comida no alcanza" : "salen a buscar territorio"}
        </Texto>
        <Tarjeta x={290} y={760} w={500} h={100} op={aparece(t, T.poblacion)}>
          <Texto x={540} y={826} size={44} color={C.orange}>
            cada 3-4 años
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.comida} x={540} y={1260} tam={110} color={C.orange} />
    </>
  );
};

// D. Cruzan ríos y lagos nadando y algunos se ahogan: no es suicidio, es un accidente por buscar comida
export const Rio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.rios, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#E8F0F4" />
        <rect x={-60} y={1000} width={1200} height={300} fill="#3A7AB8" />
        {Array.from({ length: 6 }, (_, i) => {
          const x = ((t - T.rios) * 80 + i * 180) % 1200 - 60;
          return <Lemming key={i} x={x} y={1100 + (i % 2) * 90 + 6 * Math.sin(t * 5 + i)} s={0.7} />;
        })}
        <Cruz x={880} y={820} s={60} op={aparece(t, T.accidente - 1.2)} />
        <Texto x={540} y={650} size={44} color="#1A2A3A" op={aparece(t, T.rios)}>
          {t < T.ahogan ? "cruzan ríos nadando" : t < T.accidente - 1.2 ? "algunos se ahogan" : "no es suicidio: es un accidente"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.accidente - 1.2} x={880} y={820} tam={100} color={C.red} />
    </>
  );
};

// E. ¿Y quién los empujó? Un documental de Disney de 1958: los cineastas los lanzaron a propósito
export const Disney: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const caen = t > T.cineastas;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <Acantilado />
        {caen &&
          Array.from({ length: 4 }, (_, i) => {
            const p = ((t - T.cineastas) * 0.7 + i / 4) % 1;
            return <Lemming key={i} x={540 + p * 200} y={880 + p * p * 420} s={0.8} rot={p * 360} />;
          })}
        <g opacity={aparece(t, T.disney)} transform="translate(160 760)">
          <rect x={-70} y={-50} width={140} height={100} rx={12} fill="#2A2A32" />
          <circle cx={0} cy={0} r={34} fill="#5A5A62" />
          <rect x={60} y={-30} width={60} height={60} fill="#2A2A32" />
          <line x1={-40} y1={50} x2={-80} y2={160} stroke="#2A2A32" strokeWidth={10} />
          <line x1={40} y1={50} x2={80} y2={160} stroke="#2A2A32" strokeWidth={10} />
        </g>
        <Texto x={540} y={650} size={44} color="#1A2A3A" op={aparece(t, T.yp)}>
          {t < T.disney ? "¿y quién los empujó?" : t < T.cineastas ? "un documental de 1958" : "los lanzaron a propósito"}
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.cineastas} x={540} y={900} r={300} color={C.red} />
    </>
  );
};

// F. Cierre: por eso crees que se lanzan al mar (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
