import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/verbajoagua/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). Niños moken: Gislén et al., Current Biology 2003 (agudeza submarina ~2x).
export const T = {
  borroso: 0.58, // borroso
  ojos: 2.25, // ojos
  agua: 2.98, // agua
  final: 5.09, // final
  enfoque: 8.65, // enfoque
  cornea: 10.18, // córnea
  transparente: 11.20, // transparente
  dobla: 14.04, // dobla
  aire: 15.05, // aire
  igual: 18.40, // igual
  casi: 20.66, // casi
  detras: 23.15, // detrás
  desenfocado: 24.87, // desenfocado
  gafas: 26.07, // gafas
  aire2: 28.07, // aire
  ninos2: 29.82, // niños
  moken: 30.69, // moken
  pupila: 33.16, // pupila
  maximo: 34.51, // máximo
  doble: 35.74, // doble
  eso: 37.05, // eso
  fin: 38.47, // FIN
};

const AGUA = "#1A4A7A";

// Pez borroso: varias copias desplazadas
const Pez: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly blur?: number; readonly color?: string }> = ({ x, y, s = 1, blur = 1, color = C.orange }) => (
  <g>
    {[-1, 0, 1].map((k) => (
      <g key={k} transform={`translate(${x + k * 18 * blur} ${y + k * 8 * blur}) scale(${s})`} opacity={k === 0 ? 0.6 : 0.3 * blur}>
        <ellipse cx={0} cy={0} rx={90} ry={50} fill={color} />
        <path d="M 80 0 L 150 -50 L 150 50 Z" fill={color} />
        <circle cx={-50} cy={-10} r={10} fill="#1A1A1A" />
      </g>
    ))}
  </g>
);

// Corte del ojo con rayos; foco = x donde convergen; agua de fondo opcional
const OjoCorte: React.FC<{ readonly foco: number; readonly agua?: number; readonly gafas?: number; readonly op?: number }> = ({ foco, agua = 0, gafas = 0, op = 1 }) => {
  const cx = 600;
  const cy = 1000;
  return (
    <g opacity={op}>
      <rect x={-60} y={700} width={1200} height={600} fill={AGUA} opacity={agua * 0.8} />
      <g opacity={gafas}>
        <rect x={300} y={780} width={110} height={440} rx={30} fill="#BFE8FF" opacity={0.35} />
        <rect x={290} y={780} width={14} height={440} fill="#BFE8FF" />
      </g>
      <circle cx={cx} cy={cy} r={200} fill="#F4F0F0" />
      <path d={`M ${cx - 190} ${cy - 70} Q ${cx - 250} ${cy} ${cx - 190} ${cy + 70}`} fill="#BFE8FF" stroke="#8AC8F0" strokeWidth={6} />
      <ellipse cx={cx - 110} cy={cy} rx={30} ry={70} fill="#D8E8F8" stroke="#8AC8F0" strokeWidth={4} />
      <path d={`M ${cx + 120} ${cy - 160} A 200 200 0 0 1 ${cx + 120} ${cy + 160}`} stroke={C.red} strokeWidth={14} fill="none" />
      {[-60, 0, 60].map((dy) => (
        <g key={dy}>
          <line x1={120} y1={cy + dy} x2={cx - 230} y2={cy + dy} stroke={C.yellow} strokeWidth={6} />
          <line x1={cx - 230} y1={cy + dy} x2={foco} y2={cy} stroke={C.yellow} strokeWidth={6} />
        </g>
      ))}
      <circle cx={foco} cy={cy} r={14} fill={C.yellow} filter="url(#brillo)" />
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <rect x={-60} y={560} width={1200} height={960} fill={AGUA} opacity={0.8} />
    <Pez x={420 + 30 * Math.sin(t)} y={950} s={1.3} />
    <Pez x={760} y={1220} s={0.8} color={C.yellow} />
    <Texto x={880} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué ves borroso nadando?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.ojos], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color="#6AC8FF" />
    </>
  );
};

// B. Abres los ojos bajo el agua y todo se ve borroso + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.ojos, T.enfoque], [1, 1.05])}>
      <rect x={-60} y={560} width={1200} height={960} fill={AGUA} opacity={0.8 * aparece(t, T.agua - 0.3)} />
      <Persona x={300} y={1150} s={1} color="#3A6A9A" />
      <Pez x={720} y={1000} s={1} blur={aparece(t, T.agua)} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={360 + i * 20} cy={900 - ((t * 80 + i * 60) % 300)} r={10} fill="#BFE8FF" opacity={0.6} />
      ))}
      <BucleAbierto t={t} d={T.final} hasta={T.enfoque} texto="los niños que sí ven nítido: al final" />
    </Lienzo>
  );
};

// C. La córnea hace la mayor parte del enfoque: la luz se dobla al pasar del aire al ojo
export const Cornea: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.enfoque, T.igual], [1, 1.05])}>
        <OjoCorte foco={790} op={aparece(t, T.enfoque - 0.1)} />
        <Texto x={300} y={760} size={36} color="#8AC8F0" op={aparece(t, T.cornea)}>
          córnea
        </Texto>
        <Texto x={540} y={1330} size={34} color={C.white} op={aparece(t, T.dobla)}>
          aire → ojo: la luz se dobla
        </Texto>
        <Texto x={540} y={1400} size={34} color={C.yellow} op={aparece(t, T.aire)}>
          y enfoca justo en la retina
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.dobla} x={790} y={1000} tam={60} color={C.yellow} />
    </>
  );
};

// D. Agua y córnea desvían casi igual: casi no dobla; la imagen cae detrás de la retina
export const Agua: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const foco = interpolate(t, [T.casi, T.detras + 0.4], [790, 1020], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.igual, T.gafas], [1, 1.05])}>
        <OjoCorte foco={foco} agua={aparece(t, T.igual - 0.2)} />
        <Texto x={540} y={760} size={36} color="#6AC8FF" op={aparece(t, T.igual)}>
          agua ≈ córnea
        </Texto>
        <Texto x={540} y={1330} size={34} color={C.white} op={aparece(t, T.casi)}>
          la luz casi no se dobla
        </Texto>
        <Texto x={540} y={1400} size={34} color={C.orange} op={aparece(t, T.detras)}>
          enfoca detrás de la retina
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.desenfocado} x={1000} y={1000} r={140} color={C.orange} />
    </>
  );
};

// E. Las gafas de natación devuelven una capa de aire frente al ojo
export const Gafas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const foco = interpolate(t, [T.aire2 - 0.2, T.aire2 + 0.6], [1020, 790], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.gafas, T.ninos2], [1, 1.05])}>
        <OjoCorte foco={foco} agua={1} gafas={aparece(t, T.gafas)} />
        <Texto x={540} y={760} size={36} color="#BFE8FF" op={aparece(t, T.gafas)}>
          gafas de natación
        </Texto>
        <Texto x={540} y={1360} size={36} color={C.yellow} op={aparece(t, T.aire2)}>
          devuelven el aire: ¡nítido!
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.aire2 + 0.6} x={790} y={1000} tam={70} color={C.yellow} />
    </>
  );
};

// F. Los moken, que viven en el mar, cierran la pupila y enfocan al máximo: ven el doble de nítido
export const Moken: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = interpolate(t, [T.pupila, T.pupila + 0.8], [0.6, 0.25], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.ninos2, T.eso], [1, 1.06])}>
        <rect x={-60} y={860} width={1200} height={660} fill={AGUA} opacity={0.8} />
        <g opacity={aparece(t, T.moken - 0.1)}>
          <path d="M 160 840 L 920 840 L 860 900 L 220 900 Z" fill="#8A6A4A" />
          <Tarjeta x={290} y={600} w={500} h={100}>
            <Texto x={540} y={665} size={44} color={C.yellow}>
              moken
            </Texto>
          </Tarjeta>
        </g>
        <g opacity={aparece(t, T.pupila - 0.2)} transform="translate(540 1120)">
          <path d="M -220 0 Q 0 -150 220 0 Q 0 150 -220 0 Z" fill="#F4F0F0" />
          <circle cx={0} cy={0} r={80} fill="#5A3A20" />
          <circle cx={0} cy={0} r={80 * p} fill="#0A0A14" />
        </g>
        <Texto x={540} y={1330} size={34} color={C.white} op={aparece(t, T.maximo)}>
          pupila cerrada, enfoque al máximo
        </Texto>
        <Texto x={540} y={1420} size={44} color={C.yellow} op={aparece(t, T.doble)}>
          ¡el doble de nítido!
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.doble} x={540} y={1120} tam={80} color={C.yellow} />
    </>
  );
};

// G. Cierre: por eso ves borroso nadando (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
