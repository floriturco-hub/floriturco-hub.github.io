import { interpolate } from "remotion";
import { Destello, Onda } from "../components/Efectos";
import { BucleAbierto, Cruz, Flecha } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/carne/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11). Mioglobina: desoximioglobina (morada) / oximioglobina (roja).
export const T = {
  roja: 0.98, // roja
  compras: 1.88, // compras
  cortarla: 3.70, // cortarla
  morada: 5.04, // morada
  final: 6.02, // final
  sangre: 9.24, // sangre
  mioglobina: 10.44, // mioglobina
  proteina: 11.54, // proteína
  oxigeno: 13.02, // oxígeno
  sin: 13.82, // Sin
  morado: 15.94, // morado
  aire: 17.78, // aire
  roja2: 19.72, // roja
  vacio: 22.30, // vacío
  bandeja: 23.84, // bandeja
  jugo: 26.52, // jugo
  agua: 29.10, // agua
  adentro: 31.08, // adentro
  centro: 33.64, // centro
  morado2: 34.96, // morado
  eso: 35.84, // eso
  fin: 37.22, // FIN
};

const ROJO = "#D8343E";
const MORADO = "#7A2A5A";
const GRASA = "#F2E2D0";

const Bistec: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly color?: string; readonly op?: number }> = ({ x, y, s = 1, color = ROJO, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M -230 -40 Q -210 -150 -40 -150 Q 160 -170 230 -60 Q 270 60 150 120 Q 0 170 -150 120 Q -260 80 -230 -40 Z" fill={GRASA} />
    <path d="M -205 -40 Q -190 -130 -40 -128 Q 150 -145 208 -55 Q 240 50 140 98 Q 0 145 -140 100 Q -235 65 -205 -40 Z" fill={color} />
    <path d="M -120 -60 Q -40 -20 60 -70 M -60 40 Q 40 10 120 50" stroke={GRASA} strokeWidth={10} fill="none" opacity={0.7} />
  </g>
);

// Corte transversal: borde rojo, centro morado
const Corte: React.FC<{ readonly x: number; readonly y: number; readonly borde?: number; readonly op?: number }> = ({ x, y, borde = 1, op = 1 }) => (
  <g opacity={op} transform={`translate(${x} ${y})`}>
    <rect x={-300} y={-110} width={600} height={220} rx={40} fill={GRASA} />
    <rect x={-280} y={-92} width={560} height={184} rx={30} fill={ROJO} />
    <rect x={-280 + 34 * borde} y={-92 + 30 * borde} width={560 - 68 * borde} height={184 - 60 * borde} rx={20} fill={MORADO} />
  </g>
);

const Molecula: React.FC<{ readonly x: number; readonly y: number; readonly color: string; readonly o2?: number; readonly op?: number }> = ({ x, y, color, o2 = 0, op = 1 }) => (
  <g opacity={op} transform={`translate(${x} ${y})`}>
    <path d="M -110 0 Q -110 -100 0 -100 Q 110 -100 110 0 Q 110 100 0 100 Q -110 100 -110 0 Z" fill={color} opacity={0.35} />
    <path d="M -80 -30 Q -40 -90 30 -60 Q 90 -30 60 30 Q 20 90 -50 60 Q -100 30 -80 -30 Z" fill="none" stroke={color} strokeWidth={14} />
    <circle cx={0} cy={0} r={22} fill="#C8A048" />
    <g opacity={o2} transform={`translate(${70 * (1 - o2)} ${-70 * (1 - o2)})`}>
      <circle cx={-14} cy={-40} r={20} fill="#6AC8FF" />
      <circle cx={14} cy={-40} r={20} fill="#6AC8FF" />
    </g>
  </g>
);

const Inicio: React.FC<{ readonly q: number }> = ({ q }) => (
  <>
    <Bistec x={540} y={1040} s={1.3} />
    <Texto x={860} y={760} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué esta carne es roja?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.compras], [1.12, 1])}>
        <Inicio q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={ROJO} />
    </>
  );
};

// B. Roja y brillante, pero al cortarla está morada + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const corte = interpolate(t, [T.cortarla - 0.1, T.cortarla + 0.5], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.compras, T.sangre], [1, 1.05])}>
        <Bistec x={540} y={800} s={0.9} op={1 - corte * 0.6} />
        <line x1={300} y1={600 + 400 * corte} x2={780} y2={600 + 400 * corte} stroke="#D8D8E8" strokeWidth={10} opacity={corte < 1 ? corte : 0} />
        <Corte x={540} y={1180} op={aparece(t, T.morada - 0.4)} />
        <Texto x={540} y={1360} size={40} color="#E8A0D0" op={aparece(t, T.morada)}>
          ¡por dentro, morada!
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.sangre} texto="por qué no está dañada: al final" />
      </Lienzo>
      <Destello t={t} d={T.morada} x={540} y={1180} tam={80} color="#E8A0D0" />
    </>
  );
};

// C. No es sangre: es la mioglobina, proteína del músculo que guarda oxígeno
export const Mioglobina: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.sangre, T.sin], [1, 1.05])}>
      <g opacity={aparece(t, T.sangre - 0.1)}>
        <path d="M 260 640 Q 220 720 260 760 Q 300 720 260 640 Z" fill={ROJO} />
        <Texto x={420} y={730} size={40} color={C.white} anchor="start">
          sangre
        </Texto>
        <Cruz x={420} y={710} s={70} op={aparece(t, T.sangre + 0.4)} />
      </g>
      <Molecula x={540} y={1060} color={ROJO} o2={aparece(t, T.oxigeno)} op={aparece(t, T.mioglobina - 0.1)} />
      <Tarjeta x={260} y={1220} w={560} h={110} op={aparece(t, T.mioglobina)}>
        <Texto x={540} y={1290} size={50} color={C.yellow}>
          mioglobina
        </Texto>
      </Tarjeta>
      <Texto x={540} y={1420} size={32} color={C.white} op={aparece(t, T.proteina)}>
        proteína del músculo que guarda O₂
      </Texto>
    </Lienzo>
  );
};

// D. Sin oxígeno es morada; al tocar el aire se une al oxígeno y se pone roja
export const Colores: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const une = interpolate(t, [T.aire, T.roja2], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.sin, T.vacio], [1, 1.05])}>
        <Molecula x={300} y={900} color={MORADO} op={aparece(t, T.sin - 0.1)} />
        <Texto x={300} y={1070} size={32} color="#E8A0D0" op={aparece(t, T.morado)}>
          sin O₂: morada
        </Texto>
        <Flecha x1={450} y1={900} x2={620} y2={900} color={C.white} op={aparece(t, T.aire)} />
        <Molecula x={780} y={900} color={une > 0.5 ? ROJO : MORADO} o2={une} op={aparece(t, T.aire)} />
        <Texto x={780} y={1070} size={32} color="#FF8A8A" op={aparece(t, T.roja2)}>
          con O₂: roja
        </Texto>
        <Bistec x={540} y={1330} s={0.7} color={une > 0.5 ? ROJO : MORADO} op={aparece(t, T.aire)} />
      </Lienzo>
      <Destello t={t} d={T.roja2} x={780} y={900} tam={80} color="#FF8A8A" />
    </>
  );
};

// E. Al vacío se ve morada; en bandeja con plástico, roja por fuera
export const Empaques: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.vacio, T.jugo], [1, 1.05])}>
      <g opacity={aparece(t, T.vacio - 0.1)}>
        <rect x={110} y={820} width={400} height={300} rx={60} fill="#C8D8F0" opacity={0.25} />
        <Bistec x={310} y={970} s={0.7} color={MORADO} />
        <Texto x={310} y={1200} size={34} color="#E8A0D0">
          al vacío
        </Texto>
      </g>
      <g opacity={aparece(t, T.bandeja - 0.1)}>
        <path d="M 570 900 L 1000 900 L 970 1080 L 600 1080 Z" fill="#E8E8F0" />
        <Bistec x={785} y={960} s={0.65} />
        <rect x={570} y={850} width={430} height={120} fill="#C8E8FF" opacity={0.18} />
        <Texto x={785} y={1200} size={34} color="#FF8A8A">
          bandeja con plástico
        </Texto>
      </g>
    </Lienzo>
  );
};

// F. El jugo rojo del empaque tampoco es sangre: es agua con mioglobina
export const Jugo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.jugo, T.adentro], [1, 1.05])}>
      <path d="M 220 900 L 860 900 L 820 1150 L 260 1150 Z" fill="#E8E8F0" />
      <path d="M 250 1060 L 830 1060 L 820 1130 L 262 1130 Z" fill={ROJO} opacity={0.6 * aparece(t, T.jugo)} />
      <Bistec x={540} y={980} s={0.75} />
      <g opacity={aparece(t, T.agua)}>
        <Texto x={540} y={1300} size={40} color={C.cyan}>
          agua + mioglobina
        </Texto>
        <Texto x={540} y={1370} size={32} color={C.grey}>
          no es sangre
        </Texto>
      </g>
    </Lienzo>
  );
};

// G. Al oxígeno no le da tiempo de llegar al centro: se queda morado
export const Adentro: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const b = interpolate(t, [T.adentro, T.centro], [0.2, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.adentro, T.eso], [1, 1.06])}>
        <Corte x={540} y={1050} borde={b} />
        {[
          [540, 760, 540, 900],
          [540, 1340, 540, 1200],
          [160, 1050, 290, 1050],
          [920, 1050, 790, 1050],
        ].map(([x1, y1, x2, y2], i) => (
          <Flecha key={i} x1={x1} y1={y1} x2={x2} y2={y2} color="#6AC8FF" op={aparece(t, T.adentro + 0.3)} />
        ))}
        <Texto x={540} y={700} size={36} color="#6AC8FF" op={aparece(t, T.adentro + 0.3)}>
          el oxígeno solo entra un poco
        </Texto>
        <Texto x={540} y={1440} size={36} color="#E8A0D0" op={aparece(t, T.morado2)}>
          el centro sigue morado
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.centro} x={540} y={1050} r={260} color="#E8A0D0" />
    </>
  );
};

// H. Cierre: por eso esta carne es roja (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio q={0} />
    </Lienzo>
  );
};
