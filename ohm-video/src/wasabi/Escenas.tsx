import { interpolate, random } from "remotion";
import { CabezaPerfil } from "../components/CabezaPerfil";
import { Destello, Particulas, Rayos } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Flecha, Medidor, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/wasabi/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11).
export const T = {
  comido: 0.14, // comido
  probablemente: 1.96, // Probablemente
  final: 3.18, // final
  nariz: 4.64, // nariz
  chile: 6.28, // chile
  pasta: 7.06, // pasta
  rabano: 9.44, // rábano
  mostaza: 10.66, // mostaza
  colorante: 11.42, // colorante
  autentico: 12.72, // auténtico
  tallo: 13.66, // tallo
  arroyos: 14.54, // arroyos
  dificil: 16.16, // difícil
  caro: 17.66, // caro
  ralla: 18.48, // ralla
  pierde: 19.58, // pierde
  minutos: 20.78, // minutos
  mesa: 23.12, // mesa
  sube: 24.16, // sube
  compuesto: 26.22, // compuesto
  evapora: 27.02, // evapora
  viaja: 27.68, // viaja
  chile2: 29.68, // chile
  capsaicina: 30.34, // capsaicina
  queda: 32.34, // queda
  lengua: 33.22, // lengua
  fin: 33.56, // FIN
};

const VERDE = "#7BC043";
const VERDE_OSC = "#3E7A2A";

// Plato con sushi y una bolita de «wasabi»
const Plato: React.FC<{ readonly t: number; readonly bola?: string }> = ({ t, bola = VERDE }) => (
  <g>
    <ellipse cx={540} cy={1160} rx={400} ry={120} fill="#E8E6F0" />
    <ellipse cx={540} cy={1150} rx={330} ry={90} fill="#F8F8FA" />
    {[[400, 1110], [560, 1100]].map(([x, y], i) => (
      <g key={i}>
        <rect x={x - 70} y={y - 40} width={140} height={70} rx={30} fill="#F4F0E6" />
        <rect x={x - 76} y={y - 58} width={152} height={34} rx={14} fill={i ? "#FF8A5A" : "#E8414F"} />
        <rect x={x - 12} y={y - 60} width={24} height={92} fill="#1E2A1E" />
      </g>
    ))}
    <ellipse cx={720} cy={1120} rx={62} ry={40} fill={bola} />
    <ellipse cx={706} cy={1106} rx={18} ry={10} fill="#FFFFFF" opacity={0.35} />
    <circle cx={720} cy={1110} r={90} fill={bola} opacity={0.15 + 0.05 * Math.sin(t * 3)} filter="url(#neblina)" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Rayos id="rwas" x={540} y={1100} t={t} n={12} largo={800} color="#B8FF8A" op={0.18} />
    <Plato t={t} />
    <Texto x={860} y={700} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿has comido wasabi de verdad?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.probablemente], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Probablemente no + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.probablemente, T.pasta], [1, 1.06])}>
        <Inicio t={t} q={0} />
        <Cruz x={720} y={1110} s={70} op={aparece(t, T.probablemente)} />
        <BucleAbierto t={t} d={T.final} hasta={T.pasta} texto="por qué pica en la nariz: al final" />
      </Lienzo>
      <Flash t={t} d={T.probablemente} color={C.red} />
    </>
  );
};

// C. La pasta verde: rábano picante + mostaza + colorante
export const Falso: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const items: [number, string, string, number][] = [
    [T.rabano, "rábano picante", "#F2E8D0", 260],
    [T.mostaza, "mostaza", "#E8B830", 540],
    [T.colorante, "colorante", "#3DD84A", 820],
  ];
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pasta, T.autentico], [1, 1.06])}>
        {/* tubo de pasta */}
        <g opacity={aparece(t, T.pasta)}>
          <rect x={360} y={560} width={360} height={150} rx={30} fill="#3A8A3A" />
          <rect x={720} y={605} width={70} height={60} rx={10} fill="#E8E6F0" />
          <path d="M 360 560 L 330 600 L 330 670 L 360 710 Z" fill="#2A6A2A" />
          <Texto x={540} y={650} size={40} color="#FFFFFF">
            WASABI
          </Texto>
        </g>
        {items.map(([d, txt, col, x]) => (
          <g key={txt} opacity={aparece(t, d)}>
            <Flecha x1={540} y1={730} x2={x} y2={900} color={col} op={aparece(t, d)} />
            {txt === "rábano picante" ? (
              <path d={`M ${x - 40} 940 Q ${x} 900 ${x + 40} 940 L ${x + 14} 1180 Q ${x} 1210 ${x - 14} 1180 Z`} fill={col} />
            ) : txt === "mostaza" ? (
              <g>
                <rect x={x - 50} y={950} width={100} height={170} rx={20} fill={col} />
                <path d={`M ${x - 20} 950 L ${x} 910 L ${x + 20} 950 Z`} fill="#C89820" />
              </g>
            ) : (
              <g filter="url(#brillo)">
                {[0, 1, 2].map((k) => (
                  <path key={k} d={`M ${x - 40 + k * 40} ${960 + k * 50} q 18 30 0 44 q -18 -14 0 -44 Z`} fill={col} />
                ))}
              </g>
            )}
            <Texto x={x} y={1290} size={32} color={C.white}>
              {txt}
            </Texto>
          </g>
        ))}
      </Lienzo>
    </>
  );
};

const GOTAS = new Array(40).fill(0).map((_, i) => ({ y: random(`gy${i}`), f: random(`gf${i}`) }));

// D. El auténtico: un tallo que crece en arroyos fríos de Japón; difícil y caro
export const Real: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.autentico, T.ralla], [1, 1.06])}>
        {/* arroyo */}
        <path d="M -60 1160 Q 300 1100 540 1180 Q 800 1260 1140 1180 L 1140 1420 L -60 1420 Z" fill="#1E5BA8" opacity={0.85} />
        <g opacity={aparece(t, T.arroyos)} filter="url(#suave)">
          {GOTAS.map((g, i) => {
            const p = (t * 0.3 + g.f) % 1;
            return <line key={i} x1={-60 + p * 1200} y1={1200 + g.y * 200} x2={-20 + p * 1200} y2={1200 + g.y * 200} stroke="#BFE8FF" strokeWidth={4} opacity={0.7} />;
          })}
        </g>
        {/* planta de wasabi */}
        <g opacity={aparece(t, T.tallo)}>
          <path d="M 520 1220 Q 500 1020 540 860 Q 580 1020 560 1220 Z" fill={VERDE_OSC} />
          <ellipse cx={540} cy={1230} rx={60} ry={30} fill="#A8C890" />
          {[[-1, 0.9], [1, 0.8], [-1, 0.6], [1, 0.55]].map(([lado, s], i) => (
            <g key={i}>
              <line x1={540} y1={900 - i * 20} x2={540 + (lado as number) * 160 * (s as number)} y2={720 - i * 30} stroke={VERDE_OSC} strokeWidth={8} />
              <circle cx={540 + (lado as number) * 170 * (s as number)} cy={700 - i * 30} r={80 * (s as number)} fill={VERDE} opacity={0.9}
                transform={`rotate(${3 * Math.sin(t * 2 + i)} 540 900)`} />
            </g>
          ))}
        </g>
        <Texto x={540} y={520} size={40} color={VERDE} op={aparece(t, T.autentico)}>
          wasabi de verdad
        </Texto>
        <Cifra x={800} y={1380} texto="$$$" sub="muy caro" op={aparece(t, T.caro)} w={360} />
        <Destello t={t} d={T.caro} x={940} y={1270} tam={90} color={C.yellow} />
      </Lienzo>
    </>
  );
};

// E. Se ralla en el momento y pierde el picor en unos quince minutos
export const Ralla: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const picor = interpolate(t, [T.pierde, T.mesa], [1, 0.08], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ralla, T.sube], [1, 1.06])}>
        {/* rallador */}
        <rect x={180} y={720} width={300} height={420} rx={30} fill="#C8B89A" />
        {new Array(48).fill(0).map((_, i) => (
          <circle key={i} cx={210 + (i % 6) * 48} cy={750 + Math.floor(i / 6) * 48} r={7} fill="#A89878" />
        ))}
        <g transform={`translate(330 ${880 + 40 * Math.sin(t * 9)}) rotate(-30)`}>
          <rect x={-30} y={-150} width={60} height={240} rx={28} fill={VERDE_OSC} />
        </g>
        <Particulas t={t} d={T.ralla} x={330} y={1000} n={30} semilla="ral" velocidad={300} gravedad={600} vida={0.8} duracion={2} tam={5} colores={[VERDE, "#B8FF8A"]} />
        <Reloj x={760} y={860} r={130} frac={interpolate(t, [T.pierde, T.mesa], [0, 0.25], clamp)} op={aparece(t, T.pierde)} />
        <Texto x={760} y={1060} size={34} color={C.yellow} op={aparece(t, T.minutos)}>
          15 minutos
        </Texto>
        <Medidor x={560} y={1200} w={400} valor={picor} color={C.red} etiqueta="picor" op={aparece(t, T.pierde)} />
      </Lienzo>
    </>
  );
};

const MOL = new Array(16).fill(0).map((_, i) => ({ f: random(`mf${i}`), d: random(`md${i}`) }));

// F. Su picor se evapora y viaja hasta la nariz; la capsaicina del chile se queda en la lengua
export const Nariz: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sube = aparece(t, T.evapora);
  const chile = aparece(t, T.chile2);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.sube, T.queda], [1, 1.08])} cy={1000}>
        <CabezaPerfil />
        {/* moléculas verdes: de la boca suben por dentro hasta la nariz */}
        <g opacity={sube * (1 - 0.4 * chile)} filter="url(#brillo)">
          {MOL.map((m, i) => {
            const p = (t * 0.5 + m.f) % 1;
            const x = 850 - 70 * Math.sin(p * Math.PI) + 40 * p + 8 * Math.sin(t * 5 + i);
            const y = 1075 - p * 95;
            return <circle key={i} cx={x} cy={y} r={9} fill={VERDE} opacity={1 - p * 0.5} />;
          })}
        </g>
        <circle cx={880} cy={985} r={60} fill={VERDE} opacity={0.25 * sube * (0.6 + 0.4 * Math.sin(t * 6))} filter="url(#neblina)" />
        <Texto x={540} y={560} size={36} color={VERDE} op={aparece(t, T.viaja)}>
          se evapora y sube a la nariz
        </Texto>
        {/* capsaicina del chile pegada en la lengua */}
        <g opacity={chile} filter="url(#brillo)">
          {new Array(7).fill(0).map((_, i) => (
            <circle key={i} cx={800 + i * 10} cy={1078 + 4 * Math.sin(t * 6 + i)} r={7} fill={C.red} />
          ))}
        </g>
        <Texto x={540} y={1680} size={34} color={C.red} op={aparece(t, T.capsaicina)}>
          chile: se queda en la lengua
        </Texto>
        <Destello t={t} d={T.evapora + 0.3} x={900} y={980} tam={90} color="#B8FF8A" />
      </Lienzo>
    </>
  );
};

// G. Cierre: vuelve al plato del inicio (bucle)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.queda, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
