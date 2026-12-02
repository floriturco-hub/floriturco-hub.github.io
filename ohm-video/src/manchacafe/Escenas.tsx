import { interpolate, random } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Flecha, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/manchacafe/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Efecto anillo de café (Deegan y colaboradores, 1997).
export const T = {
  anillo: 1.08, // anillo
  seca: 2.08, // seca
  circulo: 3.36, // círculo
  limpio: 5.12, // limpio
  final: 6.14, // final
  evitarlo: 7.00, // evitarlo
  mientras: 7.92, // Mientras
  borde: 9.42, // borde
  evapora: 9.90, // evapora
  pegado: 12.68, // pegado
  encogerse: 14.22, // encogerse
  fluye: 16.58, // fluye
  reemplazar: 17.88, // reemplazar
  corriente: 19.72, // corriente
  particulas: 21.38, // partículas
  orilla: 22.78, // orilla
  acumulan: 23.66, // acumulan
  llama: 24.58, // llama
  tinta: 27.90, // tinta
  como2: 28.66, // Cómo
  alargadas: 30.40, // alargadas
  jabon: 31.84, // jabón
  pareja: 34.18, // pareja
  eso: 35.02, // eso
  fin: 36.60, // FIN
};

const CAFE = "#7A4A2A";
const MESA = "#C8A880";

// Mancha vista desde arriba: anillo = 0 (pareja) .. 1 (borde oscuro, centro claro)
const Mancha: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly anillo: number; readonly humeda?: number }> = ({ x, y, r, anillo, humeda = 0 }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={CAFE} opacity={0.35 + 0.3 * humeda - 0.2 * anillo} />
    <circle cx={x} cy={y} r={r} fill="none" stroke="#4A2410" strokeWidth={6 + 18 * anillo} opacity={0.3 + 0.7 * anillo} />
    {humeda > 0 ? <ellipse cx={x - r * 0.3} cy={y - r * 0.35} rx={r * 0.3} ry={r * 0.12} fill="#FFFFFF" opacity={0.3 * humeda} /> : null}
  </g>
);

const Mesa: React.FC = () => (
  <g>
    <rect x={-60} y={560} width={1200} height={960} fill={MESA} />
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} d={`M -60 ${660 + i * 190} Q 540 ${630 + i * 190} 1140 ${670 + i * 190}`} stroke="#B8946A" strokeWidth={5} fill="none" opacity={0.7} />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Mesa />
    <Mancha x={540} y={1060} r={230} anillo={1} />
    <Texto x={540} y={1110} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
    <Mancha x={880} y={760} r={70} anillo={0.6 + 0.2 * Math.sin(t)} />
  </>
);

// A. Gancho: ¿por qué el café deja anillo?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.seca], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#C89A6A" />
    </>
  );
};

// B. Una gota se seca y queda un círculo oscuro con el centro casi limpio + bucle abierto (cómo evitarlo)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.seca, T.limpio + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.seca, T.mientras], [1, 1.05])}>
        <Mesa />
        <Mancha x={540} y={1060} r={230} anillo={k} humeda={1 - k} />
        <Texto x={540} y={1380} size={38} color="#2A1A0A" op={aparece(t, T.limpio)}>
          borde oscuro, centro casi limpio
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.mientras} texto="cómo evitarlo: al final" />
      </Lienzo>
    </>
  );
};

// C. El borde se evapora más rápido, pero está pegado y no se encoge: el líquido del centro fluye hacia afuera
export const Evapora: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mientras, T.corriente], [1, 1.04])}>
        <rect x={-60} y={1100} width={1200} height={420} fill={MESA} />
        {/* gota de perfil */}
        <path d="M 160 1100 Q 540 860 920 1100 Z" fill={CAFE} opacity={0.8} />
        <g opacity={aparece(t, T.evapora)}>
          {[200, 330, 540, 750, 880].map((x, i) => {
            const fuerte = i === 0 || i === 4;
            return <Flecha key={x} x1={x} y1={fuerte ? 1060 : 960} x2={x} y2={fuerte ? 900 : 900} color="#BFE8FF" grosor={fuerte ? 9 : 4} op={fuerte ? 1 : 0.6} />;
          })}
          <Texto x={540} y={700} size={38} color="#BFE8FF">
            el borde se evapora más rápido
          </Texto>
        </g>
        <g opacity={aparece(t, T.pegado)}>
          {[160, 920].map((x) => (
            <g key={x}>
              <circle cx={x} cy={1100} r={14} fill={C.red} />
              <line x1={x} y1={1100} x2={x} y2={1150} stroke={C.red} strokeWidth={6} />
            </g>
          ))}
          <Texto x={540} y={1220} size={34} color="#2A1A0A">
            el borde está pegado a la mesa
          </Texto>
        </g>
        <g opacity={aparece(t, T.fluye)}>
          <Flecha x1={480} y1={1070} x2={240} y2={1085} color={C.yellow} grosor={7} />
          <Flecha x1={600} y1={1070} x2={840} y2={1085} color={C.yellow} grosor={7} />
          <Texto x={540} y={1320} size={36} color="#5A3A1A" op={aparece(t, T.reemplazar)}>
            el centro fluye hacia afuera
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// D. La corriente arrastra las partículas de café a la orilla, donde se acumulan
const PART = new Array(70).fill(0).map((_, i) => ({ a: random(`pa${i}`) * Math.PI * 2, r: Math.sqrt(random(`pr${i}`)) * 200 }));
export const Arrastre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.particulas, T.acumulan + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.corriente, T.llama], [1, 1.05])}>
        <Mesa />
        <circle cx={540} cy={1060} r={230} fill={CAFE} opacity={0.25} />
        {PART.map((p, i) => {
          const r = p.r + (222 - p.r) * k;
          return <circle key={i} cx={540 + Math.cos(p.a) * r} cy={1060 + Math.sin(p.a) * r} r={7} fill="#3A1A08" />;
        })}
        <Texto x={540} y={700} size={40} color="#2A1A0A" op={aparece(t, T.corriente)}>
          la corriente arrastra las partículas
        </Texto>
        <Texto x={540} y={1400} size={38} color="#2A1A0A" op={aparece(t, T.acumulan)}>
          ...y se acumulan en la orilla
        </Texto>
      </Lienzo>
    </>
  );
};

// E. Se llama efecto anillo de café; se estudia para imprimir con tinta
export const Efecto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.llama, T.como2], [1, 1.05])}>
        <Mesa />
        <Mancha x={540} y={1100} r={200} anillo={1} />
        <Tarjeta x={190} y={620} w={700} h={120} op={aparece(t, T.llama)}>
          <Texto x={540} y={698} size={46} color={C.yellow}>
            efecto anillo de café
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.tinta - 0.3)} transform="translate(860 860)">
          <rect x={-70} y={-40} width={140} height={80} rx={14} fill="#2A2F3A" />
          <path d="M -10 40 L 10 40 L 0 70 Z" fill="#2A2F3A" />
          <circle cx={0} cy={90 + ((t * 80) % 60)} r={10} fill="#3A6AD8" />
          <Texto x={0} y={-60} size={30} color="#2A1A0A">
            impresión
          </Texto>
        </g>
      </Lienzo>
      <Destello t={t} d={T.llama} x={860} y={630} tam={80} color={C.yellow} />
    </>
  );
};

// F. ¿Cómo evitarlo? Con partículas alargadas o un poco de jabón, la mancha queda pareja
export const Evitar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.como2, T.eso], [1, 1.05])}>
        <Mesa />
        <g opacity={aparece(t, T.alargadas)}>
          <circle cx={300} cy={1000} r={170} fill={CAFE} opacity={0.5} />
          {new Array(26).fill(0).map((_, i) => {
            const a = random(`ea${i}`) * Math.PI * 2;
            const r = Math.sqrt(random(`er${i}`)) * 150;
            return <ellipse key={i} cx={300 + Math.cos(a) * r} cy={1000 + Math.sin(a) * r} rx={18} ry={6} fill="#3A1A08" transform={`rotate(${random(`eg${i}`) * 180} ${300 + Math.cos(a) * r} ${1000 + Math.sin(a) * r})`} />;
          })}
          <Texto x={300} y={1230} size={32} color="#2A1A0A">
            partículas alargadas
          </Texto>
        </g>
        <g opacity={aparece(t, T.jabon)}>
          <circle cx={780} cy={1000} r={170} fill={CAFE} opacity={0.55} />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={740 + i * 40} cy={760 - ((t * 60 + i * 30) % 80)} r={20 + i * 6} fill="#DFF4FF" opacity={0.5} stroke="#FFFFFF" strokeWidth={3} />
          ))}
          <Texto x={780} y={1230} size={32} color="#2A1A0A">
            un poco de jabón
          </Texto>
        </g>
        <Texto x={540} y={700} size={48} color="#2A1A0A" op={aparece(t, T.como2) * (1 - aparece(t, T.pareja - 0.3))}>
          ¿cómo evitarlo?
        </Texto>
        <Visto x={540} y={1360} s={50} op={aparece(t, T.pareja)} />
        <Texto x={540} y={700} size={40} color="#2A1A0A" op={aparece(t, T.pareja)}>
          la mancha queda pareja
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.pareja} x={540} y={1000} r={300} color="#3DDC84" />
    </>
  );
};

// G. Cierre: por eso el café deja anillo (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};

