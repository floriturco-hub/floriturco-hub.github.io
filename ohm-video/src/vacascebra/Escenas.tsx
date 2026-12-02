import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/vacascebra/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11).
export const T = {
  cebra: 1.22, // cebra
  en: 2.06, // En
  japon: 2.28, // Japón
  pintaron: 3.64, // pintaron
  blancas: 4.46, // blancas
  negras: 5.44, // negras
  y: 5.86, // y
  final: 6.34, // final
  picaduras: 7.66, // picaduras
  moscas: 9.50, // moscas
  ganado: 10.38, // ganado
  molestan: 11.28, // molestan
  coman: 13.04, // coman
  descansen: 13.94, // descansen
  leche: 15.48, // leche
  y2: 15.80, // y
  insecticidas: 17.62, // insecticidas
  cientificos: 19.02, // científicos
  cebras: 20.42, // cebras
  compararon: 22.54, // compararon
  blancas2: 23.94, // blancas
  negras2: 26.00, // negras
  sin: 27.00, // sin
  las: 27.70, // Las
  recibieron: 29.08, // recibieron
  mitad: 30.24, // mitad
  sacudian: 31.44, // sacudían
  teoria: 33.20, // teoría
  confunden: 34.46, // confunden
  aterrizar: 36.62, // aterrizar
  eso: 37.66, // eso
  fin: 39.06, // FIN
};

const NEGRO = "#26222C";

// Vaca de perfil; rayas: 0..1 (cuánto se han pintado), colorRaya; cola = sacudida
const Vaca: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rayas?: number; readonly colorRaya?: string; readonly cola?: number; readonly id: string }> = ({
  x, y, s = 1, rayas = 0, colorRaya = "#F2F2F2", cola = 0, id,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={210} rx={230} ry={18} fill="#000" opacity={0.25} />
    {[-150, -100, 110, 160].map((dx) => (
      <rect key={dx} x={dx - 20} y={60} width={40} height={150} rx={12} fill={NEGRO} />
    ))}
    <path d={`M -200 -40 Q -250 ${20 + cola * 40} -240 ${110 + cola * 20}`} stroke={NEGRO} strokeWidth={12} fill="none" strokeLinecap="round" />
    <defs>
      <clipPath id={`cuerpo${id}`}>
        <rect x={-210} y={-90} width={420} height={190} rx={80} />
      </clipPath>
    </defs>
    <rect x={-210} y={-90} width={420} height={190} rx={80} fill={NEGRO} />
    <g clipPath={`url(#cuerpo${id})`}>
      {new Array(9).fill(0).map((_, i) => {
        const vis = rayas * 9 - i;
        return vis > 0 ? (
          <path key={i} d={`M ${-200 + i * 48} -100 q 20 100 -6 210 l 22 0 q 26 -110 4 -210 Z`} fill={colorRaya} opacity={Math.min(1, vis)} />
        ) : null;
      })}
    </g>
    <ellipse cx={60} cy={100} rx={46} ry={26} fill="#E8A0B0" />
    {/* cabeza */}
    <g transform="translate(230 -60)">
      <rect x={-30} y={-40} width={110} height={140} rx={40} fill={NEGRO} />
      <rect x={10} y={60} width={80} height={56} rx={26} fill="#E8A0B0" />
      <path d="M -20 -40 Q -40 -80 -10 -70" stroke="#E9E0C8" strokeWidth={12} fill="none" strokeLinecap="round" />
      <path d="M 60 -40 Q 80 -80 50 -70" stroke="#E9E0C8" strokeWidth={12} fill="none" strokeLinecap="round" />
      <circle cx={46} cy={6} r={9} fill="#FFFFFF" />
    </g>
  </g>
);

// Moscas zumbando alrededor de (cx, cy)
const Moscas: React.FC<{ readonly t: number; readonly cx: number; readonly cy: number; readonly n: number; readonly semilla: string; readonly r?: number; readonly op?: number }> = ({ t, cx, cy, n, semilla, r = 260, op = 1 }) => (
  <g opacity={op}>
    {new Array(n).fill(0).map((_, i) => {
      const a = t * (1.5 + random(`${semilla}v${i}`)) + i * 2.1;
      const rr = r * (0.5 + 0.5 * random(`${semilla}r${i}`));
      const x = cx + Math.cos(a) * rr;
      const y = cy + Math.sin(a * 1.3) * rr * 0.6;
      return (
        <g key={i} transform={`translate(${x} ${y})`}>
          <ellipse cx={-6} cy={-8} rx={9} ry={5} fill="#DFF4FF" opacity={0.6 + 0.3 * Math.sin(t * 40 + i)} />
          <ellipse cx={6} cy={-8} rx={9} ry={5} fill="#DFF4FF" opacity={0.6 + 0.3 * Math.cos(t * 40 + i)} />
          <ellipse cx={0} cy={0} rx={9} ry={7} fill="#1A1A1A" />
        </g>
      );
    })}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={1240} width={1200} height={280} fill="#3B6E2E" />
    <Vaca x={500} y={1030} s={1.4} rayas={1} id="ini" cola={Math.sin(t * 3) * 0.5} />
    <Texto x={540} y={640} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué pintan vacas de cebra?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.en], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. En Japón pintaron rayas blancas sobre vacas negras
export const Japon: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const rayas = interpolate(t, [T.pintaron, T.negras + 0.3], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.en, T.y], [1, 1.05])}>
        <rect x={-60} y={1240} width={1200} height={280} fill="#3B6E2E" />
        <Vaca x={500} y={1030} s={1.4} rayas={rayas} id="jap" />
        {/* brocha */}
        <g transform={`translate(${220 + rayas * 560} ${900 + 30 * Math.sin(t * 10)}) rotate(-30)`} opacity={aparece(t, T.pintaron) * (1 - aparece(t, T.negras + 0.3))}>
          <rect x={-12} y={-160} width={24} height={140} rx={10} fill="#C89A6A" />
          <rect x={-22} y={-30} width={44} height={50} rx={8} fill="#F2F2F2" />
        </g>
        <Tarjeta x={290} y={540} w={500} h={110} op={aparece(t, T.japon - 0.1)}>
          <Texto x={540} y={612} size={52} color={C.yellow}>
            Japón
          </Texto>
        </Tarjeta>
        <Texto x={540} y={720} size={36} color={C.white} op={aparece(t, T.blancas)}>
          rayas blancas sobre vacas negras
        </Texto>
      </Lienzo>
    </>
  );
};

// C. Bucle abierto: cuántas picaduras se ahorran
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.y, T.moscas], [1, 1.05])}>
        <rect x={-60} y={1240} width={1200} height={280} fill="#3B6E2E" />
        <Vaca x={500} y={1030} s={1.4} rayas={1} id="buc" />
        <Moscas t={t} cx={500} cy={950} n={8} semilla="b" op={aparece(t, T.picaduras)} />
        <BucleAbierto t={t} d={T.final} hasta={T.moscas} texto="cuántas picaduras se ahorran: al final" />
      </Lienzo>
    </>
  );
};

// D. Las moscas hacen que coman menos, descansen peor y den menos leche
export const Moscario: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const icono = (i: number, d: number, texto: string, dibujo: React.ReactNode) => (
    <g opacity={aparece(t, d)}>
      <Tarjeta x={60 + i * 330} y={1240} w={300} h={240} />
      <g transform={`translate(${210 + i * 330} 1330)`}>{dibujo}</g>
      <Flecha x1={300 + i * 330} y1={1280} x2={300 + i * 330} y2={1360} color={C.red} grosor={7} />
      <Texto x={210 + i * 330} y={1450} size={32} color={C.white}>
        {texto}
      </Texto>
    </g>
  );
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.moscas, T.y2], [1, 1.04])}>
        <Vaca x={500} y={860} s={1.1} id="mos" cola={Math.sin(t * 9)} />
        <Moscas t={t} cx={500} cy={820} n={16} semilla="m" r={300} op={aparece(t, T.moscas)} />
        <Texto x={540} y={560} size={40} color={C.white} op={aparece(t, T.molestan)}>
          no solo molestan...
        </Texto>
        {icono(0, T.coman, "come menos", <path d="M -40 10 L 40 10 Q 30 50 0 50 Q -30 50 -40 10 Z M -10 -40 Q 0 -10 -6 6 M 10 -40 Q 18 -10 8 6" fill="#3DBE6A" stroke="#3DBE6A" strokeWidth={6} />)}
        {icono(1, T.descansen, "descansa peor", <Texto x={0} y={20} size={60} color={C.purpleLight}>Zz</Texto>)}
        {icono(2, T.leche, "menos leche", <path d="M -26 -50 L 26 -50 L 26 -30 L 36 -10 L 36 50 L -36 50 L -36 -10 L -26 -30 Z" fill="#F2F6FF" />)}
      </Lienzo>
    </>
  );
};

// E. Y para espantarlas se usan insecticidas
export const Insecticida: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.y2, T.cientificos], [1, 1.05])}>
        <Vaca x={560} y={1060} s={1.2} id="ins" />
        <g transform="translate(160 900) rotate(-20)" opacity={aparece(t, T.y2)}>
          <rect x={-50} y={-120} width={100} height={240} rx={20} fill="#D8DCE6" />
          <rect x={-50} y={-40} width={100} height={70} fill={C.red} />
          <rect x={-20} y={-160} width={40} height={40} rx={6} fill="#8A90A4" />
        </g>
        <Particulas t={t} d={T.insecticidas - 0.4} x={220} y={760} n={60} semilla="ins" angulo={-10} apertura={40} velocidad={520} gravedad={60} vida={1.1} duracion={1.6} tam={8} colores={["#BFE8C8", "#E8F2D0"]} brillo={false} />
        <Texto x={540} y={600} size={44} color={C.white} op={aparece(t, T.insecticidas)}>
          insecticidas
        </Texto>
      </Lienzo>
    </>
  );
};

// F. Las cebras atraen menos moscas: compararon rayas blancas, rayas negras y sin pintar
export const Grupos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const comp = aparece(t, T.compararon - 0.2);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cientificos, T.las], [1, 1.04])}>
        <g opacity={1 - comp}>
          <g transform="translate(540 1000) scale(1.3)">
            <ellipse cx={0} cy={0} rx={200} ry={100} fill="#F2F2F2" />
            {new Array(9).fill(0).map((_, i) => (
              <path key={i} d={`M ${-180 + i * 44} -90 q 18 90 -6 180 l 18 0 q 24 -90 4 -180 Z`} fill="#1A1A1A" />
            ))}
          </g>
          <Moscas t={t} cx={540} cy={1000} n={4} semilla="z" r={360} />
          <Texto x={540} y={660} size={40} color={C.white} op={aparece(t, T.cebras)}>
            las cebras atraen menos moscas
          </Texto>
        </g>
        <g opacity={comp}>
          {[
            ["blancas", T.blancas2, "#F2F2F2", 1],
            ["negras", T.negras2, "#3A3640", 1],
            ["sin pintar", T.sin, "#F2F2F2", 0],
          ].map(([txt, d, col, r], i) => (
            <g key={i} opacity={aparece(t, T.compararon + i * 0.2)}>
              <Vaca x={500} y={760 + i * 280} s={0.55} rayas={r as number} colorRaya={col as string} id={`g${i}`} />
              <Texto x={860} y={790 + i * 280} size={36} color={C.white} op={aparece(t, d as number)}>
                {txt as string}
              </Texto>
            </g>
          ))}
        </g>
      </Lienzo>
    </>
  );
};

// G. Las de rayas blancas recibieron menos de la mitad de las moscas y se sacudían mucho menos
export const Resultado: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const vals = [0.42, 0.85, 1];
  const k = interpolate(t, [T.recibieron, T.mitad + 0.3], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.las, T.teoria], [1, 1.04])}>
        <Texto x={540} y={580} size={40} color={C.white}>
          moscas por vaca
        </Texto>
        {["blancas", "negras", "sin pintar"].map((n, i) => (
          <g key={n}>
            <Texto x={120} y={760 + i * 170} size={34} color={C.white} anchor="start">
              {n}
            </Texto>
            <rect x={120} y={780 + i * 170} width={840} height={50} rx={25} fill="#2A2440" />
            <rect x={120} y={780 + i * 170} width={840 * vals[i] * k} height={50} rx={25} fill={i === 0 ? C.cyan : C.red} />
          </g>
        ))}
        <Cifra x={540} y={1360} texto="< 50 %" sub="se sacudían mucho menos" op={aparece(t, T.mitad)} color={C.cyan} w={560} />
      </Lienzo>
      <Destello t={t} d={T.mitad} x={480} y={760} tam={90} color={C.cyan} />
    </>
  );
};

// H. Las rayas confunden la vista de las moscas cuando intentan aterrizar
export const Teoria: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = interpolate(t, [T.teoria, T.aterrizar + 0.6], [0, 1], clamp);
  const fx = 200 + 560 * p;
  const fy = 640 + 520 * p + Math.sin(t * 9) * 80 * aparece(t, T.confunden);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.teoria, T.eso], [1, 1.05])}>
        <g transform="translate(540 1300)">
          <rect x={-480} y={-160} width={960} height={320} rx={40} fill={NEGRO} />
          {new Array(12).fill(0).map((_, i) => (
            <rect key={i} x={-470 + i * 80} y={-160} width={36} height={320} fill="#F2F2F2" opacity={0.95} />
          ))}
        </g>
        <polyline
          points={new Array(30).fill(0).map((_, i) => {
            const q = (i / 29) * p;
            return `${200 + 560 * q},${640 + 520 * q + Math.sin((T.teoria + q * 4) * 9) * 80 * aparece(t, T.confunden)}`;
          }).join(" ")}
          fill="none"
          stroke={C.yellow}
          strokeWidth={4}
          strokeDasharray="10 10"
          opacity={0.7}
        />
        <g transform={`translate(${fx} ${fy}) scale(3)`}>
          <ellipse cx={-6} cy={-8} rx={9} ry={5} fill="#DFF4FF" opacity={0.8} />
          <ellipse cx={6} cy={-8} rx={9} ry={5} fill="#DFF4FF" opacity={0.8} />
          <ellipse cx={0} cy={0} rx={9} ry={7} fill="#1A1A1A" />
        </g>
        <Texto x={fx + 80} y={fy - 60} size={60} color={C.yellow} op={aparece(t, T.confunden)}>
          ?
        </Texto>
        <Texto x={540} y={580} size={40} color={C.white} op={aparece(t, T.confunden)}>
          las rayas confunden su vista
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.aterrizar} x={760} y={1150} r={160} color={C.yellow} />
    </>
  );
};

// I. Cierre: por eso pintan vacas de cebra (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
