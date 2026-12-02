import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cruz, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pastajugo/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Envases genéricos, sin marcas.
export const T = {
  horrible: 1.04, // horrible
  lavas: 2.16, // lavas
  naranja: 3.78, // naranja
  amargo: 4.70, // amargo
  final: 6.26, // final
  culpa: 8.90, // culpa
  espuma: 10.52, // espuma
  sodio: 12.48, // sodio
  rato: 13.42, // rato
  dulce: 15.02, // dulce
  azucar: 16.52, // azúcar
  ademas: 18.46, // Además
  grasas: 19.54, // grasas
  amargo2: 21.38, // amargo
  siente: 23.00, // siente
  menos: 24.32, // Menos
  mal: 26.96, // mal
  pasta2: 27.88, // pasta
  hay: 28.68, // Hay
  desayuno: 32.70, // desayuno
  eso: 33.56, // eso
  fin: 34.82, // FIN
};

const NARANJA = "#F59A1E";
const LENGUA = "#E8788A";

const Vaso: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly nivel?: number }> = ({ x, y, s = 1, nivel = 0.8 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M -90 ${170 - 320 * nivel} L 90 ${170 - 320 * nivel} L 70 170 L -70 170 Z`} fill={NARANJA} />
    <path d="M -100 -160 L 100 -160 L 75 175 L -75 175 Z" fill="#BFE8FF" opacity={0.25} stroke="#E9F4FF" strokeWidth={8} />
    <rect x={-70} y={-130} width={14} height={260} rx={7} fill="#FFFFFF" opacity={0.35} />
    <circle cx={60} cy={-170} r={46} fill="#F8C848" stroke="#F59A1E" strokeWidth={8} />
  </g>
);

const Cepillo: React.FC<{ readonly x: number; readonly y: number; readonly r?: number; readonly espuma?: number }> = ({ x, y, r = -30, espuma = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-20} y={0} width={40} height={300} rx={20} fill={C.cyan} />
    <rect x={-26} y={-90} width={52} height={100} rx={12} fill="#E9EEF5" />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={-34} y={-84 + i * 24} width={18} height={12} rx={4} fill="#FFFFFF" />
    ))}
    {new Array(7).fill(0).map((_, i) => (
      <circle key={i} cx={-50 + random(`ex${i}`) * 30} cy={-80 + i * 14} r={(12 + random(`er${i}`) * 14) * espuma} fill="#FFFFFF" />
    ))}
  </g>
);

const Cara: React.FC<{ readonly x: number; readonly y: number; readonly asco?: number }> = ({ x, y, asco = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={150} fill="#E8B48E" />
    <circle cx={-50} cy={-30} r={14} fill="#2A2020" />
    <circle cx={50} cy={-30} r={14} fill="#2A2020" />
    <path d={`M -60 ${60 + 10 * asco} Q 0 ${60 - 50 * asco + 40 * (1 - asco)} 60 ${60 + 10 * asco}`} stroke="#2A2020" strokeWidth={12} fill="none" strokeLinecap="round" />
    <path d={`M -80 ${-70 + 15 * asco} L -20 ${-60 - 5 * asco} M 80 ${-70 + 15 * asco} L 20 ${-60 - 5 * asco}`} stroke="#2A2020" strokeWidth={10} strokeLinecap="round" opacity={asco} />
    <ellipse cx={0} cy={90} rx={30} ry={20} fill="#8AC84A" opacity={asco * 0.8} />
  </g>
);

// Lengua con receptores: dulces (arriba) y amargos (abajo); apagado = 0..1
const Lengua: React.FC<{ readonly dulceOff?: number; readonly amargoOn?: number; readonly grasa?: number }> = ({ dulceOff = 0, amargoOn = 0, grasa = 0 }) => (
  <g>
    <path d="M 270 700 Q 540 660 810 700 L 800 1120 Q 790 1420 540 1420 Q 290 1420 280 1120 Z" fill={LENGUA} />
    <path d="M 540 720 L 540 1320" stroke="#C85A6A" strokeWidth={8} />
    <Texto x={930} y={950} size={30} color={C.yellow}>
      dulce
    </Texto>
    <Texto x={930} y={1200} size={30} color="#3DDC84">
      amargo
    </Texto>
    {new Array(8).fill(0).map((_, i) => {
      const x = 340 + (i % 4) * 130;
      const y = 880 + Math.floor(i / 4) * 110;
      return <circle key={`d${i}`} cx={x} cy={y} r={30} fill={dulceOff > 0.5 ? "#7A6070" : "#F8C848"} filter={dulceOff > 0.5 ? undefined : "url(#brillo)"} />;
    })}
    {new Array(6).fill(0).map((_, i) => {
      const x = 380 + (i % 3) * 140;
      const y = 1130 + Math.floor(i / 3) * 110;
      return (
        <g key={`a${i}`}>
          <circle cx={x} cy={y} r={30} fill={amargoOn > 0.5 ? "#3DDC84" : "#6A7A60"} filter={amargoOn > 0.5 ? "url(#brillo)" : undefined} />
          <circle cx={x} cy={y} r={44} fill="none" stroke="#F8E8A0" strokeWidth={10} opacity={grasa} />
        </g>
      );
    })}
  </g>
);

const Tubo: React.FC<{ readonly x: number; readonly y: number; readonly color?: string; readonly texto?: string; readonly s?: number }> = ({ x, y, color = C.cyan, texto = "", s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -90 -200 L 90 -200 L 70 160 L -70 160 Z" fill="#F2F4F8" />
    <rect x={-90} y={-220} width={180} height={30} rx={6} fill="#C8CED8" />
    <rect x={-40} y={160} width={80} height={60} rx={10} fill={color} />
    <rect x={-80} y={-100} width={160} height={120} fill={color} opacity={0.85} />
    <text x={0} y={-30} textAnchor="middle" fontSize={30} fontWeight={800} fill="#FFFFFF" fontFamily="sans-serif">
      {texto}
    </text>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Cepillo x={340} y={1080} r={-20 + 6 * Math.sin(t * 6)} />
    <Vaso x={720} y={1080} s={1.1} />
    <Texto x={540} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué el jugo sabe horrible?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.lavas], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={NARANJA} />
    </>
  );
};

// B. Te lavas los dientes, tomas jugo y sabe amargo + bucle abierto (la pasta que no lo hace)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const asco = interpolate(t, [T.amargo - 0.2, T.amargo + 0.4], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.lavas, T.culpa], [1, 1.05])}>
        <Cara x={540} y={1050} asco={asco} />
        <g opacity={1 - aparece(t, T.naranja - 0.2)}>
          <Cepillo x={760} y={1000} r={-60 + 10 * Math.sin(t * 8)} />
        </g>
        <g opacity={aparece(t, T.naranja - 0.2)}>
          <Vaso x={800} y={1080} s={0.7} nivel={0.6} />
        </g>
        <Texto x={540} y={1340} size={48} color="#8AC84A" op={aparece(t, T.amargo)}>
          ¡puaj! amargo y raro
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.culpa} texto="la pasta que no lo hace: al final" />
      </Lienzo>
      <Onda t={t} d={T.amargo} x={540} y={1050} r={260} color="#8AC84A" />
    </>
  );
};

// C. La culpa: el laurilsulfato de sodio, que hace espuma
export const Espuma: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const sale = interpolate(t, [T.espuma - 0.3, T.rato], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.culpa, T.rato], [1, 1.05])}>
        <Tubo x={540} y={1150} texto="pasta" />
        {new Array(24).fill(0).map((_, i) => {
          const a = random(`sa${i}`) * Math.PI;
          const d = sale * (60 + random(`sd${i}`) * 220);
          return <circle key={i} cx={540 + Math.cos(a) * d * 1.4} cy={900 - Math.sin(a) * d} r={18 + random(`sr${i}`) * 26} fill="#FFFFFF" opacity={0.9 * sale} />;
        })}
        <Tarjeta x={150} y={600} w={780} h={110} op={aparece(t, T.sodio - 0.6)}>
          <Texto x={540} y={670} size={42} color={C.yellow}>
            laurilsulfato de sodio
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.sodio} x={880} y={610} tam={80} color={C.yellow} />
    </>
  );
};

// D. Por un rato apaga los receptores de lo dulce: el azúcar casi no se nota
export const Dulce: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const off = interpolate(t, [T.dulce, T.dulce + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.rato, T.ademas], [1, 1.05])}>
        <Lengua dulceOff={off} />
        {[0, 1, 2].map((i) => {
          const u = ((t - T.azucar) * 0.8 + i / 3) % 1;
          return t > T.azucar ? <rect key={i} x={360 + i * 150} y={640 + u * 200} width={50} height={50} rx={8} fill="#FFFFFF" opacity={1 - u} /> : null;
        })}
        <Texto x={540} y={640} size={40} color={C.yellow} op={aparece(t, T.dulce) * (1 - aparece(t, T.azucar))}>
          receptores de lo dulce: apagados
        </Texto>
        <Texto x={540} y={1460} size={40} color={C.white} op={aparece(t, T.azucar)}>
          el azúcar casi no se nota
        </Texto>
      </Lienzo>
    </>
  );
};

// E. Rompe las grasas que frenan a los receptores de lo amargo: lo amargo se siente más
export const Amargo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const grasa = 1 - interpolate(t, [T.grasas + 0.3, T.amargo2], [0, 1], clamp);
  const on = interpolate(t, [T.amargo2, T.amargo2 + 0.5], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ademas, T.menos], [1, 1.05])}>
        <Lengua dulceOff={1} amargoOn={on} grasa={grasa * aparece(t, T.grasas - 0.3)} />
        <Texto x={540} y={640} size={40} color="#F8E8A0" op={aparece(t, T.grasas) * (1 - aparece(t, T.amargo2))}>
          una capa de grasas los frena
        </Texto>
        <Texto x={540} y={640} size={44} color="#3DDC84" op={aparece(t, T.siente)}>
          lo amargo se siente más
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.amargo2} x={540} y={1200} n={24} semilla="am" velocidad={300} gravedad={0} vida={0.8} duracion={0.3} colores={["#3DDC84", "#F8E8A0"]} />
    </>
  );
};

// F. Menos dulce y más amargo: por eso sabe tan mal
export const Balanza: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.menos, T.mal], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.menos, T.pasta2], [1, 1.06])}>
        <rect x={260} y={1300 - 500 * (1 - 0.8 * k)} width={200} height={500 * (1 - 0.8 * k)} rx={16} fill={C.yellow} />
        <rect x={620} y={1300 - 500 * (0.3 + 0.7 * k)} width={200} height={500 * (0.3 + 0.7 * k)} rx={16} fill="#3DDC84" />
        <Texto x={360} y={1370} size={44} color={C.yellow}>
          dulce
        </Texto>
        <Texto x={720} y={1370} size={44} color="#3DDC84">
          amargo
        </Texto>
        <Texto x={540} y={680} size={56} color={C.red} op={aparece(t, T.mal - 0.3)}>
          ¡sabe tan mal!
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.mal} x={540} y={1000} r={300} color={C.red} />
    </>
  );
};

// G. Hay pastas sin laurilsulfato: menos espuma y no arruinan el desayuno
export const SinLauril: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.pasta2, T.eso], [1, 1.05])}>
        <g opacity={aparece(t, T.pasta2)}>
          <Tubo x={320} y={1060} texto="normal" color="#8A90A4" s={0.8} />
          <Cruz x={320} y={1300} s={50} op={aparece(t, T.hay)} />
        </g>
        <g opacity={aparece(t, T.hay - 0.2)}>
          <Tubo x={760} y={1060} texto="sin SLS" color="#3DDC84" s={0.8} />
          <Visto x={760} y={1300} s={50} op={aparece(t, T.hay + 0.3)} />
        </g>
        <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.hay)}>
          sin laurilsulfato: menos espuma
        </Texto>
        <g opacity={aparece(t, T.desayuno)}>
          <Vaso x={540} y={1260} s={0.45} />
        </g>
      </Lienzo>
      <Destello t={t} d={T.hay + 0.3} x={820} y={860} tam={90} color="#3DDC84" />
    </>
  );
};

// H. Cierre: por eso el jugo sabe horrible (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
