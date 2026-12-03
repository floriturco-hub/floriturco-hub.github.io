import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pinoinvierno/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Coníferas perennes: agujas con cutícula cerosa y poca superficie (menos transpiración con el
// suelo helado), azúcares como crioprotectores, copa cónica que deja resbalar la nieve. Cada aguja vive ~2-7 años.
export const T = {
  invierno: 2.11, // invierno
  final: 6.58, // final
  agujas: 10.11, // agujas
  cera: 11.64, // cera
  agua: 15.13, // agua
  congela: 16.14, // congela
  azucares: 19.64, // azúcares
  anticongelante: 21.02, // anticongelante
  cono: 22.69, // cono
  resbale: 23.89, // resbale
  fotosintesis: 27.42, // fotosíntesis
  nuevas: 30.76, // nuevas
  yp: 31.56, // ¿Y
  poco: 35.13, // poco
  anos: 37.31, // años
  eso: 38.18, // eso
  fin: 39.85, // FIN
};

const CIELO = "#C8D8E8";
const VERDE = "#1E6A3A";

const Pino: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly nieve?: number }> = ({ x, y, s = 1, nieve = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-22} y={260} width={44} height={90} fill="#6A4A2A" />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <path d={`M 0 ${-260 + i * 150} L ${150 + i * 50} ${-40 + i * 150} L ${-150 - i * 50} ${-40 + i * 150} Z`} fill={VERDE} />
        <path d={`M 0 ${-260 + i * 150} L ${60 + i * 20} ${-170 + i * 150} Q 0 ${-150 + i * 150} ${-60 - i * 20} ${-170 + i * 150} Z`} fill="#FFFFFF" opacity={nieve} />
      </g>
    ))}
  </g>
);

const Arbol: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`} stroke="#5A4A3A" strokeLinecap="round" fill="none">
    <line x1={0} y1={300} x2={0} y2={0} strokeWidth={20} />
    <path d="M 0 80 L -90 -40 M 0 40 L 80 -80 M -50 10 L -110 -10 M 40 -20 L 70 -130 M 0 0 L 0 -120" strokeWidth={10} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
    <rect x={-60} y={1360} width={1200} height={160} fill="#F4F8FC" />
    <Arbol x={200} y={1080} />
    <Arbol x={880} y={1080} />
    <Pino x={540} y={1040} s={1.1} />
    {Array.from({ length: 20 }, (_, i) => (
      <circle key={i} cx={(i * 113) % 1100} cy={580 + ((t * 80 + i * 47) % 900)} r={5} fill="#FFFFFF" />
    ))}
    <Texto x={820} y={720} size={120} color={"#2A6AC8"} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué el pino sigue verde?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.invierno], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. En invierno casi todos los árboles se quedan sin hojas, el pino no + bucle abierto (¿de verdad nunca las pierde?)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.invierno, T.agujas], [1, 1.05])}>
      <Inicio t={t} q={0} />
      <Tarjeta x={290} y={620} w={500} h={100} op={aparece(t, T.invierno + 0.5)}>
        <Texto x={540} y={686} size={44} color={"#2A6AC8"}>
          invierno
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.agujas} texto="¿nunca las pierde? al final" />
    </Lienzo>
  );
};

// C. Hojas en forma de aguja, cubiertas de cera, poca superficie: pierden poca agua con el suelo congelado
export const Agujas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const hielo = aparece(t, T.congela);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.agujas, T.azucares], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <path d="M 160 900 Q 300 760 440 900 Q 300 1040 160 900 Z" fill="#7AB84A" opacity={aparece(t, T.agujas)} />
        <Texto x={300} y={1100} size={34} color="#3A5A2A" op={aparece(t, T.agujas)}>
          hoja ancha
        </Texto>
        {Array.from({ length: 5 }, (_, i) => (
          <line key={i} x1={640 + i * 40} y1={780} x2={660 + i * 40} y2={1020} stroke={VERDE} strokeWidth={10} strokeLinecap="round" opacity={aparece(t, T.agujas + 0.4)} />
        ))}
        {Array.from({ length: 5 }, (_, i) => (
          <line key={i} x1={640 + i * 40} y1={780} x2={660 + i * 40} y2={1020} stroke="#E8F4FF" strokeWidth={16} strokeLinecap="round" opacity={0.35 * aparece(t, T.cera)} />
        ))}
        <Texto x={740} y={1100} size={34} color={VERDE} op={aparece(t, T.agujas + 0.4)}>
          agujas con cera
        </Texto>
        {Array.from({ length: 4 }, (_, i) => {
          const p = ((t - T.agua) * 0.7 + i / 4) % 1;
          return <path key={i} d={`M ${300 + (i - 1.5) * 40} ${880 - p * 200} q -10 16 0 24 q 10 -8 0 -24 Z`} fill={C.cyan} opacity={t > T.agua ? 1 - p : 0} />;
        })}
        <rect x={-60} y={1180} width={1200} height={340} fill={hielo > 0.5 ? "#D8EEFA" : "#6A4A2A"} />
        <Texto x={540} y={1300} size={40} color="#2A4A6A" op={hielo}>
          suelo congelado: no hay agua
        </Texto>
        <Texto x={540} y={650} size={44} color="#1A2A3A" op={aparece(t, T.agujas)}>
          pierden muy poca agua
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.cera} x={720} y={900} tam={100} color={C.white} />
    </>
  );
};

// D. Azúcares como anticongelante, forma de cono para que resbale la nieve; con hojas hace fotosíntesis en cuanto sale el sol
export const Trucos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const cae = interpolate(t, [T.resbale, T.resbale + 1.2], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.azucares, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={t > T.fotosintesis ? "#E8F0D8" : CIELO} />
        {t < T.cono ? (
          <g>
            <circle cx={540} cy={1060} r={260} fill="#2A7A4A" opacity={aparece(t, T.azucares)} />
            {Array.from({ length: 14 }, (_, i) => (
              <rect key={i} x={540 + Math.cos(i * 1.7 + t) * (60 + (i % 4) * 45) - 14} y={1060 + Math.sin(i * 1.7 + t) * (60 + (i % 4) * 45) - 14} width={28} height={28} rx={4} fill="#FFFFFF" opacity={aparece(t, T.azucares + 0.3)} />
            ))}
            <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.anticongelante)}>
              <Texto x={540} y={1446} size={42} color={"#2A6AC8"}>
                azúcar = anticongelante
              </Texto>
            </Tarjeta>
          </g>
        ) : (
          <g>
            <Pino x={540} y={1020} s={1} nieve={1 - cae} />
            {[-1, 1].map((d) => (
              <ellipse key={d} cx={540 + d * (120 + cae * 140)} cy={900 + cae * 420} rx={40} ry={18} fill="#FFFFFF" opacity={t > T.resbale ? 1 : 0} />
            ))}
            {t > T.fotosintesis && (
              <>
                <circle cx={920} cy={680} r={60} fill={C.yellow} />
                {Array.from({ length: 3 }, (_, i) => {
                  const p = ((t - T.fotosintesis) * 0.6 + i / 3) % 1;
                  return <line key={i} x1={880 - p * 260} y1={720 + p * 200} x2={860 - p * 260} y2={740 + p * 200} stroke={C.yellow} strokeWidth={8} strokeLinecap="round" />;
                })}
              </>
            )}
          </g>
        )}
        <Texto x={540} y={650} size={44} color="#1A2A3A" op={aparece(t, T.azucares)}>
          {t < T.cono ? "por dentro, azúcar" : t < T.fotosintesis ? "forma de cono: la nieve resbala" : "fotosíntesis apenas sale el sol"}
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.fotosintesis} x={540} y={900} tam={120} color={C.yellow} />
    </>
  );
};

// E. ¿Y de verdad nunca las pierde? Sí, pero poco a poco: cada aguja dura unos años
export const Pierde: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CIELO} />
        <Pino x={420} y={1040} s={0.9} nieve={0} />
        {t > T.poco &&
          Array.from({ length: 5 }, (_, i) => {
            const p = ((t - T.poco) * 0.35 + i / 5) % 1;
            return <line key={i} x1={300 + i * 60} y1={900 + p * 460} x2={312 + i * 60} y2={930 + p * 460} stroke="#B88A3A" strokeWidth={6} strokeLinecap="round" opacity={1 - p * 0.5} />;
          })}
        <Reloj x={850} y={1000} r={110} frac={(t * 0.3) % 1} color={"#2A6AC8"} op={aparece(t, T.anos - 0.6)} />
        <Texto x={540} y={650} size={44} color="#1A2A3A" op={aparece(t, T.yp)}>
          ¿de verdad nunca las pierde?
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.anos - 0.6)}>
          <Texto x={540} y={1466} size={42} color={C.orange}>
            cada aguja dura unos años
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.poco} x={420} y={1000} r={300} color={C.orange} />
    </>
  );
};

// F. Cierre: por eso el pino sigue verde (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
        <Inicio t={t} q={0} />
      </Lienzo>
      <Particulas t={t} d={T.eso} x={540} y={700} n={10} semilla="pi" velocidad={120} gravedad={60} vida={1} duracion={0.3} colores={["#FFFFFF"]} />
    </>
  );
};
