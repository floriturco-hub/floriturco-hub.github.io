import { interpolate } from "remotion";
import { Destello, Particulas } from "../components/Efectos";
import { BucleAbierto, Cifra, Flecha, Medidor, Persona } from "../components/Piezas";
import { aparece, Flash, Lienzo, Tarjeta, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/unasdom/narracion.wav (voz x1,1), alineamiento de ElevenLabs.
// Calidad alta (estilo.md §11). William B. Bean midió su uña 35 años; Ig Nobel de Literatura 2025.
export const T = {
  una: 1.31, // uña
  manos: 2.91, // manos
  tres: 4.00, // tres
  igual: 6.18, // igual
  final: 7.16, // final
  medico: 7.78, // médico
  dominante: 12.51, // dominante
  derecha: 14.62, // derecha
  largos: 17.31, // largos
  verano: 18.55, // verano
  invierno: 19.13, // invierno
  pies: 20.29, // pies
  explicacion: 22.40, // explicación
  golpecitos: 25.50, // golpecitos
  sangre: 26.51, // sangre
  raiz: 28.07, // raíz
  medico2: 29.53, // médico
  william: 30.33, // William
  marco: 32.11, // marcó
  envejecer: 36.80, // envejecer
  nobel: 38.76, // Nobel
  eso: 39.60, // eso
  fin: 41.24, // FIN
};

const PIEL = "#E8B48E";
const UNA = "#F4D8D0";

// Mano abierta (palma hacia abajo); largo = largo extra de las uñas
const Mano: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly espejo?: boolean; readonly largo?: number; readonly brillo?: number; readonly op?: number }> = ({ x, y, s = 1, espejo = false, largo = 0, brillo = 0, op = 1 }) => {
  const dedos = [
    [-90, -150, 150],
    [-30, -200, 190],
    [30, -190, 180],
    [90, -160, 150],
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${espejo ? -s : s} ${s})`} opacity={op}>
      <rect x={-125} y={-60} width={250} height={240} rx={70} fill={PIEL} />
      {dedos.map(([dx, , h], i) => (
        <g key={i}>
          <rect x={dx - 26} y={-60 - h} width={52} height={h + 30} rx={26} fill={PIEL} />
          <rect x={dx - 18} y={-60 - h + 6 - largo * (i === 1 ? 14 : 10)} width={36} height={44 + largo * (i === 1 ? 14 : 10)} rx={14} fill={UNA} />
        </g>
      ))}
      <rect x={-210} y={0} width={110} height={52} rx={26} fill={PIEL} transform="rotate(-30 -150 30)" />
      <circle cx={-30} cy={-230} r={46} fill={C.yellow} opacity={brillo * 0.5} filter="url(#brillo)" />
    </g>
  );
};

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Mano x={320} y={1150} espejo />
    <Mano x={760} y={1150} largo={1} brillo={0.6 + 0.4 * Math.sin(t * 4)} />
    <Texto x={880} y={720} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿por qué crece más esta uña?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.manos], [1.12, 1])}>
        <Inicio t={t} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} />
      </Lienzo>
      <Flash t={t} d={0.6} color={UNA} />
    </>
  );
};

// B. Crecen unos 3 mm al mes, pero no todas igual + bucle abierto
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.manos, T.medico], [1, 1.05])}>
      <Mano x={540} y={1200} s={1.1} />
      <Cifra x={540} y={760} texto="3 mm" sub="al mes" op={aparece(t, T.tres - 0.2)} w={380} />
      <Texto x={540} y={1460} size={36} color={C.white} op={aparece(t, T.igual)}>
        pero no todas igual
      </Texto>
      <BucleAbierto t={t} d={T.final} hasta={T.medico} texto="el médico que midió su uña 35 años: al final" />
    </Lienzo>
  );
};

// C. Más rápido en la mano dominante, en los dedos largos y en verano
export const Dominante: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const l = interpolate(t, [T.derecha, T.derecha + 1], [0, 1.4], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.medico, T.pies], [1, 1.05])}>
        <Mano x={300} y={1000} s={0.85} espejo op={aparece(t, T.dominante - 0.1)} />
        <Mano x={780} y={1000} s={0.85} largo={l} brillo={aparece(t, T.largos)} op={aparece(t, T.dominante - 0.1)} />
        <Texto x={300} y={1230} size={30} color={C.grey} op={aparece(t, T.derecha)}>
          izquierda
        </Texto>
        <Texto x={780} y={1230} size={30} color={C.yellow} op={aparece(t, T.derecha)}>
          derecha (diestro)
        </Texto>
        <g opacity={aparece(t, T.verano)}>
          <circle cx={360} cy={1360} r={50} fill={C.yellow} />
          <Texto x={460} y={1375} size={34} color={C.yellow} anchor="start">
            verano: más
          </Texto>
        </g>
        <Texto x={540} y={1460} size={30} color="#6AC8FF" op={aparece(t, T.invierno)}>
          invierno: menos
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.largos} x={754} y={800} tam={60} color={C.yellow} />
    </>
  );
};

// D. Las de los pies crecen mucho más lento
export const Pies: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.pies, T.explicacion], [1, 1.05])}>
      <Medidor x={230} y={900} w={620} valor={0.9 * aparece(t, T.pies)} color={C.yellow} etiqueta="manos" />
      <Medidor x={230} y={1100} w={620} valor={0.35 * aparece(t, T.pies + 0.3)} color={C.cyan} etiqueta="pies" />
      <Texto x={540} y={1300} size={38} color={C.cyan} op={aparece(t, T.pies + 0.3)}>
        mucho más lento
      </Texto>
    </Lienzo>
  );
};

// E. Al usar más una mano, recibe más golpecitos y más sangre, y eso estimula la raíz
export const Razon: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const golpe = t > T.golpecitos ? Math.abs(Math.sin(t * 10)) : 0;
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.explicacion, T.medico2], [1, 1.05])}>
        <rect x={160} y={1240} width={760} height={90} rx={14} fill="#2A2448" stroke="#5A5288" strokeWidth={4} opacity={aparece(t, T.golpecitos)} />
        {new Array(8).fill(0).map((_, i) => (
          <rect key={i} x={180 + i * 92} y={1255} width={76} height={58} rx={8} fill="#3A3460" opacity={aparece(t, T.golpecitos)} />
        ))}
        <g transform={`translate(0 ${-30 * golpe})`}>
          <Mano x={540} y={1050} s={0.95} brillo={aparece(t, T.raiz)} />
        </g>
        <path d="M 200 1460 Q 540 1380 880 1460" stroke={C.red} strokeWidth={24} fill="none" opacity={aparece(t, T.sangre)} />
        <Flecha x1={700} y1={1420} x2={600} y2={1180} color={C.red} op={aparece(t, T.sangre)} />
        <Texto x={540} y={700} size={36} color={C.white} op={aparece(t, T.golpecitos)}>
          más golpecitos + más sangre
        </Texto>
        <Texto x={540} y={770} size={34} color={C.yellow} op={aparece(t, T.raiz)}>
          estimulan la raíz de la uña
        </Texto>
      </Lienzo>
    </>
  );
};

// F. William Bean marcó y midió su uña 35 años: crecía más lento al envejecer; ganó un Ig Nobel
export const Bean: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const pts = new Array(12).fill(0).map((_, i) => `${200 + i * 60},${1000 + i * 14 + 8 * Math.sin(i * 1.7)}`);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.medico2, T.eso], [1, 1.06])}>
        <Persona x={250} y={940} s={0.8} color="#F0ECE0" op={aparece(t, T.william - 0.1)} />
        <Tarjeta x={400} y={620} w={520} h={110} op={aparece(t, T.william - 0.1)}>
          <Texto x={660} y={690} size={42} color={C.yellow}>
            William Bean
          </Texto>
        </Tarjeta>
        <g opacity={aparece(t, T.marco)}>
          <Texto x={660} y={800} size={30} color={C.white}>
            35 años midiendo su uña
          </Texto>
        </g>
        <g opacity={aparece(t, T.envejecer - 0.4)}>
          <line x1={190} y1={1220} x2={900} y2={1220} stroke={C.grey} strokeWidth={4} />
          <polyline points={pts.join(" ")} fill="none" stroke={C.cyan} strokeWidth={8} />
          <Texto x={540} y={1280} size={30} color={C.cyan}>
            más lento al envejecer
          </Texto>
        </g>
        <g opacity={aparece(t, T.nobel - 0.3)} transform="translate(540 1400)">
          <path d="M -60 -60 L 60 -60 Q 60 20 0 30 Q -60 20 -60 -60 Z" fill={C.yellow} />
          <rect x={-14} y={30} width={28} height={30} fill={C.yellow} />
          <rect x={-50} y={58} width={100} height={20} rx={6} fill={C.yellow} />
          <Texto x={150} y={10} size={34} color={C.yellow} anchor="start">
            Ig Nobel
          </Texto>
        </g>
      </Lienzo>
      <Particulas t={t} d={T.nobel} x={540} y={1380} n={20} semilla="ig" velocidad={280} gravedad={300} vida={0.9} duracion={0.3} colores={[C.yellow, "#FFFFFF"]} />
    </>
  );
};

// G. Cierre: por eso crece más esta uña (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
    </Lienzo>
  );
};
