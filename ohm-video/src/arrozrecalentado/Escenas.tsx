import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Reloj, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/arrozrecalentado/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Bacillus cereus; recomendación: enfriar y refrigerar en menos de 1 hora.
export const T = {
  enfermar: 0.94, // enfermar
  cocinaste: 1.94, // cocinaste
  estufa: 3.62, // estufa
  calientas: 5.30, // calientas
  final: 6.38, // final
  crudo: 8.82, // crudo
  esporas: 9.78, // esporas
  coccion: 14.26, // cocción
  horas: 15.90, // horas
  despiertan: 17.62, // despiertan
  multiplican: 18.54, // multiplican
  toxinas: 19.82, // toxinas
  destruyen: 22.32, // destruyen
  microondas: 24.56, // microondas
  vomitos: 26.04, // vómitos
  sindrome: 28.64, // síndrome
  regla2: 30.54, // regla
  nevera: 32.82, // nevera
  hora2: 33.92, // hora
  vez: 35.78, // vez
  si: 36.34, // Si
  fin: 38.48, // FIN
};

const Tazon: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t?: number; readonly vapor?: number }> = ({ x, y, s = 1, t = 0, vapor = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-20} rx={170} ry={70} fill="#F8F6EE" />
    {new Array(22).fill(0).map((_, i) => (
      <ellipse key={i} cx={-140 + random(`gx${i}`) * 280} cy={-40 + random(`gy${i}`) * 40} rx={14} ry={6} fill="#FFFFFF" stroke="#E0DCCC" strokeWidth={2} transform={`rotate(${random(`gr${i}`) * 180} ${-140 + random(`gx${i}`) * 280} ${-40 + random(`gy${i}`) * 40})`} />
    ))}
    <path d="M -180 -20 Q -170 130 0 140 Q 170 130 180 -20 Z" fill="#C8573A" />
    {[0, 1, 2].map((i) => {
      const u = (t * 0.5 + i / 3) % 1;
      return <path key={i} d={`M ${-60 + i * 60} ${-80 - u * 140} q 20 -30 0 -60`} stroke="#FFFFFF" strokeWidth={8} fill="none" opacity={(1 - u) * 0.6 * vapor} />;
    })}
  </g>
);

const Bacteria: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly espora?: boolean }> = ({ x, y, s = 1, espora = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {espora ? (
      <g>
        <ellipse rx={22} ry={16} fill="#8A90A4" stroke="#C8CED8" strokeWidth={6} />
      </g>
    ) : (
      <g>
        <rect x={-36} y={-14} width={72} height={28} rx={14} fill="#9AE84A" />
        <path d="M 36 0 q 16 -10 24 4" stroke="#9AE84A" strokeWidth={4} fill="none" />
      </g>
    )}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Tazon x={540} y={1100} s={1.4} t={t} />
    <Texto x={860} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿este arroz te puede enfermar?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.cocinaste], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#F8F6EE" />
    </>
  );
};

// B. Lo cocinaste ayer, quedó en la estufa toda la noche y hoy lo calientas + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cocinaste, T.crudo], [1, 1.05])}>
        <rect x={220} y={1180} width={640} height={60} rx={12} fill="#5A6070" />
        <rect x={300} y={1000} width={300} height={180} rx={20} fill="#8A90A4" />
        <rect x={280} y={990} width={340} height={30} rx={10} fill="#6A7080" />
        <g opacity={aparece(t, T.estufa)}>
          <circle cx={800} cy={760} r={70} fill="#F2F0D8" />
          <circle cx={830} cy={740} r={60} fill="#0B091D" />
          <Texto x={540} y={720} size={38} color={C.white}>
            toda la noche
          </Texto>
        </g>
        <g opacity={aparece(t, T.calientas)}>
          <rect x={640} y={1260} width={260} height={180} rx={20} fill="#C8CED8" />
          <rect x={670} y={1290} width={160} height={120} rx={10} fill="#F8C848" opacity={0.6 + 0.4 * Math.sin(t * 6)} />
        </g>
        <BucleAbierto t={t} d={T.final} hasta={T.crudo} texto="la regla de la hora: al final" />
      </Lienzo>
    </>
  );
};

// C. El arroz crudo trae esporas de Bacillus cereus, que aguantan la cocción
export const Esporas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.crudo, T.horas], [1, 1.05])}>
        <ellipse cx={540} cy={1000} rx={300} ry={130} fill="#F8F6EE" opacity={0.9} />
        {new Array(8).fill(0).map((_, i) => (
          <Bacteria key={i} x={340 + (i % 4) * 130} y={960 + Math.floor(i / 4) * 80} s={1} espora />
        ))}
        <Texto x={540} y={680} size={40} color={C.white} op={aparece(t, T.esporas)}>
          esporas de Bacillus cereus
        </Texto>
        <g opacity={aparece(t, T.coccion - 0.2)}>
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M ${300 + i * 120} 1330 q -30 -60 0 -120 q 30 60 0 120 z`} fill={C.orange} opacity={0.6 + 0.4 * Math.sin(t * 8 + i)} />
          ))}
          <Visto x={860} y={860} s={50} />
          <Texto x={540} y={1440} size={38} color={C.yellow}>
            aguantan la cocción
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// D. Horas a temperatura ambiente: despiertan, se multiplican y sueltan toxinas
export const Multiplican: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const n = Math.floor(interpolate(t, [T.multiplican - 0.2, T.toxinas], [2, 16], clamp));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.horas, T.destruyen], [1, 1.05])}>
        <Reloj x={260} y={760} r={90} frac={((t - T.horas) * 0.3) % 1} op={aparece(t, T.horas)} />
        <Texto x={600} y={780} size={36} color={C.white} op={aparece(t, T.horas)}>
          horas fuera de la nevera
        </Texto>
        <ellipse cx={540} cy={1100} rx={340} ry={170} fill="#F8F6EE" opacity={0.9} />
        {new Array(n).fill(0).map((_, i) => (
          <Bacteria key={i} x={300 + (i % 6) * 95} y={1020 + Math.floor(i / 6) * 70} s={0.8} espora={t < T.despiertan} />
        ))}
        <g opacity={aparece(t, T.toxinas)}>
          {new Array(8).fill(0).map((_, i) => (
            <circle key={i} cx={260 + random(`tx${i}`) * 560} cy={960 + random(`ty${i}`) * 260} r={14} fill="#E8414F" opacity={0.7} />
          ))}
          <Texto x={540} y={1360} size={38} color={C.red}>
            sueltan toxinas
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// E. Algunas toxinas no se destruyen al recalentar, ni en el microondas: vómitos en pocas horas
export const Microondas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.destruyen, T.sindrome], [1, 1.05])}>
        <rect x={200} y={820} width={680} height={440} rx={30} fill="#C8CED8" />
        <rect x={240} y={860} width={460} height={360} rx={16} fill="#2A2F3A" />
        <rect x={240} y={860} width={460} height={360} rx={16} fill="#F8C848" opacity={0.3 * aparece(t, T.microondas) * (0.6 + 0.4 * Math.sin(t * 6))} />
        <Tazon x={470} y={1120} s={0.8} t={t} />
        {new Array(5).fill(0).map((_, i) => (
          <circle key={i} cx={380 + i * 50} cy={1060} r={12} fill={C.red} />
        ))}
        <rect x={730} y={880} width={120} height={60} rx={8} fill="#2A2F3A" />
        <Texto x={540} y={680} size={38} color={C.red} op={aparece(t, T.destruyen)}>
          las toxinas no se destruyen
        </Texto>
        <Texto x={540} y={1400} size={38} color={C.white} op={aparece(t, T.vomitos)}>
          vómitos en pocas horas
        </Texto>
      </Lienzo>
    </>
  );
};

// F. Por eso le dicen el síndrome del arroz frito
export const Sindrome: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.sindrome, T.regla2], [1, 1.05])}>
        <ellipse cx={540} cy={1150} rx={300} ry={90} fill="#E9EEF5" />
        {new Array(30).fill(0).map((_, i) => (
          <ellipse key={i} cx={320 + random(`fx${i}`) * 440} cy={1100 + random(`fy${i}`) * 70} rx={14} ry={7} fill={["#F8E8A0", "#F8C848", "#8BC34A", C.orange][i % 4]} />
        ))}
        <Tarjeta x={140} y={700} w={800} h={110} op={aparece(t, T.sindrome - 0.2)}>
          <Texto x={540} y={770} size={42} color={C.yellow}>
            «síndrome del arroz frito»
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.sindrome} x={900} y={710} tam={80} color={C.yellow} />
    </>
  );
};

// G. La regla: enfríalo y a la nevera antes de una hora; caliéntalo solo una vez
export const Regla: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.regla2, T.si], [1, 1.06])}>
        <g opacity={aparece(t, T.regla2)}>
          <rect x={160} y={780} width={360} height={600} rx={30} fill="#E9EEF5" />
          <rect x={160} y={990} width={360} height={10} fill="#C8CED8" />
          <rect x={470} y={860} width={16} height={90} rx={8} fill="#8A90A4" />
          <rect x={470} y={1060} width={16} height={120} rx={8} fill="#8A90A4" />
          <Tazon x={340} y={1270} s={0.5} t={t} vapor={0} />
        </g>
        <Cifra x={760} y={900} texto="< 1 hora" sub="a la nevera" op={aparece(t, T.hora2 - 0.2)} color={C.cyan} w={400} />
        <Cifra x={760} y={1230} texto="1 vez" sub="recalentar solo una vez" op={aparece(t, T.vez - 0.2)} color={C.yellow} w={400} />
        <Texto x={540} y={680} size={44} color={C.white} op={aparece(t, T.regla2)}>
          la regla
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.hora2} x={760} y={880} r={240} color={C.cyan} />
      <Particulas t={t} d={T.vez} x={760} y={1200} n={20} semilla="rg" velocidad={240} gravedad={300} vida={0.8} duracion={0.2} colores={[C.yellow, "#FFFFFF"]} />
    </>
  );
};

// H. Cierre: si no, este arroz te puede enfermar (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.si, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
