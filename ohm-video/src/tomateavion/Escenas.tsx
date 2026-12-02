import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Medidor } from "../components/Piezas";
import { CabezaPerfil } from "../components/CabezaPerfil";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/tomateavion/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Avión genérico, sin aerolíneas ni marcas.
export const T = {
  sabores: 0.96, // sabores
  si: 1.90, // Sí
  final: 2.70, // final
  jugo: 3.34, // jugo
  cabina: 6.38, // cabina
  seco: 7.64, // seco
  presion: 8.34, // presión
  metros: 10.24, // metros
  eso: 11.30, // Eso
  reseca: 11.64, // reseca
  olfato: 13.04, // olfato
  apagan: 14.34, // apagan
  salado: 15.24, // salado
  dulce: 15.76, // dulce
  menos: 17.72, // menos
  por: 18.52, // Por
  comida: 19.10, // comida
  sal: 20.36, // sal
  especias: 20.78, // especias
  ademas: 21.68, // Además
  ruido: 22.46, // ruido
  motores: 22.94, // motores
  estudio: 24.66, // estudio
  apaga: 26.08, // apaga
  realza: 27.34, // realza
  umami: 28.12, // umami
  jugo2: 29.14, // jugo
  tomate: 30.02, // tomate
  umami2: 31.16, // umami
  fresco: 32.84, // fresco
  acido: 33.74, // ácido
  eso2: 34.48, // eso
  fin: 36.20, // FIN
};

const ROJO = "#D8342C";

// Ventanilla con cielo y nubes que pasan
const Ventanilla: React.FC<{ readonly t: number; readonly x: number; readonly y: number; readonly s?: number }> = ({ t, x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={-230} width={340} height={460} rx={150} fill="#D9DEE8" />
    <defs>
      <clipPath id={`vent${x}`}>
        <rect x={-130} y={-190} width={260} height={380} rx={120} />
      </clipPath>
      <linearGradient id={`cielo${x}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2F7FE0" />
        <stop offset="1" stopColor="#9FD4FF" />
      </linearGradient>
    </defs>
    <g clipPath={`url(#vent${x})`}>
      <rect x={-130} y={-190} width={260} height={380} fill={`url(#cielo${x})`} />
      {[0, 1, 2].map((i) => {
        const cx = 200 - ((t * 120 + i * 170) % 520);
        return (
          <g key={i} opacity={0.95}>
            <ellipse cx={cx} cy={60 + i * 40} rx={80} ry={30} fill="#FFFFFF" />
            <ellipse cx={cx + 40} cy={44 + i * 40} rx={50} ry={30} fill="#FFFFFF" />
          </g>
        );
      })}
    </g>
  </g>
);

// Vaso de jugo de tomate
const Jugo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -80 -170 L 80 -170 L 66 140 Q 0 160 -66 140 Z" fill="#F2F6FF" opacity={0.35} stroke="#FFFFFF" strokeWidth={4} />
    <path d="M -74 -110 L 74 -110 L 64 134 Q 0 152 -64 134 Z" fill={ROJO} />
    <ellipse cx={0} cy={-110} rx={74} ry={14} fill="#F05A4C" />
    <rect x={30} y={-240} width={14} height={200} rx={6} fill="#7FD06A" transform="rotate(12)" />
  </g>
);

const Tomate: React.FC<{ readonly x: number; readonly y: number; readonly r?: number }> = ({ x, y, r = 70 }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={ROJO} />
    <path d={`M ${x - r * 0.4} ${y - r * 0.85} l ${r * 0.4} ${r * 0.25} l ${r * 0.4} ${-r * 0.25} l ${-r * 0.2} ${r * 0.35} l ${-r * 0.4} 0 Z`} fill="#3D9A3A" />
    <circle cx={x - r * 0.35} cy={y - r * 0.3} r={r * 0.18} fill="#FF9A8A" opacity={0.6} />
  </g>
);

// Bandeja con la comida del avión
const Bandeja: React.FC<{ readonly t: number; readonly sal?: number; readonly especias?: number; readonly gris?: number }> = ({ t, sal = 0, especias = 0, gris = 0 }) => (
  <g>
    <rect x={150} y={1080} width={780} height={320} rx={30} fill="#8A90A4" />
    <rect x={180} y={1110} width={720} height={260} rx={22} fill="#B8BED0" />
    <ellipse cx={420} cy={1240} rx={170} ry={100} fill="#F2F4F8" />
    <ellipse cx={420} cy={1230} rx={120} ry={66} fill={gris > 0.5 ? "#9A8A70" : "#E8A040"} />
    <ellipse cx={380} cy={1210} rx={40} ry={22} fill={gris > 0.5 ? "#7A8A70" : "#5AAE4A"} />
    {/* vapor del aroma */}
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M ${380 + i * 40} 1150 q -20 -40 0 -80 q 20 -40 0 -80`} fill="none" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={(1 - gris) * (0.4 + 0.3 * Math.sin(t * 4 + i))} />
    ))}
    <g opacity={sal} transform={`translate(0 ${(1 - sal) * -60})`}>
      <rect x={660} y={1150} width={70} height={130} rx={20} fill="#F2F4F8" />
      <rect x={660} y={1150} width={70} height={36} rx={14} fill="#AEB4C0" />
      <Texto x={695} y={1250} size={34} color="#4A5060">
        S
      </Texto>
    </g>
    <g opacity={especias} transform={`translate(0 ${(1 - especias) * -60})`}>
      <rect x={760} y={1150} width={70} height={130} rx={20} fill="#4A3A30" />
      <rect x={760} y={1150} width={70} height={36} rx={14} fill="#AEB4C0" />
      {new Array(10).fill(0).map((_, i) => (
        <circle key={i} cx={430 + random(`es${i}`) * 100 - 50} cy={1220 + random(`et${i}`) * 30} r={4} fill="#C0392B" />
      ))}
    </g>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Ventanilla t={t} x={540} y={780} />
    <Bandeja t={t} />
    <Jugo x={810} y={1170} s={0.7} />
    <Texto x={250} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿el avión cambia los sabores?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.si], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Sí + bucle abierto (el jugo que sabe mejor en el aire)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.si, T.cabina], [1, 1.05])}>
        <Ventanilla t={t} x={540} y={900} s={1.2} />
        <Texto x={540} y={1300} size={80} color={C.yellow} op={aparece(t, T.si)}>
          SÍ
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.cabina} texto="el jugo que sabe mejor: al final" />
      </Lienzo>
    </>
  );
};

// C. En la cabina el aire es muy seco y la presión es como a más de 2000 m
export const Cabina: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const hum = interpolate(t, [T.seco - 0.2, T.seco + 0.8], [0.6, 0.12], clamp);
  const alt = Math.round(interpolate(t, [T.presion, T.metros + 0.4], [0, 2400], clamp));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cabina, T.eso], [1, 1.05])}>
        {/* fuselaje en corte */}
        <circle cx={540} cy={900} r={300} fill="#E9EEF5" />
        <circle cx={540} cy={900} r={270} fill="#3A3F5C" />
        <rect x={270} y={1000} width={540} height={20} fill="#8A90A4" />
        {[360, 450, 630, 720].map((x) => (
          <g key={x}>
            <rect x={x - 34} y={890} width={68} height={110} rx={14} fill="#5A6AA8" />
            <circle cx={x} cy={860} r={26} fill="#E8B48E" />
          </g>
        ))}
        <Medidor x={150} y={1290} w={360} valor={hum} color={C.cyan} etiqueta="humedad" op={aparece(t, T.seco - 0.3)} />
        <Texto x={330} y={1380} size={36} color={C.cyan} op={aparece(t, T.seco)}>
          muy seco
        </Texto>
        <g opacity={aparece(t, T.presion)}>
          <path d="M 600 1420 L 760 1220 L 820 1290 L 880 1200 L 980 1420 Z" fill="#5A6A8A" />
          <path d="M 760 1220 L 790 1258 L 730 1258 Z M 880 1200 L 910 1240 L 850 1240 Z" fill="#FFFFFF" />
          <Texto x={790} y={1180} size={44} color={C.yellow}>
            {`${alt} m`}
          </Texto>
        </g>
      </Lienzo>
    </>
  );
};

// D. Eso reseca la nariz y, sin olfato, los sabores se apagan
export const Nariz: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const apaga = interpolate(t, [T.apagan - 0.2, T.apagan + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.eso, T.salado], [1, 1.04])}>
        <g transform="translate(-60 40) scale(0.86)">
          <CabezaPerfil />
        </g>
        {/* aromas que llegan a la nariz y se cortan */}
        {[0, 1, 2, 3].map((i) => {
          const u = ((t * 0.6 + i * 0.25) % 1);
          return <circle key={i} cx={1010 - u * 250} cy={900 - 30 * Math.sin(u * 6 + i)} r={12} fill="#FFB04A" opacity={(1 - aparece(t, T.olfato)) * 0.9} filter="url(#brillo)" />;
        })}
        <Cruz x={790} y={880} s={60} op={aparece(t, T.olfato)} />
        <Texto x={540} y={540} size={40} color={C.white} op={aparece(t, T.reseca)}>
          reseca la nariz
        </Texto>
        <Texto x={540} y={1470} size={40} color={C.grey} op={aparece(t, T.olfato)}>
          sin olfato, los sabores se apagan
        </Texto>
        <g opacity={1 - 0.7 * apaga}>
          {["#FF6A4A", "#FFD24A", "#7AE070"].map((c, i) => (
            <circle key={c} cx={960} cy={1100 + i * 90} r={30} fill={c} />
          ))}
        </g>
      </Lienzo>
    </>
  );
};

// E. Lo salado y lo dulce se perciben hasta un 30 % menos
export const Bajan: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.menos - 0.6, T.menos + 0.4], [1, 0.7], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.salado, T.por], [1, 1.05])}>
        <Medidor x={220} y={860} w={640} valor={k} color="#E8ECF2" etiqueta="salado" op={aparece(t, T.salado)} />
        <Medidor x={220} y={1060} w={640} valor={k} color="#FF8AC0" etiqueta="dulce" op={aparece(t, T.dulce)} />
        <Cifra x={540} y={1350} texto="−30 %" op={aparece(t, T.menos)} color={C.red} w={420} />
      </Lienzo>
    </>
  );
};

// F. Por eso la comida de avión lleva más sal y especias
export const Comida: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.por, T.ademas], [1, 1.05])}>
        <Ventanilla t={t} x={540} y={760} s={0.8} />
        <Bandeja t={t} sal={aparece(t, T.sal)} especias={aparece(t, T.especias)} />
        <Texto x={540} y={1000} size={40} color={C.yellow} op={aparece(t, T.sal)}>
          + sal y especias
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.sal} x={730} y={1150} tam={80} color={C.yellow} />
    </>
  );
};

// G. El ruido de los motores apaga el dulce pero realza el umami
export const Ruido: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const dulce = interpolate(t, [T.apaga, T.apaga + 0.8], [0.8, 0.45], clamp);
  const umami = interpolate(t, [T.realza, T.realza + 0.8], [0.5, 0.95], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ademas, T.jugo2], [1, 1.05])}>
        {/* motor */}
        <g transform="translate(540 820)" opacity={aparece(t, T.ademas)}>
          <ellipse cx={0} cy={0} rx={200} ry={170} fill="#C8CED8" />
          <ellipse cx={0} cy={0} rx={160} ry={136} fill="#2A2F3A" />
          <g transform={`rotate(${t * 900})`}>
            {new Array(12).fill(0).map((_, i) => (
              <path key={i} d="M 0 0 L 130 -18 L 130 18 Z" transform={`rotate(${i * 30})`} fill="#8A90A4" />
            ))}
          </g>
          <circle r={30} fill="#E9EEF5" />
        </g>
        {[0, 1, 2].map((i) => {
          const u = ((t - T.motores) * 0.8 + i / 3) % 1;
          return t > T.motores ? (
            <circle key={i} cx={540} cy={820} r={220 + u * 260} fill="none" stroke={C.purpleLight} strokeWidth={6 * (1 - u)} opacity={1 - u} />
          ) : null;
        })}
        <Texto x={540} y={600} size={40} color={C.white} op={aparece(t, T.estudio)}>
          un estudio encontró:
        </Texto>
        <Medidor x={220} y={1180} w={640} valor={dulce} color="#FF8AC0" etiqueta="dulce" op={aparece(t, T.apaga)} />
        <Medidor x={220} y={1340} w={640} valor={umami} color={C.orange} etiqueta="umami" op={aparece(t, T.realza)} />
      </Lienzo>
    </>
  );
};

// H. El jugo de tomate, lleno de umami: en el aire sabe más fresco y menos ácido
export const JugoTomate: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.jugo2, T.eso2], [1, 1.06])}>
        <Jugo x={420} y={1040} s={1.6} />
        <Tomate x={790} y={1170} r={90} />
        <Particulas t={t} d={T.umami2} x={420} y={860} n={30} semilla="um" velocidad={300} gravedad={0} vida={0.9} duracion={0.2} colores={["#FFB04A", "#FFD27A"]} />
        <Texto x={540} y={600} size={48} color={C.orange} op={aparece(t, T.umami2)}>
          lleno de umami
        </Texto>
        <Texto x={780} y={880} size={40} color={C.cyan} op={aparece(t, T.fresco)}>
          + fresco
        </Texto>
        <Texto x={780} y={940} size={40} color={C.yellow} op={aparece(t, T.acido)}>
          − ácido
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.tomate} x={420} y={1040} r={300} color={ROJO} />
    </>
  );
};

// I. Cierre: por eso tanta gente lo pide en el avión (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso2, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
