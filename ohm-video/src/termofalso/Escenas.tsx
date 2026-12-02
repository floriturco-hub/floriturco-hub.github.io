import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Persona, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/termofalso/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Encuesta de 2003 a técnicos de climatización en EE. UU.
export const T = {
  adorno: 1.26, // adorno
  oficinas: 2.38, // oficinas
  conectado: 5.68, // conectado
  final: 7.32, // final
  quejarse: 8.82, // quejarse
  encuesta: 10.16, // encuesta
  tecnicos: 13.04, // técnicos
  falsos: 16.04, // falsos
  central: 18.58, // central
  controlan: 20.94, // controlan
  funciona: 21.88, // funciona
  rueda: 23.10, // rueda
  comoda: 25.10, // cómoda
  placebo: 26.24, // placebo
  control: 27.98, // control
  incomodidad: 29.04, // incomodidad
  ruidito: 32.52, // ruidito
  luz: 33.36, // luz
  quejas: 35.42, // quejas
  bajan: 35.78, // Bajan
  este2: 36.88, // Este
  fin: 38.72, // FIN
};

// Termostato de pared; giro de la rueda en grados; led = 0..1
const Termostato: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly giro?: number; readonly led?: number; readonly cable?: number }> = ({ x, y, s = 1, giro = 0, led = 0, cable = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g opacity={cable}>
      <path d="M 0 140 L 0 220 M -10 230 L 10 250" stroke="#C8A060" strokeWidth={8} />
      <path d="M -6 260 L 6 300" stroke="#C8A060" strokeWidth={8} />
    </g>
    <rect x={-150} y={-150} width={300} height={300} rx={40} fill="#E9EEF5" />
    <circle cx={0} cy={0} r={100} fill="#C8CED8" />
    <g transform={`rotate(${giro})`}>
      <circle cx={0} cy={0} r={80} fill="#F6F8FB" />
      <rect x={-6} y={-76} width={12} height={36} rx={6} fill={C.red} />
    </g>
    <text x={0} y={18} textAnchor="middle" fontSize={44} fontWeight={800} fill="#2A3448" fontFamily="sans-serif">
      22°
    </text>
    <circle cx={110} cy={-110} r={12} fill={led > 0.5 ? "#3DDC84" : "#5A6070"} filter={led > 0.5 ? "url(#brillo)" : undefined} />
  </g>
);

const Pared: React.FC = () => (
  <g>
    <rect x={-60} y={560} width={1200} height={960} fill="#2A2640" />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={-60} y={640 + i * 240} width={1200} height={4} fill="#3A3458" />
    ))}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Pared />
    <Termostato x={540} y={1000} s={1.4} giro={30 * Math.sin(t * 2)} />
    <Texto x={860} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿este termostato es de adorno?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.oficinas], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. En algunas oficinas de EE. UU. no está conectado a nada + bucle abierto (por qué la gente deja de quejarse)
export const Oficina: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.oficinas, T.encuesta], [1, 1.05])}>
        <Pared />
        <Termostato x={540} y={950} s={1.2} cable={aparece(t, T.conectado - 0.3)} />
        <Cruz x={540} y={1300} s={60} op={aparece(t, T.conectado)} />
        <Texto x={540} y={1440} size={40} color={C.red} op={aparece(t, T.conectado)}>
          no está conectado a nada
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.encuesta} texto="por qué dejan de quejarse: al final" />
      </Lienzo>
    </>
  );
};

// C. Encuesta de 2003: el 72 % de los técnicos instaló termostatos falsos
export const Encuesta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.tecnicos - 0.3, T.falsos + 0.4], [0, 0.72], clamp);
  const a = k * Math.PI * 2;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.encuesta, T.central], [1, 1.05])}>
        <Texto x={540} y={620} size={44} color={C.white} op={aparece(t, T.encuesta)}>
          encuesta de 2003
        </Texto>
        <g opacity={aparece(t, T.encuesta + 0.3)}>
          <circle cx={540} cy={980} r={250} fill="#3A3458" />
          <path d={`M 540 980 L 540 730 A 250 250 0 ${a > Math.PI ? 1 : 0} 1 ${540 + 250 * Math.sin(a)} ${980 - 250 * Math.cos(a)} Z`} fill={C.yellow} />
          <Texto x={540} y={1010} size={96} color="#2A2010">
            {`${Math.round(k * 100)} %`}
          </Texto>
        </g>
        <Texto x={540} y={1330} size={38} color={C.white} op={aparece(t, T.falsos)}>
          de los técnicos instaló termostatos falsos
        </Texto>
      </Lienzo>
    </>
  );
};

// D. La temperatura la decide un sistema central, pero los empleados sienten que la controlan
export const Central: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.central, T.funciona], [1, 1.05])}>
        <g opacity={aparece(t, T.central)}>
          <rect x={620} y={640} width={360} height={240} rx={20} fill="#5A6070" />
          <g transform={`translate(800 760) rotate(${t * 300})`}>
            {[0, 90, 180, 270].map((a) => (
              <path key={a} d="M 0 0 L 70 -20 L 70 20 Z" fill="#C8CED8" transform={`rotate(${a})`} />
            ))}
          </g>
          <Texto x={800} y={930} size={34} color={C.cyan}>
            sistema central
          </Texto>
        </g>
        <Termostato x={300} y={1120} s={0.9} />
        <Persona x={540} y={1380} s={1} color={C.purpleLight} op={aparece(t, T.controlan)} />
        <Texto x={540} y={1460} size={36} color={C.white} op={aparece(t, T.controlan)}>
          «yo lo controlo»
        </Texto>
      </Lienzo>
    </>
  );
};

// E. Y funciona: al mover la rueda se sienten más cómodos (efecto placebo)
export const Placebo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const giro = interpolate(t, [T.rueda - 0.2, T.rueda + 1], [0, 90], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.funciona, T.ruidito], [1, 1.05])}>
        <Pared />
        <Termostato x={360} y={980} s={1.1} giro={giro} />
        <g opacity={aparece(t, T.rueda)}>
          <rect x={300} y={1100} width={70} height={130} rx={30} fill="#E8B48E" transform={`rotate(${-20 + giro * 0.2} 335 1100)`} />
        </g>
        <g opacity={aparece(t, T.comoda)}>
          <circle cx={800} cy={960} r={110} fill="#E8B48E" />
          <path d="M 750 1000 Q 800 1050 850 1000" stroke="#2A2020" strokeWidth={10} fill="none" strokeLinecap="round" />
          <circle cx={760} cy={930} r={10} fill="#2A2020" />
          <circle cx={840} cy={930} r={10} fill="#2A2020" />
          <Texto x={800} y={1130} size={36} color="#3DDC84">
            «más cómoda»
          </Texto>
        </g>
        <Tarjeta x={190} y={600} w={700} h={110} op={aparece(t, T.placebo - 0.2)}>
          <Texto x={540} y={670} size={48} color={C.yellow}>
            efecto placebo
          </Texto>
        </Tarjeta>
        <Texto x={540} y={1360} size={36} color={C.white} op={aparece(t, T.control)}>
          sentir control reduce la incomodidad
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.placebo} x={860} y={610} tam={90} color={C.yellow} />
    </>
  );
};

// F. Algunos hasta tienen un ruidito o una luz para parecer más reales
export const Ruidito: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const clic = Math.floor((t - T.ruidito) * 2) % 2 === 0;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ruidito, T.quejas], [1, 1.06])}>
        <Pared />
        <Termostato x={540} y={1000} s={1.4} giro={clic ? 10 : -10} led={aparece(t, T.luz)} />
        {[0, 1, 2].map((k) => {
          const u = ((t - T.ruidito) * 1.2 + k / 3) % 1;
          return t > T.ruidito ? <path key={k} d={`M ${780 + u * 60} ${900 - u * 30} q 30 100 0 200`} stroke={C.cyan} strokeWidth={6 * (1 - u)} fill="none" opacity={1 - u} /> : null;
        })}
        <Texto x={540} y={620} size={44} color={C.cyan} op={aparece(t, T.ruidito)}>
          «clic»
        </Texto>
      </Lienzo>
    </>
  );
};

// G. ¿Y las quejas? Bajan
export const Quejas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.bajan - 0.2, T.bajan + 0.8], [1, 0.25], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.quejas, T.este2], [1, 1.06])}>
        {new Array(8).fill(0).map((_, i) => (
          <g key={i} opacity={i < 8 * k ? 1 : 0.1}>
            <rect x={160 + (i % 4) * 200} y={760 + Math.floor(i / 4) * 220} width={160} height={110} rx={24} fill={C.card} stroke={C.red} strokeWidth={4} />
            <Texto x={240 + (i % 4) * 200} y={835 + Math.floor(i / 4) * 220} size={56} color={C.red}>
              !
            </Texto>
          </g>
        ))}
        <Cifra x={540} y={1360} texto="quejas ↓" op={aparece(t, T.bajan)} color="#3DDC84" w={460} />
        <Visto x={820} y={1300} s={40} op={aparece(t, T.bajan + 0.4)} />
      </Lienzo>
      <Particulas t={t} d={T.bajan} x={540} y={900} n={30} semilla="qj" velocidad={300} gravedad={400} vida={0.9} duracion={0.2} colores={["#3DDC84", "#FFFFFF"]} />
      <Onda t={t} d={T.bajan} x={540} y={1300} r={240} color="#3DDC84" />
    </>
  );
};

// H. Cierre: este termostato sí es de adorno (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.este2, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
