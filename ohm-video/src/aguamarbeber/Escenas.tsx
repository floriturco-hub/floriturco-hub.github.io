import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cruz } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/aguamarbeber/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Agua de mar ~35 g/L de sal; el riñón humano concentra la orina hasta ~20-25 g/L de sal,
// así que eliminar la sal de 1 L exige más de 1 L de orina. Aves marinas: glándulas de sal supraorbitales.
export const T = {
  rodeado: 1.89, // rodeado
  final: 5.53, // final
  sal: 10.11, // sal
  rinones: 11.27, // riñones
  salada: 14.69, // salada
  orinar: 19.05, // orinar
  trago: 21.38, // trago
  celulas: 23.67, // células
  yp: 26.18, // ¿Y
  gaviotas: 27.64, // gaviotas
  glandulas: 29.09, // glándulas
  pico: 33.16, // pico
  eso: 34.98, // eso
  fin: 36.95, // FIN
};

const MAR = "#1A5A9A";
const SAL = "#F0F0F0";

const Olas: React.FC<{ readonly t: number; readonly y: number }> = ({ t, y }) => (
  <>
    <rect x={-60} y={y} width={1200} height={1520 - y} fill={MAR} />
    {[0, 1, 2].map((k) => (
      <path key={k} d={`M -60 ${y + k * 90} ${Array.from({ length: 13 }, (_, i) => `Q ${-60 + i * 100 + 50} ${y + k * 90 + 20 * Math.sin(t * 2 + i + k)} ${-60 + (i + 1) * 100} ${y + k * 90}`).join(" ")}`} stroke="#5AA8E8" strokeWidth={6} fill="none" opacity={0.6} />
    ))}
  </>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill="#F8E8B8" />
    <circle cx={880} cy={700} r={70} fill={C.yellow} />
    <Olas t={t} y={1100} />
    <g transform={`translate(540 ${1060 + 10 * Math.sin(t * 2)})`}>
      <path d="M -200 0 Q 0 120 200 0 L 160 -40 L -160 -40 Z" fill="#8A5A3A" />
      <rect x={-6} y={-260} width={12} height={220} fill="#6A4A2A" />
      <path d="M 6 -250 L 150 -80 L 6 -80 Z" fill="#F0F0F0" />
    </g>
    <Texto x={300} y={760} size={120} color={C.red} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿y si bebes agua de mar?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.rodeado], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Rodeado de agua, pero beberla te puede matar de sed + bucle abierto (cómo beben las aves marinas)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.rodeado, T.sal], [1, 1.05])}>
      <Inicio t={t} q={0} />
      <Tarjeta x={190} y={620} w={700} h={100} op={aparece(t, T.rodeado + 1.2)}>
        <Texto x={540} y={686} size={42} color={C.red}>
          te puede matar de sed
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.sal} texto="cómo beben las aves marinas: al final" />
    </Lienzo>
  );
};

// C. 35 g de sal por litro; los riñones no hacen la orina tan salada: para eliminar la sal de 1 L necesitas orinar más de 1 L
export const Rinones: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const vaso = (x: number, nivel: number, col: string, txt: string, op: number) => (
    <g opacity={op}>
      <path d={`M ${x - 110} 900 L ${x - 90} 1300 L ${x + 90} 1300 L ${x + 110} 900`} stroke="#E8F0F8" strokeWidth={6} fill="none" />
      <path d={`M ${x - 110 + 20 * (1 - nivel)} ${1300 - 400 * nivel} L ${x - 90} 1300 L ${x + 90} 1300 L ${x + 110 - 20 * (1 - nivel)} ${1300 - 400 * nivel} Z`} fill={col} opacity={0.8} />
      <Texto x={x} y={1370} size={34} color={C.white}>
        {txt}
      </Texto>
    </g>
  );
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.sal, T.trago], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#0E1E38" />
        {vaso(300, 0.8, MAR, "1 L de mar", aparece(t, T.sal))}
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x={240 + ((i * 37) % 120)} y={1000 + ((i * 61) % 260)} width={12} height={12} fill={SAL} opacity={aparece(t, T.sal + 0.4)} />
        ))}
        {vaso(780, t < T.orinar ? 0.5 : interpolate(t, [T.orinar, T.orinar + 1], [0.5, 0.95], clamp), "#E8C83A", t < T.orinar ? "orina" : "+1 L de orina", aparece(t, T.rinones))}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.sal)}>
          {t < T.rinones ? "35 g de sal por litro" : t < T.orinar ? "tus riñones no llegan a tanto" : "orinarías más de lo que bebes"}
        </Texto>
        <Tarjeta x={290} y={760} w={500} h={90} op={aparece(t, T.salada)}>
          <Texto x={540} y={820} size={38} color={C.yellow}>
            orina menos salada que el mar
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.orinar} x={780} y={1000} tam={110} color={C.yellow} />
    </>
  );
};

// D. Cada trago te quita más agua de la que te da; tus células se secan y la sed empeora
export const Celulas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const seca = interpolate(t, [T.celulas, T.celulas + 1.5], [1, 0.6], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.trago, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#2A1A2A" />
        {[[340, 1000], [720, 980], [520, 1260]].map(([x, y], i) => (
          <g key={i}>
            <ellipse cx={x} cy={y} rx={150 * seca} ry={120 * seca} fill="#E87A8A" opacity={0.8} />
            <circle cx={x} cy={y} r={36} fill="#A83A5A" />
            {t > T.celulas &&
              Array.from({ length: 3 }, (_, k) => {
                const p = ((t - T.celulas) * 0.8 + k / 3) % 1;
                return <circle key={k} cx={x + Math.cos(k * 2) * (150 + p * 120)} cy={y + Math.sin(k * 2) * (120 + p * 100)} r={8} fill={C.cyan} opacity={1 - p} />;
              })}
          </g>
        ))}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.trago)}>
          {t < T.celulas ? "cada trago te quita agua" : "tus células se secan"}
        </Texto>
        <Cruz x={880} y={1300} s={60} op={aparece(t, T.celulas + 1)} />
      </Lienzo>
      <Destello t={t} d={T.trago} x={540} y={1100} tam={110} color={C.red} />
    </>
  );
};

// E. ¿Y las aves marinas? Glándulas de sal sobre los ojos: filtran la sal y la expulsan por el pico, gota a gota
export const Aves: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#8AC8F0" />
        <g transform="translate(500 1100)">
          <ellipse cx={0} cy={60} rx={260} ry={150} fill="#F8F8F8" />
          <circle cx={200} cy={-100} r={110} fill="#F8F8F8" />
          <path d="M 300 -110 L 440 -80 L 300 -60 Z" fill={C.yellow} />
          <circle cx={240} cy={-120} r={14} fill="#1A1A1A" />
          <ellipse cx={220} cy={-170} rx={50} ry={22} fill={C.orange} opacity={aparece(t, T.glandulas)} />
          <path d="M -200 20 Q 0 -60 160 40" stroke="#B8C0C8" strokeWidth={14} fill="none" />
        </g>
        {t > T.pico &&
          Array.from({ length: 3 }, (_, i) => {
            const p = ((t - T.pico) * 0.7 + i / 3) % 1;
            return <path key={i} d={`M 940 ${1030 + p * 300} q -10 18 0 26 q 10 -8 0 -26 Z`} fill={SAL} stroke="#8AA8C8" strokeWidth={2} opacity={1 - p} />;
          })}
        <Texto x={540} y={650} size={44} color="#1A2A3A" op={aparece(t, T.yp)}>
          {t < T.gaviotas ? "¿y las aves marinas?" : "glándulas de sal sobre los ojos"}
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.pico - 0.4)}>
          <Texto x={540} y={1466} size={40} color={C.orange}>
            expulsan la sal por el pico
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.glandulas} x={720} y={930} r={220} color={C.orange} />
    </>
  );
};

// F. Cierre: por eso no debes beber agua de mar (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
