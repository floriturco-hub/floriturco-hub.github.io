import { interpolate } from "remotion";
import { Destello, Onda, Particulas, sacudida } from "../components/Efectos";
import { BucleAbierto, Cifra, Cruz } from "../components/Piezas";
import { aparece, Flash, Lienzo, Texto } from "../components/Short";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/avestruz/narracion.wav (voz x1,1), sacados con Whisper.
// Calidad alta (estilo.md §11).
export const T = {
  cabeza: 1.14, // cabeza
  miedo: 3.18, // miedo
  arena: 4.40, // arena
  final: 5.22, // final
  asfixiaria: 7.94, // asfixiaría
  nadie: 8.90, // nadie
  peligro: 11.80, // peligro
  corre: 12.44, // corre
  setenta: 13.74, // 70
  patadas: 15.64, // patadas
  leon: 17.08, // león
  huir: 18.18, // huir
  tumba: 19.22, // tumba
  cuello: 19.80, // cuello
  arbusto: 23.76, // arbusto
  desaparecio: 25.80, // desapareció
  realidad2: 27.56, // realidad
  huevos: 28.46, // huevos
  hoyo: 29.50, // hoyo
  varias: 30.50, // varias
  voltearlos: 32.94, // voltearlos
  avestruz2: 34.60, // avestruz
  fin: 36.22, // FIN
};

const PLUMA = "#2A2228";
const ARENA = "#D8B878";

// Avestruz: cuello en ángulo (grados desde la vertical, 0 = erguido, 130 = cabeza al suelo); paso = animación de patas
const Avestruz: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly cuello?: number; readonly paso?: number; readonly tumbado?: number }> = ({ x, y, s = 1, cuello = 0, paso = 0, tumbado = 0 }) => {
  const a = (cuello * Math.PI) / 180;
  const hx = 60 + Math.sin(a) * 260;
  const hy = -60 - Math.cos(a) * 260;
  const p1 = 30 * Math.sin(paso);
  return (
    <g transform={`translate(${x} ${y + 150 * tumbado}) scale(${s})`}>
      {tumbado < 0.5 ? (
        <g>
          <path d={`M -30 40 L ${-30 + p1} 170 L ${-10 + p1} 190`} stroke="#E8B48E" strokeWidth={14} fill="none" strokeLinecap="round" />
          <path d={`M 30 40 L ${30 - p1} 170 L ${50 - p1} 190`} stroke="#E8B48E" strokeWidth={14} fill="none" strokeLinecap="round" />
        </g>
      ) : null}
      <ellipse cx={0} cy={0} rx={130} ry={80} fill={PLUMA} />
      <path d="M -120 -20 Q -200 -60 -170 30 Q -140 10 -110 30 Z" fill="#F2F0EA" />
      <path d={`M 60 -40 Q ${60 + hx * 0.2} ${hy * 0.5} ${hx} ${hy}`} stroke="#E8B48E" strokeWidth={22} fill="none" strokeLinecap="round" />
      <g transform={`translate(${hx} ${hy}) rotate(${cuello})`}>
        <ellipse cx={0} cy={0} rx={30} ry={24} fill="#E8B48E" />
        <path d="M 22 -4 L 60 4 L 22 12 Z" fill="#C8946E" />
        <circle cx={6} cy={-6} r={6} fill="#1A1A1A" />
      </g>
    </g>
  );
};

const Suelo: React.FC = () => <rect x={-60} y={1230} width={1200} height={290} fill={ARENA} />;

const Inicio: React.FC<{ readonly t: number; readonly q: number }> = ({ t, q }) => (
  <>
    <Suelo />
    <Avestruz x={480} y={1040} s={1.1} cuello={150} />
    <ellipse cx={480 + 1.1 * (60 + Math.sin((150 * Math.PI) / 180) * 260)} cy={1236} rx={70 + 4 * Math.sin(t * 2)} ry={20} fill="#C8A060" />
    <Texto x={860} y={780} size={150} color={C.yellow} op={q}>
      ?
    </Texto>
  </>
);

// A. Gancho: ¿el avestruz esconde la cabeza?
export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const q = interpolate(t, [0.6, 0.9], [0, 1], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [0, T.miedo], [1.12, 1])}>
        <Inicio t={t} q={q} />
      </Lienzo>
      <Flash t={t} d={0.6} color={ARENA} />
    </>
  );
};

// B. Dicen que con miedo la mete en la arena + bucle abierto (qué hace en realidad)
export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const baja = interpolate(t, [T.miedo, T.arena + 0.3], [0, 150], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.miedo, T.asfixiaria], [1, 1.05])}>
        <Suelo />
        <Avestruz x={480} y={1040} s={1.1} cuello={baja} />
        <Texto x={540} y={700} size={40} color={C.white} op={aparece(t, T.miedo)}>
          «con miedo, la mete en la arena»
        </Texto>
        <BucleAbierto t={t} d={T.final} hasta={T.asfixiaria} texto="qué hace en realidad: al final" />
      </Lienzo>
    </>
  );
};

// C. Se asfixiaría, y nadie lo ha visto nunca
export const Nunca: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.asfixiaria, T.peligro], [1, 1.05])}>
        <Suelo />
        <Avestruz x={480} y={1040} s={1.1} cuello={150} />
        <Cruz x={540} y={1000} s={110} op={aparece(t, T.asfixiaria)} />
        <Texto x={540} y={700} size={44} color={C.red} op={aparece(t, T.asfixiaria)}>
          se asfixiaría
        </Texto>
        <Texto x={540} y={1440} size={36} color="#3A2A10" op={aparece(t, T.nadie)}>
          nadie lo ha visto nunca
        </Texto>
      </Lienzo>
    </>
  );
};

// D. Ante el peligro corre a ~70 km/h; sus patadas pueden matar a un león
export const Corre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const s = sacudida(t, T.patadas, 12, 0.4);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.peligro, T.huir], [1, 1.05])} dx={s.dx} dy={s.dy}>
        <Suelo />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={((-t * 900 + i * 300) % 1200 + 1200) % 1200 - 60} y={1250 + i * 50} width={120} height={8} rx={4} fill="#B89858" />
        ))}
        <Avestruz x={460} y={1040} s={1} cuello={20} paso={t * 14} />
        {[0, 1, 2].map((i) => (
          <line key={i} x1={240 - i * 30} y1={960 + i * 40} x2={100 - i * 30} y2={960 + i * 40} stroke="#FFFFFF" strokeWidth={6} opacity={0.6} />
        ))}
        <Cifra x={540} y={720} texto="70 km/h" sub="corriendo" op={aparece(t, T.setenta - 0.2)} color={C.yellow} w={420} />
        <Texto x={540} y={1440} size={36} color={C.red} op={aparece(t, T.leon)}>
          patadas que matan a un león
        </Texto>
      </Lienzo>
      <Onda t={t} d={T.patadas} x={520} y={1210} r={220} color={C.red} />
    </>
  );
};

// E. Si no puede huir, se tumba con el cuello contra el suelo: parece un arbusto
export const Tumba: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const tumba = interpolate(t, [T.tumba - 0.2, T.cuello + 0.4], [0, 1], clamp);
  const lejos = interpolate(t, [T.arbusto - 0.3, T.desaparecio + 0.4], [1, 0.55], clamp);
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.huir, T.realidad2], [1, 1.05])}>
        <Suelo />
        <g transform={`translate(540 1180) scale(${lejos}) translate(-540 -1180)`}>
          <Avestruz x={480} y={1040} s={1.1} cuello={20 + 70 * tumba} tumbado={tumba} />
        </g>
        <Texto x={540} y={700} size={40} color={C.white} op={aparece(t, T.tumba)}>
          se tumba, con el cuello en el suelo
        </Texto>
        <Texto x={540} y={1440} size={36} color="#3A2A10" op={aparece(t, T.arbusto)}>
          de lejos parece un arbusto
        </Texto>
      </Lienzo>
    </>
  );
};

// F. Mete la cabeza en el hoyo del nido varias veces al día para voltear los huevos
export const Nido: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const baja = aparece(t, T.varias) * (0.5 + 0.5 * Math.sin((t - T.hoyo) * 2.5));
  return (
    <>
      <Lienzo zoom={interpolate(t, [T.realidad2, T.avestruz2], [1, 1.06])}>
        <Suelo />
        <ellipse cx={700} cy={1250} rx={200} ry={50} fill="#A88850" opacity={aparece(t, T.hoyo - 0.2)} />
        {[0, 1, 2, 3].map((i) => (
          <ellipse key={i} cx={600 + i * 66} cy={1245 + (i % 2) * 6} rx={34} ry={40} fill="#F4EEDC" opacity={aparece(t, T.huevos)} transform={`rotate(${aparece(t, T.voltearlos) * 30 * Math.sin(t * 3 + i)} ${600 + i * 66} 1245)`} />
        ))}
        <Avestruz x={330} y={1040} s={1} cuello={40 + 90 * baja} />
        <Texto x={540} y={700} size={44} color={C.yellow} op={aparece(t, T.realidad2)}>
          en realidad...
        </Texto>
        <Texto x={540} y={1440} size={36} color="#3A2A10" op={aparece(t, T.voltearlos)}>
          voltea sus huevos con el pico
        </Texto>
      </Lienzo>
      <Destello t={t} d={T.voltearlos} x={700} y={1180} tam={80} color={C.yellow} />
      <Particulas t={t} d={T.voltearlos} x={700} y={1230} n={20} semilla="av" velocidad={220} gravedad={300} vida={0.8} duracion={0.2} colores={[ARENA, "#FFFFFF"]} />
    </>
  );
};

// G. Cierre: el avestruz no esconde la cabeza (vuelve al inicio)
export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Lienzo zoom={interpolate(t, [T.avestruz2, T.fin + 0.5], [1, 1.12])}>
      <Inicio t={t} q={0} />
      <Cruz x={760} y={1000} s={70} op={aparece(t, T.avestruz2 + 1)} />
    </Lienzo>
  );
};
