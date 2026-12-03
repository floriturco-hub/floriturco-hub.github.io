import { interpolate } from "remotion";
import { Destello, Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/vestidoazul/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). «El vestido» (2015): constancia del color; madrugadores -> blanco y dorado (Wallisch, 2017). Ilustración propia, no la foto.
export const T = {
  m2015: 1.67, // 2015
  foto: 2.69, // foto
  internet: 4.84, // internet
  final: 5.71, // final
  real: 8.87, // real
  azul: 9.67, // azul
  negro: 10.18, // negro
  pero: 10.96, // Pero
  sobreexpuesta: 11.89, // sobreexpuesta
  luz: 13.89, // luz
  cerebro: 15.27, // cerebro
  resta: 16.14, // resta
  adivinar: 17.45, // adivinar
  si1: 19.53, // Si
  sombra: 20.91, // sombra
  blanco: 23.13, // blanco
  si2: 24.36, // Si
  amarilla: 25.24, // amarilla
  negro2: 28.36, // negro
  ys: 29.11, // ¿Y
  estudio: 30.25, // estudio
  madrugan: 31.56, // madrugan
  blanco2: 34.84, // blanco
  eso: 36.29, // eso
  fin: 38.69, // FIN
};

const AZ = "#3A4FA8";
const NE = "#1A1A22";
const BL = "#E8E4F0";
const DO = "#C8A04A";
const AMBIG = ["#8A93C8", "#7A6A3A"] as const;

// Vestido ilustrado con cuerpo de color `a` y franjas de color `b`
const Vestido: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly a: string; readonly b: string; readonly op?: number }> = ({ x, y, s = 1, a, b, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M -70 -260 L 70 -260 L 90 -120 L 180 240 L -180 240 L -90 -120 Z" fill={a} />
    <path d="M -70 -260 Q 0 -220 70 -260" stroke={b} strokeWidth={10} fill="none" />
    {[-110, 10, 130].map((yy) => (
      <rect key={yy} x={-200} y={yy} width={400} height={34} fill={b} clipPath="url(#vest)" />
    ))}
    <defs>
      <clipPath id="vest">
        <path d="M -70 -260 L 70 -260 L 90 -120 L 180 240 L -180 240 L -90 -120 Z" />
      </clipPath>
    </defs>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ q }) => (
  <>
    <rect x={160} y={620} width={760} height={860} rx={20} fill="#C8C0A0" opacity={0.35} />
    <Vestido x={540} y={1050} s={1.25} a={AMBIG[0]} b={AMBIG[1]} />
    <Texto x={860} y={760} size={140} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿azul o blanco?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.m2015], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={AZ} />
    </>
  );
};

// B. En 2015, la foto de un vestido dividió a todo internet + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.m2015, T.real], [1, 1.05])}>
      <Cifra x={540} y={720} texto="2015" op={aparece(t, T.m2015)} w={420} />
      <Vestido x={540} y={1060} s={0.8} a={AMBIG[0]} b={AMBIG[1]} op={aparece(t, T.foto)} />
      <g opacity={aparece(t, T.internet)}>
        {[0, 1, 2].map((i) => (
          <Persona key={`a${i}`} x={120 + i * 80} y={1380} s={0.35} color={AZ} />
        ))}
        {[0, 1, 2].map((i) => (
          <Persona key={`b${i}`} x={800 + i * 80} y={1380} s={0.35} color={DO} />
        ))}
      </g>
      <BucleAbierto t={t} d={T.final} hasta={T.real} texto="tu horario de sueño: al final" />
    </Lienzo>
  );
};

// C. El vestido real era azul con negro; la foto, sobreexpuesta, no dejaba claro qué luz lo iluminaba
export const Real: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const exp = interpolate(t, [T.sobreexpuesta, T.sobreexpuesta + 0.6], [0, 0.6], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.real, T.cerebro], [1, 1.05])}>
        <Texto x={540} y={670} size={42} color={C.white} op={aparece(t, T.real)}>
          el vestido real
        </Texto>
        <Vestido x={540} y={1040} s={0.95} a={t > T.azul ? AZ : AMBIG[0]} b={t > T.negro ? NE : AMBIG[1]} op={aparece(t, T.real)} />
        <rect x={250} y={730} width={580} height={600} fill="#FFFFFF" opacity={exp} />
        <Texto x={540} y={1400} size={38} color={C.yellow} op={aparece(t, T.luz)}>
          ¿qué luz lo iluminaba?
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.negro} x={540} y={900} tam={70} color={AZ} />
    </>
  );
};

// D. Tu cerebro resta el color de la luz: sombra azulada -> blanco y dorado; luz amarilla -> azul y negro
export const Resta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.cerebro, T.ys], [1, 1.05])}>
      <Texto x={540} y={660} size={38} color={C.white} op={aparece(t, T.resta)}>
        tu cerebro resta el color de la luz
      </Texto>
      <g opacity={aparece(t, T.si1)}>
        <rect x={60} y={720} width={460} height={700} rx={26} fill="#2A3A7A" opacity={0.7} />
        <Texto x={290} y={790} size={30} color={C.white} op={aparece(t, T.sombra)}>
          supone sombra azulada
        </Texto>
        <Vestido x={290} y={1110} s={0.6} a={t > T.blanco ? BL : AMBIG[0]} b={t > T.blanco ? DO : AMBIG[1]} />
        <Texto x={290} y={1380} size={32} color={DO} op={aparece(t, T.blanco)}>
          blanco y dorado
        </Texto>
      </g>
      <g opacity={aparece(t, T.si2)}>
        <rect x={560} y={720} width={460} height={700} rx={26} fill="#7A5A1A" opacity={0.7} />
        <Texto x={790} y={790} size={30} color={C.white} op={aparece(t, T.amarilla)}>
          supone luz amarilla
        </Texto>
        <Vestido x={790} y={1110} s={0.6} a={t > T.negro2 - 0.5 ? AZ : AMBIG[0]} b={t > T.negro2 - 0.5 ? NE : AMBIG[1]} />
        <Texto x={790} y={1380} size={32} color="#8A9AF0" op={aparece(t, T.negro2 - 0.5)}>
          azul y negro
        </Texto>
      </g>
    </Lienzo>
  );
};

// E. ¿Y el sueño? Quienes madrugan, más acostumbrados a la luz del día, tendían a verlo blanco y dorado
export const Sueno: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ys, T.eso], [1, 1.05])}>
        <Tarjeta x={290} y={600} w={500} h={110} op={aparece(t, T.estudio)}>
          <Texto x={540} y={672} size={44} color={C.yellow}>
            un estudio
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.madrugan)}>
          <circle cx={540} cy={900} r={110} fill="#FFC83D" filter="url(#brillo)" />
          {Array.from({ length: 10 }, (_, i) => (
            <line
              key={i}
              x1={540 + 140 * Math.cos(i * 0.628 + t * 0.5)}
              y1={900 + 140 * Math.sin(i * 0.628 + t * 0.5)}
              x2={540 + 180 * Math.cos(i * 0.628 + t * 0.5)}
              y2={900 + 180 * Math.sin(i * 0.628 + t * 0.5)}
              stroke="#FFC83D"
              strokeWidth={10}
              strokeLinecap="round"
            />
          ))}
          <Texto x={540} y={1130} size={38} color={C.white}>
            quienes madrugan
          </Texto>
        </g>
        <Vestido x={540} y={1330} s={0.35} a={BL} b={DO} op={aparece(t, T.blanco2)} />
        <Texto x={540} y={1470} size={34} color={DO} op={aparece(t, T.blanco2)}>
          → blanco y dorado
        </Texto>
      </Lienzo>
      <Particulas t={t} d={T.blanco2} x={540} y={1330} n={22} color={DO} semilla="madruga" />
      <Onda t={t} d={T.madrugan} x={540} y={900} r={260} color="#FFC83D" />
    </>
  );
};

// F. Cierre: por eso discutimos: ¿azul o blanco? (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
