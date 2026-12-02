import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/salrosa/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Sin marcas.
export const T = {
  sana: 1.18, // sana
  mucha: 1.82, // Mucha
  triple: 2.80, // triple
  final: 4.08, // final
  color: 6.50, // color
  hierro: 7.66, // hierro
  clavo: 9.52, // clavo
  dicen: 10.12, // Dicen
  minerales: 11.48, // minerales
  cloruro: 13.48, // cloruro
  mesa: 15.40, // mesa
  demas: 18.32, // demás
  kilos: 21.64, // kilos
  dano: 24.46, // daño
  ademas: 25.10, // Además
  yodo: 26.80, // yodo
  rosa: 27.64, // rosa
  donde: 29.38, // dónde
  himalaya: 30.60, // Himalaya
  pakistan: 32.50, // Pakistán
  la: 34.88, // La
  fin: 36.50, // FIN
};

const ROSA = "#F2A0B8";
const BLANCA = "#F2F4F8";

// Montón de cristales de sal
const Monton: React.FC<{ readonly x: number; readonly y: number; readonly color: string; readonly s?: number; readonly semilla: string }> = ({ x, y, color, s = 1, semilla }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {new Array(34).fill(0).map((_, i) => {
      const a = random(`${semilla}a${i}`) * Math.PI;
      const r = random(`${semilla}r${i}`);
      const px = Math.cos(a) * 150 * r;
      const py = -Math.sin(a) * 90 * r;
      const w = 16 + random(`${semilla}w${i}`) * 18;
      return <rect key={i} x={px - w / 2} y={py - w / 2} width={w} height={w} rx={3} fill={color} opacity={0.75 + 0.25 * random(`${semilla}o${i}`)} transform={`rotate(${random(`${semilla}g${i}`) * 90} ${px} ${py})`} />;
    })}
  </g>
);

// Salero
const Salero: React.FC<{ readonly x: number; readonly y: number; readonly color: string; readonly s?: number }> = ({ x, y, color, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -70 -60 L 70 -60 L 80 160 Q 0 180 -80 160 Z" fill="#E9F2FF" opacity={0.35} stroke="#FFFFFF" strokeWidth={4} />
    <path d="M -68 10 L 68 10 L 78 156 Q 0 174 -78 156 Z" fill={color} />
    <path d="M -74 -60 Q 0 -150 74 -60 Z" fill="#C8CED8" />
    {[-30, 0, 30].map((dx) => (
      <circle key={dx} cx={dx} cy={-92} r={6} fill="#5A6070" />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Salero x={330} y={1000} color={ROSA} s={1.6} />
    <Salero x={760} y={1000} color={BLANCA} s={1.6} />
    <Particulas t={t % 1.4} d={0} x={330} y={830} n={16} semilla={`c${Math.floor(t / 1.4)}`} angulo={-90} apertura={50} velocidad={160} gravedad={300} vida={1.2} duracion={1.2} tam={5} colores={[ROSA]} brillo={false} />
    <Texto x={545} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿la sal rosa es más sana?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.mucha], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={ROSA} />
    </>
  );
};

// B. Mucha gente paga el triple + bucle abierto (de dónde sale de verdad)
export const Precio: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mucha, T.color], [1, 1.05])}>
        <Salero x={330} y={1000} color={ROSA} s={1.4} />
        <Salero x={760} y={1000} color={BLANCA} s={1.4} />
        <Cifra x={330} y={760} texto="$$$" op={aparece(t, T.triple - 0.3)} color={ROSA} w={300} />
        <Cifra x={760} y={760} texto="$" op={aparece(t, T.triple - 0.3)} color={C.white} w={300} />
        <Texto x={330} y={1360} size={44} color={ROSA} op={aparece(t, T.triple)}>
          ×3
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.color} texto="de dónde sale de verdad: al final" />
      </Lienzo>
    </>
  );
};

// C. Su color viene del óxido de hierro, como el óxido de un clavo
export const Color: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.color, T.dicen], [1, 1.06])}>
        <Monton x={540} y={1150} color={ROSA} s={2} semilla="col" />
        <Tarjeta x={240} y={560} w={600} h={130} op={aparece(t, T.hierro - 0.2)}>
          <Texto x={540} y={642} size={52} color="#E87A5A">
            óxido de hierro
          </Texto>
        </Tarjeta>
        {/* clavo oxidado */}
        <g transform="translate(540 820) rotate(-20)" opacity={aparece(t, T.clavo)}>
          <rect x={-200} y={-12} width={360} height={24} rx={6} fill="#A8583A" />
          <rect x={-220} y={-34} width={30} height={68} rx={6} fill="#8A4A30" />
          <path d="M 160 -12 L 210 0 L 160 12 Z" fill="#A8583A" />
          {[-140, -60, 30, 110].map((x) => (
            <circle key={x} cx={x} cy={0} r={10} fill="#D8703A" opacity={0.8} />
          ))}
        </g>
      </Lienzo>
      <Destello t={t} d={T.hierro} x={820} y={580} tam={90} color="#FFB08A" />
    </>
  );
};

// D. Dicen que tiene 84 minerales, pero es casi toda cloruro de sodio (98 %)
export const Minerales: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.cloruro, T.mesa + 0.6], [0, 0.98], clamp);
  const a = k * Math.PI * 2;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.dicen, T.demas], [1, 1.05])}>
        <g opacity={1 - aparece(t, T.cloruro - 0.3)}>
          <Cifra x={540} y={900} texto="84" sub="minerales, según la etiqueta" op={aparece(t, T.minerales - 0.3)} color={ROSA} w={560} />
        </g>
        <g opacity={aparece(t, T.cloruro - 0.3)}>
          <circle cx={540} cy={1000} r={260} fill={ROSA} opacity={0.4} />
          <path d={`M 540 1000 L 540 740 A 260 260 0 ${a > Math.PI ? 1 : 0} 1 ${540 + 260 * Math.sin(a)} ${1000 - 260 * Math.cos(a)} Z`} fill={BLANCA} />
          <Texto x={540} y={1030} size={90} color="#2A3448">
            {`${Math.round(k * 100)} %`}
          </Texto>
          <Texto x={540} y={640} size={44} color={C.white}>
            cloruro de sodio
          </Texto>
          <Texto x={540} y={1340} size={36} color={C.cyan} op={aparece(t, T.mesa)}>
            igual que la sal de mesa
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// E. Los demás minerales son tan pocos que tendrías que comer kilos (y eso sí hace daño)
export const Kilos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const montones = Math.min(6, Math.floor(interpolate(t, [T.kilos - 0.2, T.kilos + 1.2], [0, 6.99], clamp)));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.demas, T.ademas], [1, 1.05])}>
        <Texto x={540} y={600} size={40} color={C.white} op={aparece(t, T.demas)}>
          los otros minerales: casi nada
        </Texto>
        <circle cx={540} cy={800} r={60} fill={BLANCA} opacity={aparece(t, T.demas)} />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={510 + i * 30} cy={790 + (i % 2) * 20} r={4} fill="#E87A5A" opacity={aparece(t, T.demas + 0.4)} />
        ))}
        {new Array(montones).fill(0).map((_, i) => (
          <Monton key={i} x={200 + (i % 3) * 340} y={1180 + Math.floor(i / 3) * 200} color={ROSA} s={0.9} semilla={`k${i}`} />
        ))}
        <Texto x={540} y={1460} size={44} color={C.red} op={aparece(t, T.dano)}>
          ¡eso sí te haría daño!
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.dano} x={540} y={1300} r={300} color={C.red} />
    </>
  );
};

// F. La sal de mesa suele llevar yodo; la rosa, normalmente no
export const Yodo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ademas, T.donde], [1, 1.05])}>
        <Salero x={330} y={1020} color={BLANCA} s={1.3} />
        <Salero x={760} y={1020} color={ROSA} s={1.3} />
        <g opacity={aparece(t, T.yodo)}>
          <circle cx={330} cy={760} r={70} fill={C.purple} stroke={C.purpleLight} strokeWidth={6} />
          <Texto x={330} y={790} size={80} color={C.white}>
            I
          </Texto>
          <Texto x={330} y={1320} size={36} color={C.purpleLight}>
            con yodo
          </Texto>
        </g>
        <g opacity={aparece(t, T.rosa)}>
          <circle cx={760} cy={760} r={70} fill="none" stroke="#5A5478" strokeWidth={6} strokeDasharray="12 10" />
          <Cruz x={760} y={760} s={60} />
          <Texto x={760} y={1320} size={36} color={ROSA}>
            sin yodo
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// G. No sale del Himalaya: sale de la mina de Khewra, en Pakistán
export const Mina: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.donde, T.la], [1, 1.05])}>
        {/* montañas nevadas */}
        <g opacity={aparece(t, T.himalaya - 0.2)}>
          <path d="M 520 1000 L 700 700 L 820 860 L 920 640 L 1080 1000 Z" fill="#5A6A8A" />
          <path d="M 700 700 L 740 766 L 660 766 Z M 920 640 L 960 710 L 880 710 Z" fill="#FFFFFF" />
          <Texto x={800} y={1060} size={36} color={C.white}>
            Himalaya
          </Texto>
          <Cruz x={800} y={820} s={90} op={aparece(t, T.himalaya + 0.4)} />
        </g>
        {/* mina de sal */}
        <g opacity={aparece(t, T.pakistan - 0.6)}>
          <path d="M 0 1100 Q 300 1000 520 1120 L 520 1460 L 0 1460 Z" fill="#7A5A50" />
          <path d="M 140 1460 L 140 1260 Q 240 1160 340 1260 L 340 1460 Z" fill="#2A1A20" />
          {new Array(10).fill(0).map((_, i) => (
            <rect key={i} x={160 + (i % 5) * 34} y={1300 + Math.floor(i / 5) * 60} width={24} height={24} rx={4} fill={ROSA} opacity={0.8} />
          ))}
          <Tarjeta x={60} y={560} w={560} h={150}>
            <Texto x={340} y={630} size={48} color={ROSA}>
              mina de Khewra
            </Texto>
            <Texto x={340} y={685} size={34} color={C.white}>
              Pakistán
            </Texto>
          </Tarjeta>
        </g>
      </Lienzo>
    </>
  );
};

// H. Cierre: la sal rosa no es más sana (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.la, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
