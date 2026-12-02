import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cruz, Medidor, Visto } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cerrarapps/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Teléfono genérico, sin logos.
export const T = {
  bateria: 1.20, // batería
  mucha: 2.06, // Mucha
  noche: 3.80, // noche
  final: 4.70, // final
  apple: 6.06, // Apple
  sales: 7.08, // sales
  congela: 8.78, // congela
  energia: 10.82, // energía
  fuerza: 12.46, // fuerza
  cero: 14.62, // cero
  gasta: 17.24, // gasta
  android: 19.42, // Android
  suspender: 23.10, // suspender
  vale: 25.36, // vale
  colgo: 27.12, // colgó
  gps: 28.24, // GPS
  apple2: 30.22, // Apple
  correo: 33.66, // correo
  cerrar: 37.30, // Cerrar
  fin: 39.14, // FIN
};

const APPS = ["#E85A8A", "#5FC8FF", "#3DBE6A", "#F2C230", "#C080FF"];

const Telefono: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly children?: React.ReactNode }> = ({ x, y, s = 1, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={-330} width={340} height={660} rx={46} fill="#1A1A24" stroke="#5A6070" strokeWidth={6} />
    <rect x={-150} y={-300} width={300} height={600} rx={30} fill="#0E1426" />
    <rect x={-40} y={-318} width={80} height={14} rx={7} fill="#2A2F3A" />
    <defs>
      <clipPath id={`pant${Math.round(x)}${Math.round(y)}`}>
        <rect x={-150} y={-300} width={300} height={600} rx={30} />
      </clipPath>
    </defs>
    <g clipPath={`url(#pant${Math.round(x)}${Math.round(y)})`}>{children}</g>
  </g>
);

const Bateria: React.FC<{ readonly x: number; readonly y: number; readonly nivel: number; readonly s?: number }> = ({ x, y, nivel, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-80} y={-36} width={160} height={72} rx={14} fill="none" stroke="#E9EEF5" strokeWidth={8} />
    <rect x={82} y={-14} width={14} height={28} rx={4} fill="#E9EEF5" />
    <rect x={-70} y={-26} width={140 * nivel} height={52} rx={8} fill={nivel > 0.5 ? "#3DDC84" : nivel > 0.25 ? C.yellow : C.red} />
  </g>
);

// Tarjetas del selector de apps
const Selector: React.FC<{ readonly t: number; readonly quita?: number; readonly hielo?: number }> = ({ quita = 0, hielo = 0 }) => (
  <g>
    {APPS.slice(0, 3).map((c, i) => {
      const sube = Math.max(0, Math.min(1, quita * 3 - i)) * 700;
      return (
        <g key={c} transform={`translate(${-60 + i * 60} ${-60 - sube + i * 10}) rotate(${-6 + i * 6})`}>
          <rect x={-90} y={-170} width={180} height={300} rx={20} fill={c} opacity={0.9} />
          <rect x={-70} y={-140} width={140} height={20} rx={6} fill="#FFFFFF" opacity={0.6} />
          <rect x={-90} y={-170} width={180} height={300} rx={20} fill="#DFF4FF" opacity={hielo * 0.55} />
          {hielo > 0 ? <path d="M -60 -80 l 20 20 m -20 0 l 20 -20 M 40 40 l 20 20 m -20 0 l 20 -20" stroke="#FFFFFF" strokeWidth={5} opacity={hielo} /> : null}
        </g>
      );
    })}
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Telefono x={540} y={1020} s={1.1}>
      <Selector t={t} quita={((t % 3) / 3) * 1.2} />
    </Telefono>
    <Bateria x={540} y={600} nivel={0.6} />
    <Texto x={860} y={820} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cerrar apps ahorra batería?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.mucha], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.cyan} />
    </>
  );
};

// B. Mucha gente las cierra cada noche + bucle abierto (lo que respondió Apple)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mucha, T.sales], [1, 1.05])}>
        <Telefono x={540} y={1060}>
          <Selector t={t} quita={interpolate(t, [T.mucha, T.noche + 0.6], [0, 1], clamp)} />
        </Telefono>
        <g opacity={aparece(t, T.noche)}>
          <circle cx={860} cy={640} r={60} fill="#F2F0E0" filter="url(#brillo)" />
          <circle cx={885} cy={625} r={52} fill="#0E0B22" />
        </g>
        <BucleAbierto t={t} d={T.final} hasta={T.sales} texto="lo que respondió Apple: al final" />
      </Lienzo>
    </>
  );
};

// C. Al salir, el sistema congela la app en la memoria: casi no gasta
export const Congela: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.sales, T.fuerza], [1, 1.05])}>
        <Telefono x={540} y={1060}>
          <Selector t={t} hielo={aparece(t, T.congela)} />
        </Telefono>
        <Texto x={540} y={620} size={44} color="#BFE8FF" op={aparece(t, T.congela)}>
          congelada en la memoria
        </Texto>
        <Bateria x={540} y={700} nivel={0.8} s={0.8} />
        <Visto x={700} y={700} s={40} op={aparece(t, T.energia)} />
      </Lienzo>
      <Onda t={t} d={T.congela} x={540} y={1000} r={300} color="#BFE8FF" />
    </>
  );
};

// D. Si la cierras a la fuerza, arranca desde cero: gasta más batería y tarda más
export const Fuerza: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const carga = interpolate(t, [T.cero, T.gasta + 0.6], [0, 1], clamp);
  const bat = interpolate(t, [T.gasta - 0.2, T.gasta + 1], [0.8, 0.45], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.fuerza, T.android], [1, 1.05])}>
        <Telefono x={540} y={1060}>
          <g opacity={1 - aparece(t, T.cero - 0.3)}>
            <Selector t={t} quita={interpolate(t, [T.fuerza, T.fuerza + 0.8], [0, 0.4], clamp)} />
          </g>
          <g opacity={aparece(t, T.cero - 0.3)}>
            <circle cx={0} cy={-60} r={70} fill="none" stroke="#2A3448" strokeWidth={14} />
            <circle cx={0} cy={-60} r={70} fill="none" stroke={C.cyan} strokeWidth={14} pathLength={1} strokeDasharray={`${carga} 1`} transform="rotate(-90 0 -60)" />
            <text x={0} y={100} textAnchor="middle" fontSize={34} fill={C.white} fontFamily="sans-serif">
              cargando...
            </text>
          </g>
        </Telefono>
        <Texto x={540} y={620} size={44} color={C.red} op={aparece(t, T.fuerza)}>
          cerrarla a la fuerza
        </Texto>
        <Bateria x={540} y={700} nivel={bat} s={0.8} />
        <Texto x={540} y={1460} size={40} color={C.red} op={aparece(t, T.gasta)}>
          gasta más y tarda más
        </Texto>
      </Lienzo>
    </>
  );
};

// E. Android es parecido: el sistema decide qué suspender cuando necesita memoria
export const Android: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = aparece(t, T.suspender);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.android, T.vale], [1, 1.05])}>
        <Texto x={540} y={620} size={44} color="#3DDC84" op={aparece(t, T.android)}>
          Android: parecido
        </Texto>
        <Medidor x={190} y={760} w={700} valor={0.85 - 0.3 * k} color={C.purpleLight} etiqueta="memoria" />
        {APPS.map((c, i) => (
          <g key={c} opacity={i === 4 ? 1 - k * 0.7 : 1}>
            <rect x={150 + i * 160} y={900} width={130} height={200} rx={18} fill={c} />
            {i === 4 ? (
              <Texto x={215 + i * 160} y={1020} size={50} color={C.white} op={k}>
                z
              </Texto>
            ) : null}
          </g>
        ))}
        <Texto x={540} y={1240} size={38} color={C.white} op={aparece(t, T.suspender)}>
          el sistema decide solo
        </Texto>
      </Lienzo>
    </>
  );
};

// F. Solo vale la pena si se colgó o si usa el GPS en segundo plano
export const Excepciones: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.vale, T.apple2], [1, 1.05])}>
        <Texto x={540} y={620} size={44} color={C.yellow} op={aparece(t, T.vale)}>
          solo vale la pena si...
        </Texto>
        <g opacity={aparece(t, T.colgo)}>
          <rect x={150} y={760} width={320} height={420} rx={30} fill="#2A2F3A" stroke="#5A6070" strokeWidth={6} />
          <circle cx={310} cy={920} r={60} fill="none" stroke={C.red} strokeWidth={12} />
          <line x1={270} y1={880} x2={350} y2={960} stroke={C.red} strokeWidth={12} />
          <Texto x={310} y={1250} size={38} color={C.white}>
            se colgó
          </Texto>
        </g>
        <g opacity={aparece(t, T.gps)}>
          <rect x={610} y={760} width={320} height={420} rx={30} fill="#2A2F3A" stroke="#5A6070" strokeWidth={6} />
          <path d="M 770 1020 C 710 950 710 860 770 860 C 830 860 830 950 770 1020 Z" fill={C.red} />
          <circle cx={770} cy={900} r={18} fill="#FFFFFF" />
          {[0, 1].map((k) => (
            <circle key={k} cx={770} cy={940} r={60 + (((t * 60) + k * 40) % 80)} fill="none" stroke={C.cyan} strokeWidth={4} opacity={0.5} />
          ))}
          <Texto x={770} y={1250} size={38} color={C.white}>
            GPS de fondo
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// G. En 2016, un directivo de Apple respondió por correo: «No y no»
export const Correo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.apple2, T.cerrar], [1, 1.06])}>
        <Texto x={540} y={620} size={52} color={C.yellow} op={aparece(t, T.apple2)}>
          2016
        </Texto>
        <g opacity={aparece(t, T.apple2 + 0.4)}>
          <rect x={140} y={720} width={800} height={520} rx={30} fill="#F2F4F8" />
          <path d="M 140 760 L 540 1000 L 940 760" fill="none" stroke="#C8CED8" strokeWidth={8} />
        </g>
        <Tarjeta x={240} y={880} w={600} h={180} op={aparece(t, T.correo + 0.6)}>
          <Texto x={540} y={1000} size={96} color={C.yellow}>
            «No y no»
          </Texto>
        </Tarjeta>
        <Particulas t={t} d={T.correo + 0.6} x={540} y={960} n={36} semilla="cor" velocidad={420} gravedad={400} vida={1} duracion={0.2} colores={[C.yellow, "#FFFFFF"]} />
      </Lienzo>
      <Destello t={t} d={T.correo + 0.6} x={820} y={890} tam={100} color={C.yellow} />
    </>
  );
};

// H. Cierre: cerrar apps no ahorra batería (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.cerrar, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
      <Cruz x={540} y={600} s={70} op={aparece(t, T.cerrar + 0.4)} />
    </Lienzo>
  );
};
