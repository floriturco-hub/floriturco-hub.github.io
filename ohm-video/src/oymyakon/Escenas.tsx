import { interpolate, random } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/oymyakon/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Oymyakon (Yakutia): −67,7 °C (1933); ~500 habitantes; enero ~−50 °C; inversión térmica en el valle.
export const T = {
  cero: 1.89, // cero
  siberia: 2.76, // Siberia
  habitado: 6.51, // habitado
  final: 7.42, // final
  oymyakon: 10.98, // Oymyakon
  quinientas: 12.44, // quinientas
  enero: 14.00, // enero
  cincuenta: 16.00, // cincuenta
  valle: 18.25, // valle
  pesa: 20.73, // pesa
  atrapado: 21.89, // atrapado
  pestanas: 23.78, // pestañas
  plumas: 25.67, // plumas
  suelo: 27.27, // suelo
  tuberias: 29.82, // tuberías
  autos2: 31.42, // autos
  aceite: 33.09, // aceite
  bateria: 33.60, // batería
  encendidos: 35.56, // encendidos
  asi: 37.20, // Así
  fin: 39.64, // FIN
};

const NIEVE = "#F0F6FF";
const FRIO = "#6AC8FF";

const Nevada: React.FC<{ readonly t: number; readonly op?: number }> = ({ t, op = 1 }) => (
  <g opacity={op}>
    {new Array(30).fill(0).map((_, i) => {
      const u = (t * 0.2 + random(`n${i}`)) % 1;
      return <circle key={i} cx={random(`nx${i}`) * 1080 + 20 * Math.sin(t + i)} cy={560 + u * 960} r={4 + random(`nr${i}`) * 4} fill="#FFFFFF" opacity={0.8} />;
    })}
  </g>
);

const Casas: React.FC<{ readonly y: number }> = ({ y }) => (
  <g>
    {[0, 1, 2, 3].map((i) => (
      <g key={i} transform={`translate(${180 + i * 240} ${y})`}>
        <rect x={-70} y={-90} width={140} height={90} fill="#6A4A3A" />
        <path d="M -85 -90 L 0 -150 L 85 -90 Z" fill={NIEVE} />
        <rect x={-20} y={-60} width={40} height={30} fill={C.yellow} opacity={0.8} />
        <path d={`M 40 -140 q 10 -30 0 -60`} stroke="#C8C8D8" strokeWidth={8} fill="none" opacity={0.6} />
      </g>
    ))}
    <rect x={-60} y={y} width={1200} height={1520 - y} fill={NIEVE} />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill="#1A2A4A" />
    <Casas y={1250} />
    <Nevada t={t} />
    <Cifra x={540} y={850} texto="−67 °C" color={FRIO} w={420} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿cómo se vive a −67 °C?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.siberia], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={FRIO} />
    </>
  );
};

// B. En Siberia, la temperatura más baja de un lugar habitado + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.siberia, T.oymyakon], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#1A2A4A" />
      <Casas y={1300} />
      <Nevada t={t} />
      <Tarjeta x={340} y={640} w={400} h={100} op={aparece(t, T.siberia - 0.1)}>
        <Texto x={540} y={705} size={44} color={NIEVE}>
          Siberia
        </Texto>
      </Tarjeta>
      <Texto x={540} y={880} size={32} color={C.white} op={aparece(t, T.habitado)}>
        el lugar habitado más frío
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.oymyakon} texto="por qué los autos nunca se apagan: al final" />
    </Lienzo>
  );
};

// C. Oymyakon: unas 500 personas; en enero, unos −50 °C de promedio
export const Pueblo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.oymyakon, T.valle], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#1A2A4A" />
        <Tarjeta x={240} y={600} w={600} h={110} op={aparece(t, T.oymyakon - 0.1)}>
          <Texto x={540} y={670} size={50} color={FRIO}>
            Oymyakon
          </Texto>
        </Tarjeta>
        {new Array(10).fill(0).map((_, i) => (
          <Persona key={i} x={180 + (i % 5) * 180} y={900 + Math.floor(i / 5) * 200} s={0.5} color="#5A4A7A" op={aparece(t, T.quinientas + i * 0.04)} />
        ))}
        <Texto x={540} y={1180} size={32} color={C.white} op={aparece(t, T.quinientas)}>
          unas 500 personas
        </Texto>
        <Cifra x={540} y={1360} texto="−50 °C" sub="promedio en enero" op={aparece(t, T.cincuenta - 0.3)} color={FRIO} w={460} />
      </Lienzo>
      <Destello t={t} d={T.cincuenta} x={540} y={1340} tam={70} color={FRIO} />
    </>
  );
};

// D. Un valle rodeado de montañas: el aire frío, más pesado, se queda atrapado en el fondo
export const Valle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const nivel = interpolate(t, [T.pesa, T.atrapado + 0.6], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.valle, T.pestanas], [1, 1.05])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#2A3A5A" />
        <path d={`M -60 ${1350 - 260 * nivel} L 1140 ${1350 - 260 * nivel} L 1140 1520 L -60 1520 Z`} fill={FRIO} opacity={0.45} />
        <path d="M -60 760 L 260 1300 L 820 1300 L 1140 760 L 1140 1520 L -60 1520 Z" fill="#5A6A8A" />
        <path d="M -60 760 L 60 940 L 0 900 Z M 1140 760 L 1020 940 L 1080 900 Z" fill={NIEVE} />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M ${200 + i * 300} ${700 + ((t * 80 + i * 60) % 200)} l 0 60 m -20 -20 l 20 20 l 20 -20`} stroke={FRIO} strokeWidth={6} fill="none" opacity={aparece(t, T.pesa)} />
        ))}
        <Texto x={540} y={660} size={34} color={C.white} op={aparece(t, T.valle)}>
          un valle entre montañas
        </Texto>
        <Texto x={540} y={1440} size={34} color={FRIO} op={aparece(t, T.atrapado)}>
          el aire frío se queda atrapado
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.atrapado} x={540} y={1250} r={240} color={FRIO} />
    </>
  );
};

// E. Las pestañas se congelan, las plumas no escriben, el suelo está congelado: no hay tuberías bajo tierra
export const Vida: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.pestanas, T.autos2], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill="#1A2A4A" />
      <g opacity={aparece(t, T.pestanas)} transform="translate(300 780)">
        <path d="M -150 0 Q 0 -110 150 0 Q 0 110 -150 0 Z" fill="#F4F0F0" />
        <circle cx={0} cy={0} r={50} fill="#3A5A8A" />
        {new Array(9).fill(0).map((_, i) => (
          <line key={i} x1={-120 + i * 30} y1={-60 + Math.abs(i - 4) * 8} x2={-128 + i * 30} y2={-100 + Math.abs(i - 4) * 8} stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" />
        ))}
        <Texto x={0} y={150} size={28} color={NIEVE}>
          pestañas congeladas
        </Texto>
      </g>
      <g opacity={aparece(t, T.plumas)} transform="translate(780 780)">
        <rect x={-120} y={-16} width={240} height={32} rx={16} fill="#C8C8D8" />
        <Cruz x={0} y={0} s={60} />
        <Texto x={0} y={150} size={28} color={NIEVE}>
          las plumas no escriben
        </Texto>
      </g>
      <rect x={140} y={1100} width={800} height={260} rx={20} fill="#C8D8E8" opacity={aparece(t, T.suelo)} />
      <g opacity={aparece(t, T.tuberias)}>
        <rect x={240} y={1220} width={600} height={40} rx={20} fill="#8C88A8" />
        <Cruz x={540} y={1240} s={70} />
      </g>
      <Texto x={540} y={1440} size={32} color={C.white} op={aparece(t, T.tuberias)}>
        suelo congelado: sin tuberías bajo tierra
      </Texto>
    </Lienzo>
  );
};

// F. Si apagan los autos, el aceite y la batería se congelan: los dejan encendidos todo el día
export const Autos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.autos2, T.asi], [1, 1.06])}>
        <rect x={-60} y={560} width={1200} height={960} fill="#1A2A4A" />
        <rect x={-60} y={1240} width={1200} height={280} fill={NIEVE} />
        <g transform={`translate(540 ${1170 + 3 * Math.sin(t * 30)})`}>
          <path d="M -260 40 L -240 -40 Q -180 -110 -40 -110 L 120 -110 Q 200 -100 240 -40 L 260 40 Z" fill={C.red} />
          <rect x={-200} y={-100} width={160} height={60} rx={10} fill="#6AC8FF" opacity={0.6} />
          <rect x={-20} y={-100} width={140} height={60} rx={10} fill="#6AC8FF" opacity={0.6} />
          <circle cx={-160} cy={50} r={40} fill="#2A2A34" />
          <circle cx={160} cy={50} r={40} fill="#2A2A34" />
        </g>
        {[0, 1, 2].map((i) => {
          const u = (t * 0.8 + i / 3) % 1;
          return <circle key={i} cx={830 + 120 * u} cy={1190 - 60 * u} r={20 + 30 * u} fill="#C8C8D8" opacity={0.6 * (1 - u) * aparece(t, T.encendidos - 0.4)} />;
        })}
        <g opacity={aparece(t, T.aceite)} transform="translate(260 800)">
          <path d="M 0 -50 Q 40 0 30 30 Q 20 60 0 60 Q -20 60 -30 30 Q -40 0 0 -50 Z" fill="#3A2A14" stroke={FRIO} strokeWidth={4} />
          <Texto x={0} y={120} size={28} color={NIEVE}>
            aceite
          </Texto>
        </g>
        <g opacity={aparece(t, T.bateria)} transform="translate(820 800)">
          <rect x={-60} y={-40} width={120} height={80} rx={10} fill="#2A2A34" stroke={FRIO} strokeWidth={4} />
          <Texto x={0} y={120} size={28} color={NIEVE}>
            batería
          </Texto>
        </g>
        <Texto x={540} y={1400} size={36} color={C.yellow} op={aparece(t, T.encendidos)}>
          encendidos todo el día
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.encendidos} x={540} y={1100} tam={70} color={C.yellow} />
    </>
  );
};

// G. Cierre: así se vive a −67 °C (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.asi, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
