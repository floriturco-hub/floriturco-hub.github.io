import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Persona, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/pezmemoria/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Vehículo manejado por peces: Universidad Ben-Gurión (Israel, 2022).
export const T = {
  segundos: 1.22, // segundos
  dorado: 3.08, // dorado
  suspiro: 5.54, // suspiro
  final: 6.62, // final
  experimentos: 9.94, // experimentos
  palanca: 14.36, // palanca
  comida: 15.34, // comida
  hora: 17.58, // hora
  justo: 19.30, // justo
  sonido: 22.24, // sonido
  meses: 24.36, // meses
  formas: 26.82, // formas
  persona: 28.62, // persona
  truco2: 30.48, // truco
  israel: 31.30, // Israel
  acuario: 35.86, // acuario
  objetivo: 38.06, // objetivo
  pez2: 39.04, // pez
  fin: 40.78, // FIN
};

const ORO = "#F59A1E";

const Pez: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t?: number; readonly dir?: number }> = ({ x, y, s = 1, t = 0, dir = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
    <path d={`M -60 0 L -110 ${-40 + 8 * Math.sin(t * 8)} L -100 0 L -110 ${40 + 8 * Math.sin(t * 8)} Z`} fill="#F8B850" />
    <ellipse cx={0} cy={0} rx={70} ry={44} fill={ORO} />
    <path d="M -10 -40 Q 10 -70 30 -40 Z" fill="#F8B850" />
    <circle cx={38} cy={-10} r={10} fill="#FFFFFF" />
    <circle cx={41} cy={-10} r={5} fill="#1A1A1A" />
  </g>
);

const Pecera: React.FC<{ readonly x: number; readonly y: number; readonly r?: number }> = ({ x, y, r = 260 }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#3A8FD8" opacity={0.3} stroke="#BFE8FF" strokeWidth={8} />
    <rect x={x - r * 0.6} y={y - r - 10} width={r * 1.2} height={40} rx={20} fill="#0B091D" />
    <ellipse cx={x} cy={y + r * 0.8} rx={r * 0.6} ry={30} fill="#C8A86A" opacity={0.7} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Pecera x={540} y={1050} />
    <Pez x={540 + 100 * Math.sin(t * 0.8)} y={1030 + 20 * Math.sin(t * 1.6)} s={1.2} t={t} dir={Math.cos(t * 0.8) > 0 ? 1 : -1} />
    <Texto x={860} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿un pez olvida en tres segundos?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.dorado], [1.12, 1])}>
        <Inicio t={t} q={q} />
        <Texto x={220} y={760} size={70} color={C.cyan} op={aparece(t, T.segundos)}>
          3 s
        </Texto>
      </Lienzo>
      <Flash t={t} d={0.6} color={ORO} />
    </>
  );
};

// B. «Su memoria dura un suspiro» + bucle abierto (el truco)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const borra = interpolate(t, [T.suspiro - 0.2, T.suspiro + 0.8], [1, 0], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.dorado, T.experimentos], [1, 1.05])}>
        <Pecera x={540} y={1100} r={230} />
        <Pez x={540} y={1100} s={1.1} t={t} />
        <g opacity={aparece(t, T.dorado)}>
          <circle cx={740} cy={800} r={110} fill="#FFFFFF" opacity={0.9} />
          <circle cx={650} cy={920} r={22} fill="#FFFFFF" opacity={0.9} />
          <g opacity={borra}>
            <Persona x={740} y={840} s={0.5} color={C.purpleLight} />
          </g>
        </g>
        <BucleAbierto t={t} d={T.final} hasta={T.experimentos} texto="el pez que aprendió un truco: al final" />
      </Lienzo>
    </>
  );
};

// C. Palanca que solo da comida a cierta hora: aprendieron a ir justo a esa hora
export const Palanca: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const empuja = Math.max(0, Math.sin((t - T.palanca) * 3)) * aparece(t, T.palanca);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.experimentos, T.sonido], [1, 1.05])}>
        <rect x={160} y={820} width={760} height={520} rx={20} fill="#3A8FD8" opacity={0.3} stroke="#BFE8FF" strokeWidth={8} />
        <g transform={`translate(780 1000) rotate(${-20 + 30 * empuja})`}>
          <rect x={-8} y={-140} width={16} height={140} rx={8} fill={C.red} />
          <circle cy={-140} r={20} fill={C.red} />
        </g>
        <Pez x={640 + 40 * empuja} y={1000} s={0.9} t={t} />
        {[0, 1, 2, 3].map((i) => {
          const u = ((t - T.comida) * 0.8 + i / 4) % 1;
          return t > T.comida ? <circle key={i} cx={420 + i * 40} cy={840 + u * 400} r={10} fill="#C8783A" /> : null;
        })}
        <Reloj x={300} y={700} r={90} frac={0.25 + 0.02 * Math.sin(t)} op={aparece(t, T.hora)} />
        <Texto x={620} y={700} size={40} color={C.yellow} op={aparece(t, T.hora)}>
          solo a cierta hora
        </Texto>
        <Texto x={540} y={1440} size={40} color={C.white} op={aparece(t, T.justo)}>
          ¡iban justo a esa hora!
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Entrenados con un sonido, lo recordaban meses después
export const Sonido: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.sonido, T.formas], [1, 1.05])}>
        <g transform="translate(260 1000)">
          <path d="M -60 -40 L -20 -40 L 30 -90 L 30 90 L -20 40 L -60 40 Z" fill="#C8CED8" />
          {[0, 1, 2].map((i) => {
            const u = (t * 0.8 + i / 3) % 1;
            return <path key={i} d={`M ${60 + u * 120} -60 Q ${100 + u * 140} 0 ${60 + u * 120} 60`} stroke={C.cyan} strokeWidth={8} fill="none" opacity={1 - u} />;
          })}
        </g>
        <Pez x={720} y={1000} s={1.1} t={t} dir={-1} />
        <Cifra x={540} y={720} texto="meses después" sub="aún recordaban el sonido" op={aparece(t, T.meses - 0.2)} color={C.cyan} w={620} />
      </Lienzo>
      <Destello t={t} d={T.meses} x={820} y={660} tam={70} color={C.cyan} />
    </>
  );
};

// E. Reconocen formas, colores y a la persona que los alimenta
export const Reconocen: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.formas, T.truco2], [1, 1.05])}>
        <g opacity={aparece(t, T.formas)}>
          <circle cx={260} cy={760} r={60} fill={C.red} />
          <path d="M 540 700 L 600 820 L 480 820 Z" fill={C.yellow} />
          <rect x={760} y={700} width={120} height={120} rx={10} fill={C.cyan} />
        </g>
        <Pecera x={540} y={1140} r={200} />
        <Pez x={540} y={1140} s={1} t={t} />
        <g opacity={aparece(t, T.persona)}>
          <Persona x={880} y={1300} s={0.8} color={C.purpleLight} />
          <Texto x={880} y={1460} size={34} color={C.purpleLight}>
            ¡es quien me alimenta!
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// F. Israel, 2022: peces dorados que manejan un acuario con ruedas hasta un objetivo
export const Truco: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const avanza = interpolate(t, [T.acuario, T.objetivo + 0.6], [0, 1], clamp);
  const x = 260 + 460 * avanza;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.truco2, T.pez2], [1, 1.06])}>
        <Cifra x={540} y={700} texto="Israel, 2022" sub="peces dorados al volante" op={aparece(t, T.israel - 0.2)} color={C.yellow} w={560} />
        <rect x={60} y={1360} width={960} height={10} fill="#5A6070" />
        <g opacity={aparece(t, T.objetivo - 0.3)}>
          <rect x={880} y={1060} width={110} height={300} fill="none" stroke="#3DDC84" strokeWidth={8} strokeDasharray="20 12" />
          <Texto x={935} y={1040} size={30} color="#3DDC84">
            meta
          </Texto>
        </g>
        <g opacity={aparece(t, T.israel)}>
          <rect x={x - 130} y={1060} width={260} height={220} rx={16} fill="#3A8FD8" opacity={0.4} stroke="#BFE8FF" strokeWidth={6} />
          <rect x={x - 140} y={1280} width={280} height={30} rx={8} fill="#8A90A4" />
          {[-90, 90].map((dx) => (
            <g key={dx} transform={`translate(${x + dx} 1325) rotate(${avanza * 900})`}>
              <circle r={34} fill="#2A2F3A" />
              <rect x={-4} y={-30} width={8} height={60} fill="#8A90A4" />
            </g>
          ))}
          <Pez x={x} y={1170} s={0.9} t={t} />
        </g>
      </Lienzo>
      <Particulas t={t} d={T.objetivo + 0.6} x={935} y={1200} n={24} semilla="pz" velocidad={280} gravedad={300} vida={0.8} duracion={0.2} colores={["#3DDC84", ORO]} />
      <Onda t={t} d={T.objetivo + 0.6} x={935} y={1200} r={200} color="#3DDC84" />
    </>
  );
};

// G. Cierre: un pez no olvida en tres segundos (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.pez2, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
