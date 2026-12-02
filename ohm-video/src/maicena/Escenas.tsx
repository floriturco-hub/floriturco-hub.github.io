import { interpolate, random } from "remotion";
import { Destello, Onda, Particulas, sacudida } from "../components/Efectos";
import { BucleAbierto, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/maicena/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11).
export const T = {
  solido: 0.78, // sólido
  mezcla: 1.66, // Mezcla
  agua: 2.66, // agua
  final: 6.20, // final
  corriendo: 7.12, // corriendo
  dedos: 9.96, // dedos
  despacio: 10.24, // despacio
  golpeas: 12.82, // golpeas
  piedra: 14.54, // piedra
  razon: 15.36, // razón
  almidon: 16.62, // almidón
  rapido: 19.00, // rápido
  traban: 22.86, // traban
  despacio2: 23.72, // despacio
  separa: 24.90, // separa
  newtoniano: 27.58, // newtoniano
  piscina: 28.78, // piscina
  corres: 29.62, // corres
  hundes: 31.70, // hundes
  detienes: 32.66, // detienes
  hundirte: 33.90, // hundirte
  ni: 34.52, // Ni
  fin: 35.92, // FIN
};

const MASA = "#F2EEE0";

// Tazón con la mezcla; dura = 0..1 (grietas y brillo mate)
const Tazon: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly dura?: number }> = ({ x, y, s = 1, dura = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -260 -40 Q -250 200 0 210 Q 250 200 260 -40 Z" fill="#5A8AC8" />
    <ellipse cx={0} cy={-40} rx={260} ry={60} fill="#3A6AA8" />
    <ellipse cx={0} cy={-34} rx={236} ry={50} fill={MASA} />
    <path d="M -120 -50 Q -40 -64 40 -48" stroke="#FFFFFF" strokeWidth={8} fill="none" opacity={0.6 * (1 - dura)} />
    <g opacity={dura} stroke="#B8B098" strokeWidth={5} fill="none">
      <path d="M -10 -40 l -60 -10 m 60 10 l 50 -18 m -50 18 l 10 30 m -10 -30 l -30 26" />
    </g>
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Tazon x={540} y={1100} s={1.4} dura={0.5 + 0.5 * Math.sin(t * 3)} />
    <Texto x={300} y={760} size={64} color={C.cyan}>
      líquido
    </Texto>
    <Texto x={780} y={760} size={64} color={C.orange}>
      sólido
    </Texto>
    <Texto x={540} y={790} size={130} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿líquido o sólido?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.mezcla], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Maicena + agua: ni una cosa ni la otra + bucle abierto (gente corriendo sobre maicena)
export const Mezcla: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.mezcla, T.dedos], [1, 1.05])}>
        <Tazon x={540} y={1150} s={1.3} />
        <g opacity={aparece(t, T.mezcla)}>
          <Particulas t={t} d={T.mezcla} x={380} y={760} n={60} semilla="pol" angulo={70} apertura={30} velocidad={200} gravedad={600} vida={1} duracion={1.4} tam={6} colores={["#FFFFFF", "#F2EEE0"]} brillo={false} />
          <path d="M 260 640 L 420 640 L 400 760 L 280 760 Z" fill="#F2C230" />
          <Texto x={340} y={710} size={28} color="#5A4010">
            maicena
          </Texto>
        </g>
        <g opacity={aparece(t, T.agua)}>
          <path d={`M 760 760 Q 720 ${880 + 10 * Math.sin(t * 10)} 700 1000`} stroke="#5FC8FF" strokeWidth={22} fill="none" strokeLinecap="round" />
          <path d="M 720 640 L 840 640 L 830 760 L 730 760 Z" fill="#BFE8FF" opacity={0.6} />
        </g>
        <BucleAbierto t={t} d={T.final} hasta={T.dedos} texto="gente corriendo sobre maicena: al final" />
      </Lienzo>
    </>
  );
};

// C. Despacio, los dedos entran; si la golpeas, se pone dura como una piedra
export const Dedos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const entra = interpolate(t, [T.despacio - 0.2, T.despacio + 1.2], [0, 1], clamp);
  const golpe = interpolate(t, [T.golpeas - 0.3, T.golpeas], [0, 1], clamp);
  const s = sacudida(t, T.golpeas, 16, 0.4);
  const fase2 = t > T.golpeas - 0.6;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.dedos, T.razon], [1, 1.05])} dx={s.dx} dy={s.dy}>
        <Tazon x={540} y={1150} s={1.3} dura={fase2 ? aparece(t, T.golpeas) : 0} />
        {!fase2 ? (
          <g transform={`translate(540 ${760 + 300 * entra})`}>
            <rect x={-40} y={-400} width={80} height={400} rx={40} fill="#E8B48E" />
            <rect x={-26} y={-60} width={52} height={50} rx={20} fill="#F6D6C0" />
          </g>
        ) : (
          <g transform={`translate(540 ${700 + 360 * golpe})`}>
            <rect x={-90} y={-160} width={180} height={150} rx={50} fill="#E8B48E" />
            <rect x={-60} y={-260} width={120} height={120} rx={30} fill="#E8B48E" />
          </g>
        )}
        <Texto x={540} y={600} size={44} color={C.cyan} op={aparece(t, T.despacio) * (fase2 ? 0 : 1)}>
          despacio: entra
        </Texto>
        <Texto x={540} y={600} size={44} color={C.orange} op={aparece(t, T.golpeas)}>
          golpe: ¡dura como piedra!
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.golpeas} x={540} y={1100} r={300} color={C.orange} />
      <Flash t={t} d={T.golpeas} color={C.white} />
    </>
  );
};

// Granos de almidón: junta = 0 (separados por agua) .. 1 (trabados)
const GRANOS = new Array(22).fill(0).map((_, i) => ({ x: (i % 6) * 110 - 275 + (Math.floor(i / 6) % 2) * 55, y: Math.floor(i / 6) * 100 - 150 }));
const Granos: React.FC<{ readonly junta: number; readonly t: number }> = ({ junta, t }) => (
  <g transform="translate(540 1030)">
    <circle r={330} fill="#3A8FD8" opacity={0.35} />
    <defs>
      <clipPath id="micro">
        <circle r={330} />
      </clipPath>
    </defs>
    <g clipPath="url(#micro)">
      {GRANOS.map((g, i) => {
        const k = 1 - 0.18 * junta;
        const wob = (1 - junta) * 8 * Math.sin(t * 3 + i);
        return <ellipse key={i} cx={g.x * k + wob} cy={g.y * k} rx={46} ry={38} fill="#F2EEE0" stroke={junta > 0.5 ? C.red : "#C8C0A8"} strokeWidth={junta > 0.5 ? 6 : 3} transform={`rotate(${random(`gr${i}`) * 60} ${g.x * k} ${g.y * k})`} />;
      })}
    </g>
    <circle r={330} fill="none" stroke="#E9EEF5" strokeWidth={16} />
  </g>
);

// D. Los granos de almidón rodeados de agua: golpe rápido = se traban; despacio = resbalan
export const GranosEscena: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const junta = interpolate(t, [T.rapido, T.traban + 0.3, T.despacio2, T.separa + 0.4], [0, 1, 1, 0], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.razon, T.piscina], [1, 1.04])}>
        <Granos junta={junta} t={t} />
        <Texto x={540} y={620} size={40} color={C.white} op={aparece(t, T.almidon)}>
          granos de almidón rodeados de agua
        </Texto>
        <Texto x={540} y={1440} size={40} color={junta > 0.5 ? C.red : C.cyan} op={aparece(t, T.rapido)}>
          {junta > 0.5 ? "golpe rápido: se traban" : "despacio: resbalan"}
        </Texto>
        <Tarjeta x={190} y={660} w={700} h={100} op={aparece(t, T.newtoniano - 0.2)}>
          <Texto x={540} y={725} size={44} color={C.yellow}>
            fluido no newtoniano
          </Texto>
        </Tarjeta>
      </Lienzo>
      <Destello t={t} d={T.traban} x={760} y={900} tam={90} color={C.red} />
    </>
  );
};

// E. En la piscina: si corres no te hundes; si te detienes, te hundes
export const Piscina: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const x = interpolate(t, [T.corres - 0.2, T.detienes], [160, 640], clamp);
  const hunde = interpolate(t, [T.detienes, T.hundirte + 0.8], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.piscina, T.ni], [1, 1.05])}>
        <rect x={60} y={1100} width={960} height={340} rx={20} fill="#3A6AA8" />
        <rect x={80} y={1110} width={920} height={320} rx={16} fill={MASA} />
        <g transform={`translate(${x} ${1100 + hunde * 160 + (hunde > 0 ? 0 : -Math.abs(Math.sin(t * 10)) * 20)})`}>
          <Persona x={0} y={-60} s={0.9} color={C.purpleLight} />
        </g>
        {hunde === 0
          ? [0, 1, 2].map((k) => {
              const px = 160 + k * 160;
              return px < x ? <ellipse key={k} cx={px} cy={1112} rx={40} ry={10} fill="#C8C0A8" opacity={0.7} /> : null;
            })
          : null}
        <Texto x={540} y={620} size={44} color={C.white} op={aparece(t, T.piscina)}>
          piscina de maicena
        </Texto>
        <Texto x={540} y={720} size={40} color={C.cyan} op={aparece(t, T.hundes) * (1 - aparece(t, T.detienes))}>
          corres: no te hundes
        </Texto>
        <Texto x={540} y={720} size={40} color={C.red} op={aparece(t, T.detienes)}>
          te detienes: te hundes
        </Texto>
      </Lienzo>
    </>
  );
};

// F. Cierre: ni líquido ni sólido (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.ni, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
