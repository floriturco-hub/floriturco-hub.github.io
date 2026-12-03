import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cruz, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/torresviento/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Badgir (atrapavientos) persas: captan brisa arriba, sacan aire caliente, enfrían con qanats. Yazd.
export const T = {
  desierto: 2.65, // desierto
  iran: 3.13, // Irán
  torres: 4.66, // torres
  final: 6.62, // final
  llaman: 8.87, // llaman
  atrapavientos: 9.31, // atrapavientos
  aberturas: 11.49, // aberturas
  brisa: 12.62, // brisa
  arriba: 14.40, // arriba
  empujan: 16.11, // empujan
  casa: 17.71, // casa
  mismo: 18.55, // mismo
  caliente: 19.64, // caliente
  sube: 21.02, // sube
  escapa: 21.64, // escapa
  canales: 25.05, // canales
  evaporarse: 26.84, // evaporarse
  enfrian: 28.00, // enfrían
  todo: 29.53, // Todo
  electricidad: 30.62, // electricidad
  yc: 32.36, // ¿Y
  yazd: 33.38, // Yazd
  cientos: 35.27, // cientos
  eso: 36.80, // eso
  fin: 39.56, // FIN
};

const ADOBE = "#D8B080";
const ADOBE2 = "#B88A5A";

// Corte de una casa con torre de viento; flujos según fases
const Casa: React.FC<{ readonly t: number; readonly entra: number; readonly sale: number; readonly agua?: number }> = ({ t, entra, sale, agua = 0 }) => (
  <g>
    <rect x={-60} y={560} width={1200} height={960} fill="#F0C880" />
    <rect x={-60} y={1380} width={1200} height={140} fill="#C8A060" />
    <rect x={200} y={1000} width={680} height={380} fill={ADOBE} />
    <rect x={240} y={1040} width={600} height={300} fill="#F4E4C8" />
    <rect x={620} y={640} width={160} height={400} fill={ADOBE2} />
    <rect x={650} y={680} width={30} height={90} fill="#3A2A1A" />
    <rect x={720} y={680} width={30} height={90} fill="#3A2A1A" />
    <line x1={700} y1={680} x2={700} y2={1040} stroke="#8A6A3A" strokeWidth={6} />
    <g opacity={entra}>
      {[0, 1, 2].map((i) => {
        const k = (t * 0.8 + i / 3) % 1;
        const y = 720 + k * 520;
        const x = y < 1040 ? 665 : 665 - (y - 1040) * 1.2;
        return <circle key={i} cx={x} cy={Math.min(y, 1280)} r={14} fill={C.cyan} />;
      })}
      <Flecha x1={460} y1={720} x2={640} y2={720} color={C.cyan} />
    </g>
    <g opacity={sale}>
      {[0, 1, 2].map((i) => {
        const k = (t * 0.8 + i / 3) % 1;
        const y = 1280 - k * 560;
        return <circle key={i} cx={735} cy={Math.max(y, 700)} r={14} fill="#FF6A3A" />;
      })}
      <Flecha x1={790} y1={720} x2={960} y2={660} color="#FF6A3A" />
    </g>
    <g opacity={agua}>
      <rect x={-60} y={1440} width={1200} height={40} fill="#3A8AD8" />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M ${300 + i * 120} 1440 q 10 -30 0 -60`} stroke="#9AD0F0" strokeWidth={5} fill="none" opacity={0.5 + 0.4 * Math.sin(t * 3 + i)} />
      ))}
    </g>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Casa t={t} entra={1} sale={1} />
    <Texto x={400} y={900} size={140} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿aire acondicionado de hace siglos?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.desierto], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.cyan} />
    </>
  );
};

// B. Desierto de Irán: casas con torres altas en el techo + bucle abierto (la ciudad)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.desierto, T.llaman], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#F0C880" />
      <rect x={-60} y={1300} width={1200} height={220} fill="#D8A860" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${120 + i * 240} 0)`}>
          <rect x={0} y={1080} width={200} height={220} fill={ADOBE} />
          <rect x={120} y={interpolate(t, [T.torres, T.torres + 0.6], [1080, 860 - (i % 2) * 60], clamp)} width={60} height={300} fill={ADOBE2} />
        </g>
      ))}
      <Tarjeta x={240} y={600} w={600} h={110} op={aparece(t, T.desierto)}>
        <Texto x={540} y={672} size={44} color={C.yellow}>
          desierto de Irán
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.llaman} texto="la ciudad que aún las usa: al final" />
    </Lienzo>
  );
};

// C. Atrapavientos: aberturas arriba capturan la brisa (más fuerte arriba) y la empujan hacia la casa
export const Brisa: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.llaman, T.mismo], [1, 1.05])}>
        <Casa t={t} entra={aparece(t, T.empujan)} sale={0} />
        <Tarjeta x={190} y={590} w={540} h={100} op={aparece(t, T.atrapavientos)}>
          <Texto x={460} y={656} size={44} color={C.yellow}>
            atrapavientos
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.brisa) * (1 - aparece(t, T.empujan))}>
          <Flecha x1={200} y1={760} x2={600} y2={760} color={C.cyan} grosor={12} />
          <Flecha x1={200} y1={1300} x2={360} y2={1300} color={C.cyan} grosor={4} op={0.6} />
        </g>
        <Texto x={300} y={850} size={34} color={C.white} op={aparece(t, T.arriba) * (1 - aparece(t, T.empujan))}>
          arriba sopla más fuerte
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.empujan} x={665} y={720} tam={70} color={C.cyan} />
    </>
  );
};

// D. A la vez, el aire caliente de las habitaciones sube y escapa por otra abertura
export const Sale: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.mismo, T.canales], [1, 1.05])}>
      <Casa t={t} entra={1} sale={aparece(t, T.sube)} />
      <Texto x={540} y={1200} size={40} color="#FF6A3A" op={aparece(t, T.caliente)}>
        aire caliente
      </Texto>
      <Texto x={540} y={640} size={40} color={C.white} op={aparece(t, T.escapa)}>
        entra fresco, sale caliente
      </Texto>
    </Lienzo>
  );
};

// E. Algunas pasan el aire sobre canales de agua subterránea: al evaporarse la enfrían más. Sin electricidad ni motores
export const Agua: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.canales, T.yc], [1, 1.05])}>
        <Casa t={t} entra={1} sale={1} agua={aparece(t, T.canales)} />
        <Texto x={540} y={1240} size={38} color={C.cyan} op={aparece(t, T.enfrian)}>
          ¡aún más fresco!
        </Texto>
        <g opacity={aparece(t, T.electricidad)}>
          <Tarjeta x={140} y={600} w={800} h={100}>
            <Texto x={540} y={666} size={40} color={C.yellow}>
              sin electricidad ni motores
            </Texto>
          </Tarjeta>
          <Cruz x={260} y={850} s={60} op={1} />
        </g>
      </Lienzo>
      <Onda t={t} d={T.evaporarse} x={540} y={1440} r={300} color={C.cyan} />
    </>
  );
};

// F. ¿Y la ciudad? Yazd (Irán) todavía tiene cientos de torres
export const Yazd: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yc, T.eso], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#F0B870" />
        {Array.from({ length: 16 }, (_, i) => {
          const x = 20 + (i % 8) * 135;
          const fila = Math.floor(i / 8);
          const h = 200 + ((i * 53) % 140);
          return (
            <g key={i} opacity={aparece(t, T.yazd + (i % 8) * 0.08)}>
              <rect x={x} y={1500 - fila * 160 - 120} width={120} height={120} fill={fila ? ADOBE2 : ADOBE} />
              <rect x={x + 40} y={1500 - fila * 160 - 120 - h * 0.6} width={44} height={h * 0.6} fill={fila ? "#9A6A3A" : ADOBE2} />
            </g>
          );
        })}
        <Tarjeta x={290} y={600} w={500} h={110} op={aparece(t, T.yazd)}>
          <Texto x={540} y={672} size={50} color={C.yellow}>
            Yazd, Irán
          </Texto>
        </Tarjeta>
        <Texto x={540} y={790} size={40} color={C.white} op={aparece(t, T.cientos)}>
          cientos de torres
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.yazd} x={540} y={1100} n={20} color={C.yellow} semilla="yazd" />
    </>
  );
};

// G. Cierre: por eso es aire acondicionado de hace siglos (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
