import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/ombligopelusa/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Georg Steinhauser (Universidad de Viena, 2009) analizó 503 bolitas de su ombligo: fibras de
// algodón con polvo, células muertas, grasa y sudor; el vello abdominal, en espiral, arrastra las fibras hacia el ombligo.
export const T = {
  bolita: 3.85, // bolita
  final: 5.82, // final
  steinhauser: 9.93, // Steinhauser
  quinientas: 11.56, // quinientas
  fibras: 15.56, // fibras
  polvo: 16.95, // polvo
  pq: 19.13, // ¿Pero
  vello: 21.53, // vello
  circulos: 23.05, // círculos
  raspa: 25.96, // raspa
  embudo: 29.27, // embudo
  yp: 29.96, // ¿Y
  afeito: 31.75, // afeitó
  desaparecio: 33.31, // desapareció
  eso: 36.11, // eso
  fin: 37.38, // FIN
};

const PIEL = "#E8B890";
const FONDO = "#2A2238";
const PELUSA = "#7A8AB8";

// Barriga con ombligo; `vello` 0..1 muestra los pelos en espiral; `bola` 0..1 la pelusa
const Barriga: React.FC<{ readonly t: number; readonly vello?: number; readonly bola?: number }> = ({ t, vello = 0, bola = 1 }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={PIEL} />
    <ellipse cx={540} cy={1060} rx={500} ry={420} fill="#F0C8A0" />
    <g opacity={vello}>
      {Array.from({ length: 28 }, (_, i) => {
        const a = (i / 28) * Math.PI * 2;
        const r = 160 + (i % 4) * 60;
        const x = 540 + Math.cos(a) * r;
        const y = 1060 + Math.sin(a) * r * 0.85;
        return <path key={i} d={`M ${x} ${y} q ${-Math.sin(a) * 40} ${Math.cos(a) * 40} ${-Math.sin(a) * 50 - Math.cos(a) * 30} ${Math.cos(a) * 50 - Math.sin(a) * 30}`} stroke="#5A3A2A" strokeWidth={4} fill="none" />;
      })}
    </g>
    <ellipse cx={540} cy={1060} rx={56} ry={70} fill="#A8705A" />
    <ellipse cx={540} cy={1066} rx={36} ry={48} fill="#6A3A2A" />
    <g opacity={bola} transform={`translate(540 1066) rotate(${t * 20})`}>
      {Array.from({ length: 10 }, (_, i) => (
        <circle key={i} cx={14 * Math.cos(i * 2.3)} cy={14 * Math.sin(i * 2.3)} r={14} fill={PELUSA} />
      ))}
    </g>
  </>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Barriga t={t} />
    <Texto x={540} y={760} size={120} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿de dónde sale esta pelusa?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.bolita], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Mucha gente encuentra cada día una bolita de pelusa en el ombligo + bucle abierto (cómo se libró un científico)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.bolita, T.steinhauser], [1, 1.05])}>
      <Barriga t={t} />
      <Tarjeta x={190} y={640} w={700} h={100} op={aparece(t, T.bolita)}>
        <Texto x={540} y={706} size={42} color={C.white}>
          una bolita cada día
        </Texto>
      </Tarjeta>
      <BucleAbierto t={t} d={T.final} hasta={T.steinhauser} texto="cómo se libró un científico: al final" />
    </Lienzo>
  );
};

// C. Georg Steinhauser recogió más de 500 bolitas de su ombligo: fibras de camiseta con polvo, piel muerta y sudor
export const Analisis: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const ing = ["fibras de camiseta", "polvo", "piel muerta", "sudor"];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.steinhauser, T.pq], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill={FONDO} />
        <g opacity={1 - aparece(t, T.fibras)}>
          {Array.from({ length: 3 }, (_, i) => (
            <g key={i} transform={`translate(${300 + i * 240} 1200)`} opacity={aparece(t, T.quinientas + i * 0.2)}>
              <rect x={-80} y={-160} width={160} height={220} rx={16} fill="#CFE8F8" fillOpacity={0.35} stroke="#CFE8F8" strokeWidth={5} />
              <rect x={-90} y={-180} width={180} height={30} rx={8} fill="#8A6A4A" />
              {Array.from({ length: 9 }, (_, k) => (
                <circle key={k} cx={-50 + (k % 3) * 50} cy={30 - Math.floor(k / 3) * 46} r={20} fill={PELUSA} />
              ))}
            </g>
          ))}
          <Cifra x={540} y={850} texto="+500" sub="bolitas de su ombligo" op={aparece(t, T.quinientas)} />
        </g>
        <g opacity={aparece(t, T.fibras)}>
          {ing.map((w, i) => (
            <Tarjeta key={w} x={190} y={780 + i * 150} w={700} h={110} op={aparece(t, i === 0 ? T.fibras : T.polvo + (i - 1) * 0.6)}>
              <Texto x={540} y={852 + i * 150} size={42} color={i === 0 ? C.cyan : C.white}>
                {w}
              </Texto>
            </Tarjeta>
          ))}
        </g>
        <Texto x={540} y={650} size={44} color={C.white} op={aparece(t, T.steinhauser)}>
          el químico Georg Steinhauser
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.fibras} x={540} y={835} tam={100} color={C.cyan} />
    </>
  );
};

// D. ¿Por qué ahí? El vello crece en círculos alrededor del ombligo, raspa fibras y las arrastra al centro, como un embudo
export const Embudo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pq, T.yp], [1, 1.05])}>
        <Barriga t={t} vello={aparece(t, T.vello)} bola={aparece(t, T.embudo)} />
        {Array.from({ length: 8 }, (_, i) => {
          const p = ((t - T.raspa) * 0.35 + i / 8) % 1;
          const a = i * 0.8 + p * 4;
          const r = 420 * (1 - p);
          return (
            <line key={i} x1={540 + Math.cos(a) * r} y1={1060 + Math.sin(a) * r * 0.85} x2={540 + Math.cos(a) * r + 30} y2={1060 + Math.sin(a) * r * 0.85 + 8} stroke={PELUSA} strokeWidth={6} strokeLinecap="round" opacity={aparece(t, T.raspa) * (t > T.raspa ? 1 : 0)} />
          );
        })}
        <Texto x={540} y={650} size={44} color="#3A2018" op={aparece(t, T.pq)}>
          ¿por qué justo ahí?
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.circulos)}>
          <Texto x={540} y={1466} size={40} color={C.yellow}>
            vello en círculos: embudo
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Onda t={t} d={T.embudo} x={540} y={1066} r={200} color={C.cyan} />
    </>
  );
};

// E. ¿Y cómo se libró? Se afeitó la barriga y la pelusa desapareció hasta que el vello volvió a crecer
export const Afeito: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const x = interpolate(t, [T.afeito, T.afeito + 1.6], [120, 960], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}>
        <Barriga t={t} vello={t < T.afeito + 0.8 ? 1 : 0} bola={1 - aparece(t, T.desaparecio)} />
        <g transform={`translate(${x} 1060) rotate(-10)`} opacity={aparece(t, T.afeito) * (1 - aparece(t, T.afeito + 2))}>
          <rect x={-20} y={-220} width={40} height={200} rx={14} fill="#3A6AA8" />
          <rect x={-70} y={-30} width={140} height={40} rx={8} fill="#C8C8D0" />
        </g>
        <Texto x={540} y={650} size={44} color="#3A2018" op={aparece(t, T.yp)}>
          ¿cómo se libró?
        </Texto>
        <Tarjeta x={190} y={1400} w={700} h={100} op={aparece(t, T.desaparecio)}>
          <Texto x={540} y={1466} size={40} color={C.yellow}>
            ¡adiós pelusa!
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.desaparecio} x={540} y={1066} tam={110} color={C.white} />
    </>
  );
};

// F. Cierre: por eso sale esta pelusa (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
