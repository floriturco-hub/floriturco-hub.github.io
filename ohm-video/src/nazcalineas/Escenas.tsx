import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/nazcalineas/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Líneas de Nazca (Perú), ~500 a. C.-500 d. C.: piedras oxidadas apartadas sobre suelo claro;
// se conservan por la aridez y el poco viento. En 2024, un estudio con IA (Yamagata/IBM) halló 303 figuras nuevas.
export const T = {
  peru: 2.47, // Perú
  colibri: 3.20, // colibrí
  aire: 7.64, // aire
  final: 8.58, // final
  lineas: 12.07, // líneas
  hechas: 13.16, // hechas
  piedras: 17.38, // piedras
  apartaron: 19.49, // apartaron
  clara: 21.60, // clara
  trazaron: 23.27, // trazaron
  yp: 26.25, // ¿Y
  llueve: 28.22, // llueve
  viento: 28.91, // viento
  yt: 31.42, // ¿Y
  ia: 34.18, // inteligencia
  nuevas: 38.76, // nuevas
  eso: 39.85, // eso
  fin: 41.96, // FIN
};

const DESIERTO = "#A8643A";
const CLARO = "#E8D0A8";

// Colibrí de Nazca en trazo continuo (coordenadas locales, ~600 px)
const COLIBRI =
  "M 0 -260 L 0 -120 M 0 -120 L -30 -100 L -30 60 L 0 120 L 30 60 L 30 -100 Z M -30 -60 L -260 -20 L -250 10 L -30 -10 M 30 -60 L 260 -20 L 250 10 L 30 -10 M -14 120 L -40 230 M 0 120 L 0 240 M 14 120 L 40 230";

const Figura: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly p?: number; readonly op?: number; readonly color?: string }> = ({
  x, y, s = 1, p = 1, op = 1, color = CLARO,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d={COLIBRI} stroke={color} strokeWidth={12} fill="none" strokeLinejoin="round" strokeDasharray={3000} strokeDashoffset={3000 * (1 - p)} />
  </g>
);

const Desierto: React.FC = () => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={DESIERTO} />
    {Array.from({ length: 60 }, (_, i) => (
      <circle key={i} cx={(i * 131) % 1140} cy={570 + ((i * 97) % 940)} r={4 + (i % 3) * 2} fill="#7A4628" opacity={0.6} />
    ))}
    <line x1={-60} y1={1460} x2={1140} y2={620} stroke={CLARO} strokeWidth={8} opacity={0.6} />
    <line x1={100} y1={1520} x2={760} y2={560} stroke={CLARO} strokeWidth={6} opacity={0.5} />
  </>
);

const Avioneta: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-70} y={-10} width={140} height={20} rx={10} fill="#E8E8F0" />
    <rect x={-14} y={-60} width={28} height={120} rx={6} fill="#D0D0D8" />
    <rect x={-60} y={-24} width={20} height={48} rx={4} fill="#D0D0D8" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Desierto />
    <Figura x={540} y={1060} s={1.3} />
    <Avioneta x={200 + ((t * 80) % 800)} y={720} />
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿quién dibujó en el desierto?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.peru], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Sur del Perú: un colibrí, un mono y una araña que solo se ven desde el aire + bucle abierto (300 más)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.peru, T.lineas], [1, 1.05])}>
      <Desierto />
      <Figura x={540} y={1080} s={1.2} p={interpolate(t, [T.colibri - 0.3, T.aire], [0, 1], clamp)} />
      <Avioneta x={interpolate(t, [T.aire - 0.5, T.lineas], [1100, 700], clamp)} y={760} />
      <Texto x={540} y={650} size={46} color={C.white} op={aparece(t, T.peru)}>
        sur del Perú
      </Texto>
      <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.aire)}>
        <Texto x={540} y={1446} size={40} color={C.yellow}>
          solo se ve desde el aire
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.lineas} texto="cómo encontraron 300 más: al final" />
    </Lienzo>
  );
};

// C. Líneas de Nazca, de hace 2.000 años: apartaron las piedras rojizas y dejaron a la vista la tierra clara
export const Tecnica: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const aparta = interpolate(t, [T.apartaron, T.clara + 0.5], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.lineas, T.yp], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={CLARO} />
        {Array.from({ length: 70 }, (_, i) => {
          const x = (i % 10) * 116 - 20;
          const y = 760 + Math.floor(i / 10) * 100;
          const enSurco = Math.abs(x - 520) < 140;
          const dx = enSurco ? (x < 520 ? -1 : 1) * 160 * aparta : 0;
          return <ellipse key={i} cx={x + dx + 30} cy={y} rx={44} ry={30} fill={i % 2 ? "#8A4A2A" : "#7A3E22"} opacity={aparece(t, T.piedras)} />;
        })}
        <Texto x={540} y={650} size={44} color="#3A2010" op={aparece(t, T.lineas)}>
          líneas de Nazca
        </Texto>
        <Cifra x={540} y={900} texto="2.000 años" op={aparece(t, T.hechas) * (1 - aparece(t, T.piedras + 0.8))} w={560} />
        <Tarjeta x={190} y={1380} w={700} h={100} op={aparece(t, T.clara)}>
          <Texto x={540} y={1446} size={40} color={C.yellow}>
            debajo: tierra clara
          </Texto>
        </Tarjeta>
        <Figura x={880} y={900} s={0.45} op={aparece(t, T.trazaron)} color="#3A2010" p={interpolate(t, [T.trazaron, T.yp], [0, 1], clamp)} />
      </Lienzo>
      <Destello t={t} d={T.clara} x={540} y={1060} tam={100} color={C.white} />
    </>
  );
};

// D. ¿Y por qué siguen ahí? Casi nunca llueve y el viento a ras del suelo es muy débil
export const Duran: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.yp, T.yt], [1, 1.05])}>
      <Desierto />
      <Figura x={540} y={1120} s={0.9} />
      <circle cx={880} cy={740} r={80} fill={C.yellow} opacity={aparece(t, T.yp)} />
      <g opacity={aparece(t, T.llueve)}>
        <ellipse cx={260} cy={760} rx={110} ry={50} fill="#C8C8D0" />
        <Cruz x={260} y={760} s={70} />
      </g>
      <g opacity={aparece(t, T.viento)}>
        {[0, 1].map((i) => (
          <path key={i} d={`M ${300 + ((t * 40 + i * 300) % 500)} ${1420 + i * 30} q 20 -8 40 0`} stroke="#FFFFFF" strokeWidth={4} fill="none" opacity={0.5} />
        ))}
      </g>
      <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yp)}>
        ¿por qué siguen ahí?
      </Texto>
      <Tarjeta x={190} y={1300} w={700} h={100} op={aparece(t, T.viento)}>
        <Texto x={540} y={1366} size={40} color={C.yellow}>
          sin lluvia y casi sin viento
        </Texto>
      </Tarjeta>
    </Lienzo>
  );
};

// E. ¿Y los trescientos? En 2024, una IA revisó fotos aéreas y encontró más de 300 figuras nuevas
export const IA: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yt, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#141428" />
        {Array.from({ length: 12 }, (_, i) => {
          const x = 120 + (i % 4) * 220;
          const y = 760 + Math.floor(i / 4) * 200;
          const encontrado = [1, 4, 6, 9, 11].includes(i);
          const d = T.ia + 0.3 + i * 0.15;
          return (
            <g key={i} opacity={aparece(t, T.yt + i * 0.05)}>
              <rect x={x} y={y} width={180} height={160} fill={DESIERTO} />
              <Figura x={x + 90} y={y + 80} s={0.22} op={encontrado ? 1 : 0} />
              <rect x={x + 4} y={y + 4} width={172} height={152} fill="none" stroke={C.cyan} strokeWidth={6} opacity={encontrado ? aparece(t, d) : 0} />
            </g>
          );
        })}
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.yt)}>
          {"¿y los 300?"}
        </Texto>
        <Cifra x={540} y={1420} texto="+300" sub="figuras nuevas (2024)" op={aparece(t, T.nuevas)} color={C.cyan} />
      </Lienzo>
      <Onda t={t} d={T.nuevas} x={540} y={1100} r={320} color={C.cyan} />
    </>
  );
};

// F. Cierre: por eso sabemos quién dibujó en el desierto (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
