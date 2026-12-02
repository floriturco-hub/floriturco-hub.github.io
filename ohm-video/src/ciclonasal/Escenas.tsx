import { interpolate, random } from "remotion";
import { Onda, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Reloj } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/ciclonasal/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Corte frontal de la nariz: tabique al centro y cornetes en las paredes.
export const T = {
  lado: 0.86, // lado
  casi: 1.54, // Casi
  nariz: 3.06, // nariz
  destapado: 3.66, // destapado
  final: 5.12, // final
  horas: 6.40, // horas
  llama: 7.62, // llama
  ciclo: 7.88, // ciclo
  dentro: 9.54, // Dentro
  tejido: 10.66, // tejido
  sangre: 11.68, // sangre
  hincha: 12.34, // hincha
  cierra: 13.22, // cierra
  aire: 14.58, // aire
  cuerpo: 15.30, // cuerpo
  turnos: 16.14, // turnos
  mientras: 16.86, // Mientras
  deshincha: 18.80, // deshincha
  descansa: 19.78, // descansa
  humedece: 20.54, // humedece
  limpia: 21.38, // limpia
  casi2: 22.04, // Casi
  notas: 22.70, // notas
  resfriado: 23.92, // resfriado
  acuestas: 24.82, // acuestas
  abajo: 27.44, // abajo
  cada: 28.38, // cada
  menos: 30.12, // menos
  horas2: 31.46, // horas
  eso: 32.20, // eso
  fin: 33.12, // FIN
};

const PIEL = "#E8B48E";
const MUCOSA = "#F08A8A";

// Corte de la nariz: hi, hd = hinchazón (0..1) del lado izquierdo y derecho
const Corte: React.FC<{ readonly t: number; readonly hi: number; readonly hd: number; readonly humedo?: number }> = ({ t, hi, hd, humedo = 0 }) => {
  const lado = (s: number, h: number) => {
    const xw = 540 + s * 290;
    return (
      <g key={s}>
        {/* aire que pasa: más partículas cuanto más abierto */}
        {new Array(14).fill(0).map((_, i) => {
          const vis = random(`a${s}${i}`) < 1 - h * 0.85;
          if (!vis) {
            return null;
          }
          const y = 1360 - ((t * 260 + i * 47) % 640);
          const x = 540 + s * (60 + random(`ax${s}${i}`) * (110 - h * 70));
          return <circle key={i} cx={x} cy={y} r={7} fill="#BFE8FF" opacity={0.8} filter="url(#brillo)" />;
        })}
        {/* cornetes */}
        {[820, 1000, 1180].map((y, j) => (
          <ellipse key={j} cx={xw} cy={y} rx={70 + h * 120} ry={60 + h * 18} fill={h > 0.5 ? "#D84A5A" : MUCOSA} stroke="#B03A4A" strokeWidth={4} />
        ))}
        {/* brillo húmedo */}
        {humedo > 0
          ? [820, 1000, 1180].map((y, j) => (
              <circle key={`g${j}`} cx={xw - s * (60 + h * 110)} cy={y + 30 + ((t * 40 + j * 20) % 40)} r={8} fill="#BFE8FF" opacity={humedo} />
            ))
          : null}
      </g>
    );
  };
  return (
    <g>
      <path d="M 230 700 L 850 700 L 850 1380 L 230 1380 Z" fill="#3A2030" rx={40} />
      <defs>
        <clipPath id="cavidad">
          <rect x={232} y={700} width={616} height={680} />
        </clipPath>
      </defs>
      <g clipPath="url(#cavidad)">
        {lado(-1, hi)}
        {lado(1, hd)}
      </g>
      <rect x={526} y={700} width={28} height={680} rx={12} fill={MUCOSA} stroke="#B03A4A" strokeWidth={4} />
      <rect x={200} y={680} width={40} height={720} rx={16} fill={PIEL} />
      <rect x={840} y={680} width={40} height={720} rx={16} fill={PIEL} />
    </g>
  );
};

// Nariz de frente con las dos fosas; ti/td = tapado (0..1)
const Nariz: React.FC<{ readonly ti: number; readonly td: number; readonly s?: number }> = ({ ti, td, s = 1 }) => (
  <g transform={`translate(540 1000) scale(${s})`}>
    <path d="M -40 -360 Q -60 -120 -170 40 Q -210 120 -120 150 L 120 150 Q 210 120 170 40 Q 60 -120 40 -360 Z" fill={PIEL} />
    <path d="M -40 -360 Q -60 -120 -170 40" fill="none" stroke="#C98E68" strokeWidth={6} />
    <ellipse cx={-70} cy={110} rx={46} ry={24} fill="#5A2A2A" />
    <ellipse cx={70} cy={110} rx={46} ry={24} fill="#5A2A2A" />
    <ellipse cx={-70} cy={110} rx={46 * ti} ry={24 * ti} fill="#D84A5A" />
    <ellipse cx={70} cy={110} rx={46 * td} ry={24 * td} fill="#D84A5A" />
  </g>
);

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Nariz ti={0.9} td={0.1} s={1.2} />
    <Particulas t={t % 1.2} d={0} x={624} y={1150} n={14} semilla={`r${Math.floor(t / 1.2)}`} angulo={90} apertura={40} velocidad={260} gravedad={0} vida={0.9} duracion={1} tam={6} colores={["#BFE8FF"]} />
    <Texto x={860} y={780} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué se tapa un lado?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.casi], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={C.white} />
    </>
  );
};

// B. Casi siempre un lado está más destapado + bucle abierto (cada cuántas horas cambian)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.casi, T.llama], [1, 1.05])}>
        <Nariz ti={0.75} td={0.15} s={1.1} />
        <g opacity={aparece(t, T.destapado)}>
          <rect x={150} y={1260} width={330} height={30} rx={15} fill="#2A2440" />
          <rect x={150} y={1260} width={330 * 0.3} height={30} rx={15} fill={C.red} />
          <rect x={600} y={1260} width={330} height={30} rx={15} fill="#2A2440" />
          <rect x={600} y={1260} width={330 * 0.9} height={30} rx={15} fill={C.cyan} />
          <Texto x={315} y={1350} size={32} color={C.red}>
            tapado
          </Texto>
          <Texto x={765} y={1350} size={32} color={C.cyan}>
            destapado
          </Texto>
        </g>
        <BucleAbierto t={t} d={T.final} hasta={T.llama} texto="cada cuántas horas cambian: al final" />
      </Lienzo>
    </>
  );
};

// C. Se llama ciclo nasal
export const Ciclo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const f = 0.5 + 0.5 * Math.sin((t - T.llama) * 2.4);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.llama, T.dentro], [1, 1.05])}>
        <Nariz ti={f * 0.8} td={(1 - f) * 0.8} s={0.9} />
        <Tarjeta x={190} y={560} w={700} h={130} op={aparece(t, T.ciclo - 0.2)}>
          <Texto x={540} y={642} size={68} color={C.yellow}>
            ciclo nasal
          </Texto>
        </Tarjeta>
      </Lienzo>
    </>
  );
};

// D. Un tejido se llena de sangre y se hincha, y cierra el paso del aire
export const Tejido: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const h = interpolate(t, [T.sangre, T.cierra + 0.5], [0.15, 0.95], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.dentro, T.cuerpo], [1, 1.05])}>
        <Corte t={t} hi={h} hd={0.15} />
        <Texto x={540} y={600} size={40} color={C.white} op={aparece(t, T.tejido)}>
          tejido que se llena de sangre
        </Texto>
        <Texto x={540} y={1470} size={36} color={C.red} op={aparece(t, T.cierra)}>
          se hincha y cierra el paso del aire
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.hincha} x={250} y={1000} r={220} color={C.red} />
    </>
  );
};

// E. Lo hace por turnos: un lado se hincha, el otro se deshincha, se humedece y se limpia
export const Turnos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const k = interpolate(t, [T.mientras, T.deshincha + 0.6], [0, 1], clamp);
  const hi = 0.95 - 0.8 * k;
  const hd = 0.15 + 0.8 * k;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cuerpo, T.casi2], [1, 1.05])}>
        <Corte t={t} hi={hi} hd={hd} humedo={aparece(t, T.humedece)} />
        <Texto x={540} y={600} size={44} color={C.yellow} op={aparece(t, T.turnos)}>
          por turnos
        </Texto>
        <Texto x={360} y={1460} size={32} color={C.cyan} op={aparece(t, T.descansa)}>
          descansa, se humedece
        </Texto>
        <Texto x={360} y={1500} size={32} color={C.cyan} op={aparece(t, T.limpia)}>
          y se limpia
        </Texto>
        <Texto x={780} y={1460} size={32} color={C.red} op={aparece(t, T.mientras)}>
          se hincha
        </Texto>
      </Lienzo>
    </>
  );
};

// F. Casi nunca lo notas, salvo resfriado o acostado de lado: se tapa el de abajo
export const Notas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const acost = aparece(t, T.acuestas - 0.2);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.casi2, T.cada], [1, 1.05])}>
        <g opacity={1 - acost}>
          <Nariz ti={0.5} td={0.3} s={0.9} />
          <Texto x={540} y={620} size={40} color={C.white} op={aparece(t, T.notas)}>
            casi nunca lo notas...
          </Texto>
          <g opacity={aparece(t, T.resfriado)}>
            <rect x={760} y={760} width={40} height={300} rx={20} fill="#E9EEF5" />
            <rect x={768} y={860} width={24} height={190} rx={12} fill={C.red} />
            <circle cx={780} cy={1080} r={40} fill={C.red} />
            <Texto x={780} y={1180} size={32} color={C.red}>
              resfriado
            </Texto>
          </g>
        </g>
        <g opacity={acost}>
          {/* cama y persona acostada de lado, vista de frente */}
          <rect x={80} y={1180} width={920} height={60} rx={20} fill="#5A4A8A" />
          <rect x={120} y={1080} width={300} height={100} rx={40} fill="#E9EEF5" />
          <circle cx={300} cy={980} r={130} fill={PIEL} />
          <rect x={400} y={940} width={560} height={240} rx={110} fill="#4A7AC8" />
          {/* fosas: arriba libre, abajo tapada */}
          <ellipse cx={420} cy={960} rx={22} ry={14} fill="#5A2A2A" />
          <ellipse cx={420} cy={1010} rx={22} ry={14} fill="#D84A5A" />
          <Texto x={540} y={640} size={40} color={C.white}>
            acostado de lado
          </Texto>
          <Texto x={540} y={1360} size={40} color={C.red} op={aparece(t, T.abajo - 0.6)}>
            se tapa el lado de abajo
          </Texto>
          <Particulas t={t % 1} d={0} x={440} y={960} n={8} semilla={`p${Math.floor(t)}`} angulo={0} apertura={30} velocidad={240} gravedad={0} vida={0.8} duracion={0.9} tam={6} colores={["#BFE8FF"]} />
        </g>
      </Lienzo>
    </>
  );
};

// G. ¿Cada cuánto cambian? Más o menos cada 2 a 6 horas
export const Horas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const p = interpolate(t, [T.cada, T.horas2 + 0.4], [0, 1], clamp);
  const curva = (fase: number) =>
    new Array(61).fill(0).map((_, i) => `${140 + i * 13.3},${1200 - 110 * (0.5 + 0.5 * Math.sin((i / 60) * Math.PI * 4 + fase))}`).slice(0, Math.max(2, Math.floor(61 * p))).join(" ");
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.cada, T.eso], [1, 1.05])}>
        <Reloj x={540} y={760} r={150} frac={p} color={C.yellow} />
        <line x1={140} y1={1220} x2={940} y2={1220} stroke={C.grey} strokeWidth={4} />
        <polyline points={curva(0)} fill="none" stroke={C.cyan} strokeWidth={8} strokeLinecap="round" filter="url(#brillo)" />
        <polyline points={curva(Math.PI)} fill="none" stroke={C.red} strokeWidth={8} strokeLinecap="round" filter="url(#brillo)" />
        <Texto x={140} y={1080} size={28} color={C.cyan} anchor="start">
          lado izquierdo
        </Texto>
        <Texto x={940} y={1080} size={28} color={C.red} anchor="end">
          lado derecho
        </Texto>
        <Cifra x={540} y={1430} texto="cada 2–6 h" op={aparece(t, T.menos)} color={C.yellow} w={620} />
      </Lienzo>
    </>
  );
};

// H. Cierre: por eso se tapa un lado (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
